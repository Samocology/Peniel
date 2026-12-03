create or replace function public.initialize_flutterwave_wallet_topup(
  p_reference text,
  p_amount_minor bigint,
  p_idempotency_key text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_customer uuid := auth.uid();
  v_topup public.wallet_topups%rowtype;
begin
  if v_customer is null then
    raise exception 'authentication required' using errcode = '28000';
  end if;
  if nullif(trim(coalesce(p_reference, '')), '') is null
    or nullif(trim(coalesce(p_idempotency_key, '')), '') is null
    or p_amount_minor is null or p_amount_minor <= 0 then
    raise exception 'invalid wallet top-up details' using errcode = '22023';
  end if;

  select * into v_topup
  from public.wallet_topups
  where idempotency_key = p_idempotency_key
  for update;
  if found then
    if v_topup.customer_id <> v_customer
      or v_topup.reference <> p_reference
      or v_topup.amount_minor <> p_amount_minor then
      raise exception 'wallet top-up idempotency conflict' using errcode = '23505';
    end if;
    return jsonb_build_object(
      'reference', v_topup.reference,
      'amount_minor', v_topup.amount_minor,
      'checkout_url', v_topup.checkout_url,
      'status', v_topup.status
    );
  end if;

  insert into public.wallet_topups (
    customer_id, reference, amount_minor, currency, idempotency_key
  ) values (
    v_customer, p_reference, p_amount_minor, 'NGN', p_idempotency_key
  )
  returning * into v_topup;

  return jsonb_build_object(
    'reference', v_topup.reference,
    'amount_minor', v_topup.amount_minor,
    'checkout_url', v_topup.checkout_url,
    'status', v_topup.status
  );
end;
$$;

create or replace function public.set_flutterwave_wallet_topup_checkout_url(
  p_reference text,
  p_checkout_url text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'authentication required' using errcode = '28000';
  end if;
  if nullif(trim(coalesce(p_checkout_url, '')), '') is null then
    raise exception 'checkout URL is required' using errcode = '22023';
  end if;

  update public.wallet_topups
  set checkout_url = p_checkout_url, status = 'pending', updated_at = now()
  where reference = p_reference
    and customer_id = auth.uid()
    and status in ('initialized', 'pending');
  if not found then
    raise exception 'wallet top-up not found' using errcode = 'P0002';
  end if;
end;
$$;

create or replace function public.confirm_flutterwave_wallet_topup(
  p_event_id text,
  p_reference text,
  p_transaction_id text,
  p_amount_minor bigint,
  p_currency text,
  p_payload_digest text
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_topup public.wallet_topups%rowtype;
  v_event_inserted integer;
begin
  if auth.role() is distinct from 'service_role' then
    raise exception 'service role required' using errcode = '42501';
  end if;
  if nullif(p_event_id, '') is null
    or nullif(p_reference, '') is null
    or nullif(p_transaction_id, '') is null
    or p_amount_minor is null
    or p_amount_minor <= 0
    or p_currency is distinct from 'NGN'
    or nullif(p_payload_digest, '') is null then
    raise exception 'invalid provider confirmation data' using errcode = '22023';
  end if;

  insert into public.payment_webhook_events (provider_event_id, reference, payload_digest)
  values (p_event_id, p_reference, p_payload_digest)
  on conflict (provider_event_id) do nothing;
  get diagnostics v_event_inserted = row_count;
  if v_event_inserted = 0 then
    return null;
  end if;

  select * into v_topup
  from public.wallet_topups
  where reference = p_reference
  for update;
  if not found then
    raise exception 'wallet top-up not found' using errcode = 'P0002';
  end if;
  if v_topup.amount_minor <> p_amount_minor or v_topup.currency <> p_currency then
    raise exception 'wallet top-up amount/currency mismatch' using errcode = '22023';
  end if;
  if v_topup.status = 'successful' then
    if v_topup.provider_transaction_id is distinct from p_transaction_id then
      raise exception 'wallet top-up already confirmed with another transaction' using errcode = '23505';
    end if;
    update public.payment_webhook_events
    set processed_at = now(), outcome = 'already_successful'
    where provider_event_id = p_event_id;
    return v_topup.customer_id;
  end if;
  if v_topup.status not in ('initialized', 'pending') then
    raise exception 'wallet top-up is not payable' using errcode = '22023';
  end if;

  update public.wallet_topups
  set status = 'successful',
      provider_transaction_id = p_transaction_id,
      updated_at = now()
  where id = v_topup.id;

  insert into public.customer_wallets as wallet (customer_id, balance_minor, currency)
  values (v_topup.customer_id, p_amount_minor, p_currency)
  on conflict (customer_id) do update
  set balance_minor = wallet.balance_minor + excluded.balance_minor,
      updated_at = now();

  insert into public.wallet_transactions (
    customer_id, type, amount_minor, reference, description
  ) values (
    v_topup.customer_id, 'credit', p_amount_minor, p_reference, 'Flutterwave wallet top-up'
  );

  update public.payment_webhook_events
  set processed_at = now(), outcome = 'successful'
  where provider_event_id = p_event_id;
  return v_topup.customer_id;
end;
$$;

revoke all on function public.initialize_flutterwave_wallet_topup(text, bigint, text)
  from public, anon;
grant execute on function public.initialize_flutterwave_wallet_topup(text, bigint, text)
  to authenticated;
revoke all on function public.set_flutterwave_wallet_topup_checkout_url(text, text)
  from public, anon;
grant execute on function public.set_flutterwave_wallet_topup_checkout_url(text, text)
  to authenticated;
revoke all on function public.confirm_flutterwave_wallet_topup(text, text, text, bigint, text, text)
  from public, anon, authenticated;
grant execute on function public.confirm_flutterwave_wallet_topup(text, text, text, bigint, text, text)
  to service_role;
