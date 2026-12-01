-- Peniel: storefront publishing, realtime delete support, and safe backfill.
--
-- Goals:
--  1. New vendors created through create_vendor get a published storefront
--     atomically (published_at set) so the public marketplace and the
--     customer-facing storefront can read the storefront record (logo, cover,
--     template, theme) under RLS.
--  2. Existing active vendors with an unpublished storefront are backfilled so
--     their branding/template become visible without any destructive change.
--  3. The vendors table emits realtime INSERT/UPDATE/DELETE events (with full
--     replica identity so DELETE carries the slug) so the frontend can remove
--     deleted vendors promptly.
--
-- This migration is safe to re-run and preserves all existing data.

-- 1. Backfill published_at for storefronts of active vendors that were created
--    before publishing was part of onboarding. Non-destructive: only fills a
--    null timestamp; never clears or rewrites existing values.
update public.storefronts sf
set published_at = sf.created_at
where sf.published_at is null
  and exists (
    select 1 from public.vendors v
    where v.id = sf.vendor_id and v.status = 'active'
  );

-- 2. Recreate create_vendor so the storefront is published in the same
--    transaction that creates the vendor, member, storefront and application.
create or replace function public.create_vendor(
  p_name text,
  p_slug text,
  p_description text,
  p_business_type text,
  p_category_slug text,
  p_location text,
  p_address text,
  p_fulfilment text,
  p_template_id text,
  p_layout text
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_owner uuid := auth.uid();
  v_category uuid;
  v_vendor uuid;
begin
  if v_owner is null then raise exception 'authentication required' using errcode = '28000'; end if;
  if length(trim(coalesce(p_name, ''))) not between 2 and 120 then
    raise exception 'invalid business name' using errcode = '22023';
  end if;
  if p_slug is null or length(trim(coalesce(p_slug, ''))) = 0 then
    raise exception 'storefront slug is required' using errcode = '22023';
  end if;
  if p_fulfilment is null or length(trim(coalesce(p_fulfilment, ''))) = 0 then
    raise exception 'fulfilment type is required' using errcode = '22023';
  end if;
  if p_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$' or length(p_slug) > 80 then
    raise exception 'invalid storefront slug' using errcode = '22023';
  end if;
  if p_fulfilment not in ('order', 'booking', 'reservation') then
    raise exception 'invalid fulfilment type' using errcode = '22023';
  end if;
  -- Template/layout are optional; when provided they must be well-formed.
  -- Empty/NULL falls back to the defaults applied in the insert below.
  if p_template_id is not null and (
       coalesce(trim(p_template_id), '') !~ '^[a-z0-9]+(-[a-z0-9]+)*$'
       or length(p_template_id) > 80
     ) then
    raise exception 'invalid template id' using errcode = '22023';
  end if;
  if p_layout is not null and coalesce(trim(p_layout), '') <> '' and
     trim(p_layout) not in
       ('cinematic', 'builder', 'editorial', 'gallery', 'playful', 'reservation', 'grid') then
    raise exception 'invalid storefront layout' using errcode = '22023';
  end if;
  select id into v_category from public.categories where slug = p_category_slug and active;
  if v_category is null then raise exception 'category not found' using errcode = 'P0002'; end if;
  insert into public.vendors (
    owner_id, slug, name, description, business_type, category_id, location, address, fulfilment, status
  ) values (
    v_owner, p_slug, trim(p_name), left(coalesce(p_description, ''), 4000),
    left(p_business_type, 80), v_category, left(coalesce(p_location, ''), 160),
    left(coalesce(p_address, ''), 500), p_fulfilment, 'active'
  ) returning id into v_vendor;
  insert into public.vendor_members (vendor_id, profile_id) values (v_vendor, v_owner);
  insert into public.storefronts (vendor_id, template_id, layout, published_at)
  values (
    v_vendor,
    coalesce(nullif(trim(p_template_id), ''), 'cinematic'),
    coalesce(nullif(trim(p_layout), ''), 'grid'),
    now()
  );
  insert into public.vendor_applications (owner_id, vendor_id) values (v_owner, v_vendor);
  return v_vendor;
end;
$$;

-- Only authenticated users may execute create_vendor; revoke public/anon.
revoke all on function public.create_vendor(
  text, text, text, text, text, text, text, text, text, text
) from public, anon;
grant execute on function public.create_vendor(
  text, text, text, text, text, text, text, text, text, text
) to authenticated;

-- 3. Realtime: ensure the vendors table is published and uses full replica
--    identity so DELETE events include the old row (slug) for client removal.
alter table public.vendors replica identity full;

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'vendors'
  ) then
    alter publication supabase_realtime add table public.vendors;
  end if;
end $$;