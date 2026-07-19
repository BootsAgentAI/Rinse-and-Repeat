-- ============================================================================
--  Rinse n Repeat / multi-tenant booking platform
--  Migration 0001 — schema, Row-Level Security, and RPCs
--
--  Design principles (enterprise, fail-closed):
--    • Every business is a TENANT. All business data carries tenant_id.
--    • RLS is ON for every table; with NO permissive policy, access is DENIED.
--    • Tenant isolation is enforced in the DATABASE, not the app. A bug in the
--      client can never leak one student's customers to another.
--    • The public (anon) role gets ZERO direct table access. The booking page
--      talks to the DB only through a narrow, validated SECURITY DEFINER RPC.
--    • Helper functions are SECURITY DEFINER with `search_path = ''` and fully
--      schema-qualified names, so they can't be hijacked and don't recurse
--      through RLS.
--    • auth.uid() is wrapped in a scalar sub-select in policies so Postgres
--      evaluates it once per query, not once per row (Supabase perf rule).
--
--  Idempotent: safe to run repeatedly.
-- ============================================================================

create extension if not exists citext;

-- ----------------------------------------------------------------------------
--  Tables
-- ----------------------------------------------------------------------------

-- A tenant is one student's business.
create table if not exists public.tenants (
  id          uuid primary key default gen_random_uuid(),
  slug        citext not null unique,                 -- used in the public booking URL
  name        text   not null,
  phone       text,
  email       text,
  area        text,
  created_at  timestamptz not null default now()
);

-- Links a Supabase auth user to a tenant, with a role. This is the single
-- source of truth for "who may touch which tenant's data".
create table if not exists public.memberships (
  id          uuid primary key default gen_random_uuid(),
  tenant_id   uuid not null references public.tenants (id) on delete cascade,
  user_id     uuid not null references auth.users (id)    on delete cascade,
  role        text not null default 'owner' check (role in ('owner','staff')),
  created_at  timestamptz not null default now(),
  unique (tenant_id, user_id)
);

