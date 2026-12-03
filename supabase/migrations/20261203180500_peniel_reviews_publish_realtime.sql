drop policy if exists reviews_customer_create on public.reviews;
create policy reviews_customer_create on public.reviews for insert with check (
  customer_id = (select auth.uid())
  and moderation_status = 'published'
  and exists (
    select 1
    from public.vendor_orders vo
    join public.orders o on o.id = vo.order_id
    where vo.id = vendor_order_id
      and vo.vendor_id = reviews.vendor_id
      and o.customer_id = (select auth.uid())
      and vo.status in ('delivered', 'completed')
  )
);

alter table public.reviews replica identity full;

do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
    and not exists (
      select 1
      from pg_publication_tables
      where pubname = 'supabase_realtime'
        and schemaname = 'public'
        and tablename = 'reviews'
    ) then
    alter publication supabase_realtime add table public.reviews;
  end if;
end $$;
