-- BDI database, part 3: accounts, roles, audit log and access rules

-- ============ Tables ============

-- Platform role for each signed-in user (business roles live in business_accounts)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  platform_role text not null default 'consumer'
    check (platform_role in ('consumer', 'bdi_admin', 'super_admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Which user belongs to which business, and with what role
create table if not exists public.business_accounts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  business_id uuid not null references public.businesses (id) on delete cascade,
  role text not null default 'business_user'
    check (role in ('business_user', 'business_admin')),
  status text not null default 'active'
    check (status in ('active', 'suspended', 'removed')),
  created_at timestamptz not null default now(),
  unique (user_id, business_id)
);

create index if not exists business_accounts_business_idx on public.business_accounts (business_id);

-- Optional profile-claim requests (a claim never changes a score)
create table if not exists public.business_claims (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  claimant_id uuid not null references auth.users (id) on delete cascade,
  claimant_title text,
  verification_method text,
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected', 'withdrawn')),
  review_notes text,
  reviewed_by uuid references auth.users (id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create unique index if not exists claims_one_pending_per_user
  on public.business_claims (business_id, claimant_id)
  where status = 'pending';

-- Subscriptions: pilot uses manual invoices; no card details stored
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  plan text not null,
  billing_status text not null default 'none'
    check (billing_status in ('none', 'invoice_pending', 'paid', 'overdue', 'cancelled')),
  payment_method text not null default 'manual_invoice'
    check (payment_method in ('manual_invoice')),
  starts_on date,
  ends_on date,
  confirmed_by uuid references auth.users (id) on delete set null,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Reports: visible to a business only when ready AND authorised
create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  report_type text not null
    check (report_type in ('snapshot', 'detailed', 'competitor', 'monitoring', 'custom')),
  period_start date,
  period_end date,
  file_path text,
  status text not null default 'requested'
    check (status in ('requested', 'generating', 'ready', 'failed', 'withdrawn')),
  access_status text not null default 'awaiting_payment'
    check (access_status in ('awaiting_payment', 'authorised')),
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists reports_business_idx on public.reports (business_id);

-- Corrections and disputes
create table if not exists public.corrections_and_disputes (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  submitter_id uuid not null references auth.users (id) on delete cascade,
  issue_type text not null
    check (issue_type in ('factual_error', 'wrong_business_match', 'duplicate', 'evidence_submission', 'other')),
  description text not null,
  evidence_url text,
  status text not null default 'open'
    check (status in ('open', 'under_review', 'resolved', 'rejected')),
  admin_notes text,
  resolved_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists disputes_business_idx on public.corrections_and_disputes (business_id);

-- Audit log (written automatically; never edited by users)
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  changes jsonb,
  created_at timestamptz not null default now()
);

create index if not exists audit_entity_idx on public.audit_logs (entity_type, entity_id);
create index if not exists audit_created_idx on public.audit_logs (created_at desc);

-- ============ Helper functions ============

create or replace function public.is_bdi_admin()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and platform_role in ('bdi_admin', 'super_admin')
  );
$$;

create or replace function public.is_super_admin()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and platform_role = 'super_admin'
  );
$$;

create or replace function public.has_business_access(b uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.business_accounts
    where user_id = (select auth.uid()) and business_id = b and status = 'active'
  );
$$;

create or replace function public.is_business_admin(b uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.business_accounts
    where user_id = (select auth.uid()) and business_id = b
      and status = 'active' and role = 'business_admin'
  );
$$;

revoke all on function public.is_bdi_admin() from public, anon;
revoke all on function public.is_super_admin() from public, anon;
revoke all on function public.has_business_access(uuid) from public, anon;
revoke all on function public.is_business_admin(uuid) from public, anon;
grant execute on function public.is_bdi_admin() to authenticated;
grant execute on function public.is_super_admin() to authenticated;
grant execute on function public.has_business_access(uuid) to authenticated;
grant execute on function public.is_business_admin(uuid) to authenticated;

-- New sign-ups automatically get a consumer profile
create or replace function public.handle_new_user()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (id) values (new.id) on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Audit trigger: records who changed what
create or replace function public.log_change()
returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  v_old jsonb;
  v_new jsonb;
begin
  if tg_op = 'INSERT' then
    v_new := to_jsonb(new);
  elsif tg_op = 'UPDATE' then
    v_old := to_jsonb(old);
    v_new := to_jsonb(new);
  else
    v_old := to_jsonb(old);
  end if;

  insert into public.audit_logs (actor_id, action, entity_type, entity_id, changes)
  values (
    (select auth.uid()),
    tg_op,
    tg_table_name,
    coalesce(v_new ->> 'id', v_old ->> 'id')::uuid,
    jsonb_build_object('old', v_old, 'new', v_new)
  );

  if tg_op = 'DELETE' then
    return old;
  end if;
  return new;
end;
$$;

revoke all on function public.log_change() from public, anon, authenticated;

do $$
declare
  t text;
begin
  foreach t in array array['businesses', 'business_claims', 'business_accounts', 'subscriptions',
                           'reports', 'corrections_and_disputes', 'methodology_versions', 'profiles']
  loop
    execute format('drop trigger if exists audit_%I on public.%I', t, t);
    execute format(
      'create trigger audit_%I after insert or update or delete on public.%I
       for each row execute function public.log_change()', t, t);
  end loop;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

drop trigger if exists subscriptions_set_updated_at on public.subscriptions;
create trigger subscriptions_set_updated_at
  before update on public.subscriptions
  for each row execute function public.set_updated_at();

-- ============ Lock new tables ============
alter table public.profiles enable row level security;
alter table public.business_accounts enable row level security;
alter table public.business_claims enable row level security;
alter table public.subscriptions enable row level security;
alter table public.reports enable row level security;
alter table public.corrections_and_disputes enable row level security;
alter table public.audit_logs enable row level security;

-- Anonymous visitors can never write anything
revoke insert, update, delete on all tables in schema public from anon;

-- ============ Public (read-only) access ============

drop policy if exists "Public reads industries" on public.industries;
create policy "Public reads industries" on public.industries
  for select to anon, authenticated using (true);

drop policy if exists "Public reads published businesses" on public.businesses;
create policy "Public reads published businesses" on public.businesses
  for select to anon, authenticated using (directory_status = 'published');

drop policy if exists "Public reads branches of published businesses" on public.business_branches;
create policy "Public reads branches of published businesses" on public.business_branches
  for select to anon, authenticated using (
    exists (select 1 from public.businesses b
            where b.id = business_id and b.directory_status = 'published')
  );

drop policy if exists "Public reads verified aliases" on public.business_aliases;
create policy "Public reads verified aliases" on public.business_aliases
  for select to anon, authenticated using (
    verification_status = 'verified'
    and exists (select 1 from public.businesses b
                where b.id = business_id and b.directory_status = 'published')
  );

drop policy if exists "Public reads approved sources" on public.sources;
create policy "Public reads approved sources" on public.sources
  for select to anon, authenticated using (permission_status = 'approved');

drop policy if exists "Public reads live methodology" on public.methodology_versions;
create policy "Public reads live methodology" on public.methodology_versions
  for select to anon, authenticated using (status in ('pilot', 'active'));

drop policy if exists "Public reads scores of published businesses" on public.reputation_scores;
create policy "Public reads scores of published businesses" on public.reputation_scores
  for select to anon, authenticated using (
    exists (select 1 from public.businesses b
            where b.id = business_id and b.directory_status = 'published')
    and exists (select 1 from public.methodology_versions m
                where m.id = methodology_version_id and m.status in ('pilot', 'active'))
  );

drop policy if exists "Public reads components of visible scores" on public.score_components;
create policy "Public reads components of visible scores" on public.score_components
  for select to anon, authenticated using (
    exists (select 1 from public.reputation_scores s where s.id = score_id)
  );

drop policy if exists "Public reads sentiment summaries" on public.sentiment_results;
create policy "Public reads sentiment summaries" on public.sentiment_results
  for select to anon, authenticated using (
    exists (select 1 from public.businesses b
            where b.id = business_id and b.directory_status = 'published')
  );

drop policy if exists "Public reads complaint topic summaries" on public.complaint_topics;
create policy "Public reads complaint topic summaries" on public.complaint_topics
  for select to anon, authenticated using (
    exists (select 1 from public.businesses b
            where b.id = business_id and b.directory_status = 'published')
  );

-- ============ BDI administrators ============

do $$
declare
  t text;
begin
  foreach t in array array['industries', 'businesses', 'business_branches', 'business_aliases',
                           'sources', 'source_observations', 'consumer_feedback', 'business_responses',
                           'methodology_versions', 'sentiment_results', 'complaint_topics',
                           'business_claims', 'business_accounts', 'subscriptions', 'reports',
                           'corrections_and_disputes']
  loop
    execute format('drop policy if exists "BDI admins manage %1$s" on public.%1$I', t);
    execute format(
      'create policy "BDI admins manage %1$s" on public.%1$I
         for all to authenticated using (public.is_bdi_admin()) with check (public.is_bdi_admin())', t);
  end loop;
end;
$$;

-- Admins can read, but not edit, scores, components, logs and the audit trail
drop policy if exists "BDI admins read scores" on public.reputation_scores;
create policy "BDI admins read scores" on public.reputation_scores
  for select to authenticated using (public.is_bdi_admin());

drop policy if exists "BDI admins read score components" on public.score_components;
create policy "BDI admins read score components" on public.score_components
  for select to authenticated using (public.is_bdi_admin());

drop policy if exists "BDI admins read pipeline logs" on public.pipeline_logs;
create policy "BDI admins read pipeline logs" on public.pipeline_logs
  for select to authenticated using (public.is_bdi_admin());

drop policy if exists "BDI admins read audit logs" on public.audit_logs;
create policy "BDI admins read audit logs" on public.audit_logs
  for select to authenticated using (public.is_bdi_admin());

-- ============ Profiles ============

drop policy if exists "Users read own profile" on public.profiles;
create policy "Users read own profile" on public.profiles
  for select to authenticated using (id = (select auth.uid()));

drop policy if exists "Admins read all profiles" on public.profiles;
create policy "Admins read all profiles" on public.profiles
  for select to authenticated using (public.is_bdi_admin());

-- Only a super administrator can change roles
drop policy if exists "Super admins manage profiles" on public.profiles;
create policy "Super admins manage profiles" on public.profiles
  for update to authenticated
  using (public.is_super_admin()) with check (public.is_super_admin());

-- ============ Business users ============

drop policy if exists "Users read own business accounts" on public.business_accounts;
create policy "Users read own business accounts" on public.business_accounts
  for select to authenticated using (user_id = (select auth.uid()));

drop policy if exists "Business admins read their business accounts" on public.business_accounts;
create policy "Business admins read their business accounts" on public.business_accounts
  for select to authenticated using (public.is_business_admin(business_id));

drop policy if exists "Business admins add users to their business" on public.business_accounts;
create policy "Business admins add users to their business" on public.business_accounts
  for insert to authenticated with check (public.is_business_admin(business_id));

drop policy if exists "Business admins update users of their business" on public.business_accounts;
create policy "Business admins update users of their business" on public.business_accounts
  for update to authenticated
  using (public.is_business_admin(business_id))
  with check (public.is_business_admin(business_id));

drop policy if exists "Business users read authorised reports" on public.reports;
create policy "Business users read authorised reports" on public.reports
  for select to authenticated using (
    status = 'ready' and access_status = 'authorised'
    and public.has_business_access(business_id)
  );

drop policy if exists "Business admins read their subscription" on public.subscriptions;
create policy "Business admins read their subscription" on public.subscriptions
  for select to authenticated using (public.is_business_admin(business_id));

-- ============ Claims, corrections ============

drop policy if exists "Users submit own claims" on public.business_claims;
create policy "Users submit own claims" on public.business_claims
  for insert to authenticated
  with check (claimant_id = (select auth.uid()) and status = 'pending');

drop policy if exists "Users read own claims" on public.business_claims;
create policy "Users read own claims" on public.business_claims
  for select to authenticated using (claimant_id = (select auth.uid()));

drop policy if exists "Users submit own corrections" on public.corrections_and_disputes;
create policy "Users submit own corrections" on public.corrections_and_disputes
  for insert to authenticated
  with check (submitter_id = (select auth.uid()) and status = 'open');

drop policy if exists "Users read own corrections" on public.corrections_and_disputes;
create policy "Users read own corrections" on public.corrections_and_disputes
  for select to authenticated using (submitter_id = (select auth.uid()));