-- The appointments each business manages.
create table if not exists public.appointments (
  id             uuid primary key default gen_random_uuid(),
  tenant_id      uuid not null references public.tenants (id) on delete cascade,
  customer_name  text not null,
  phone          text,
  email          text,
  service        text,
  property_type  text check (property_type in ('Residential','Commercial')),
  scheduled_date date,
  time_window    text,
  address        text,
  details        text,
  status         text not null default 'pending'
                 check (status in ('pending','confirmed','completed','cancelled')),
  source         text not null default 'admin'
                 check (source in ('admin','online')),
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
--  Indexes — every column referenced by an RLS policy or a hot filter.
-- ----------------------------------------------------------------------------
create index if not exists memberships_user_idx        on public.memberships (user_id);
create index if not exists memberships_tenant_idx      on public.memberships (tenant_id);
create index if not exists appointments_tenant_date_idx on public.appointments (tenant_id, scheduled_date);
create index if not exists appointments_tenant_status_idx on public.appointments (tenant_id, status);

-- ----------------------------------------------------------------------------
--  updated_at maintenance
-- ----------------------------------------------------------------------------
create or replace function public.tg_set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists set_updated_at on public.appointments;
create trigger set_updated_at before update on public.appointments
  for each row execute function public.tg_set_updated_at();

-- ----------------------------------------------------------------------------
--  Membership helper — SECURITY DEFINER so it reads memberships WITHOUT
--  triggering the memberships RLS policy (which would recurse). Locked down
--  with search_path='' and fully-qualified names.
-- ----------------------------------------------------------------------------
create or replace function public.is_member(_tenant uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.memberships m
    where m.tenant_id = _tenant
      and m.user_id = (select auth.uid())
  );
$$;

-- ----------------------------------------------------------------------------
--  Enable RLS everywhere. No policy => no access (fail closed).
-- ----------------------------------------------------------------------------
alter table public.tenants      enable row level security;
alter table public.memberships  enable row level security;
alter table public.appointments enable row level security;

-- Tenants: a member may read their own tenant; updates are owner-only.
drop policy if exists tenants_select_member on public.tenants;
create policy tenants_select_member on public.tenants
  for select to authenticated
  using (public.is_member(id));

drop policy if exists tenants_update_owner on public.tenants;
create policy tenants_update_owner on public.tenants
  for update to authenticated
  using (exists (
    select 1 from public.memberships m
    where m.tenant_id = tenants.id
      and m.user_id = (select auth.uid())
      and m.role = 'owner'
  ))
  with check (public.is_member(id));

-- Memberships: a user may read their OWN membership rows. Writes go through
-- SECURITY DEFINER RPCs only (no direct client insert/update/delete).
drop policy if exists memberships_select_self on public.memberships;
create policy memberships_select_self on public.memberships
  for select to authenticated
  using (user_id = (select auth.uid()));

-- Appointments: full CRUD, but only within tenants the user belongs to.
drop policy if exists appointments_select on public.appointments;
create policy appointments_select on public.appointments
  for select to authenticated
  using (public.is_member(tenant_id));

drop policy if exists appointments_insert on public.appointments;
create policy appointments_insert on public.appointments
  for insert to authenticated
  with check (public.is_member(tenant_id));

drop policy if exists appointments_update on public.appointments;
create policy appointments_update on public.appointments
  for update to authenticated
  using (public.is_member(tenant_id))
  with check (public.is_member(tenant_id));

drop policy if exists appointments_delete on public.appointments;
create policy appointments_delete on public.appointments
  for delete to authenticated
  using (public.is_member(tenant_id));

-- ----------------------------------------------------------------------------
--  Least-privilege grants. anon gets NOTHING on tables (RPC-only).
-- ----------------------------------------------------------------------------
revoke all on public.tenants, public.memberships, public.appointments from anon;
grant  select                         on public.tenants      to authenticated;
grant  update                         on public.tenants      to authenticated;
grant  select                         on public.memberships  to authenticated;
grant  select, insert, update, delete on public.appointments to authenticated;

-- ----------------------------------------------------------------------------
--  PUBLIC RPCs — the only surface the anonymous booking page can reach.
-- ----------------------------------------------------------------------------

-- Minimal public tenant profile for the booking page header (never exposes
-- the tenants table directly).
create or replace function public.get_tenant_public(_slug citext)
returns table (name text, phone text, email text, area text)
language sql
stable
security definer
set search_path = ''
as $$
  select t.name, t.phone, t.email, t.area
  from public.tenants t
  where t.slug = _slug;
$$;

-- Public booking: validated insert of a single pending appointment. This is
-- the ONLY way anon can write. It cannot read, list, or touch other rows.
create or replace function public.book_appointment(
  _slug          citext,
  _customer_name text,
  _phone         text,
  _email         text,
  _service       text,
  _property_type text,
  _scheduled_date date,
  _time_window   text,
  _address       text,
  _details       text
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  _tenant uuid;
  _id     uuid;
begin
  select id into _tenant from public.tenants where slug = _slug;
  if _tenant is null then
    raise exception 'unknown_tenant' using errcode = 'P0002';
  end if;
  if coalesce(btrim(_customer_name), '') = '' then
    raise exception 'name_required' using errcode = 'P0001';
  end if;
  if _property_type is not null and _property_type not in ('Residential','Commercial') then
    _property_type := null;
  end if;

  insert into public.appointments (
    tenant_id, customer_name, phone, email, service, property_type,
    scheduled_date, time_window, address, details, status, source
  ) values (
    _tenant, btrim(_customer_name), _phone, _email, _service, _property_type,
    _scheduled_date, _time_window, _address, _details, 'pending', 'online'
  )
  returning id into _id;

  return _id;
end $$;

-- Onboarding: a signed-in student turns their account into a business owner.
-- Creates the tenant and their owner membership in one atomic call.
create or replace function public.create_tenant(
  _name  text,
  _slug  citext,
  _phone text,
  _email text,
  _area  text
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  _uid uuid := (select auth.uid());
  _id  uuid;
begin
  if _uid is null then
    raise exception 'not_authenticated' using errcode = '42501';
  end if;
  if exists (select 1 from public.tenants where slug = _slug) then
    raise exception 'slug_taken' using errcode = '23505';
  end if;

  insert into public.tenants (slug, name, phone, email, area)
  values (_slug, _name, _phone, _email, _area)
  returning id into _id;

  insert into public.memberships (tenant_id, user_id, role)
  values (_id, _uid, 'owner');

  return _id;
end $$;

-- Function grants: booking + profile are public; onboarding is authed-only.
revoke all on function public.get_tenant_public(citext)                                             from public, anon, authenticated;
revoke all on function public.book_appointment(citext,text,text,text,text,text,date,text,text,text)  from public, anon, authenticated;
revoke all on function public.create_tenant(text,citext,text,text,text)                              from public, anon, authenticated;
grant execute on function public.get_tenant_public(citext)                                            to anon, authenticated;
grant execute on function public.book_appointment(citext,text,text,text,text,text,date,text,text,text) to anon, authenticated;
grant execute on function public.create_tenant(text,citext,text,text,text)                            to authenticated;

-- ============================================================================
--  End migration 0001
-- ============================================================================
