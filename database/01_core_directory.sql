-- BDI database, part 1: core directory
-- Tables are locked (row-level security on). Access rules come in part 3.

create extension if not exists pg_trgm with schema extensions;

-- Keeps "updated_at" correct automatically
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 1. Industries
create table if not exists public.industries (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  parent_id uuid references public.industries (id) on delete set null,
  description text,
  created_at timestamptz not null default now()
);

-- 2. Businesses (parent companies, brands, franchises and institutions)
create table if not exists public.businesses (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  trading_name text,
  slug text not null unique,
  parent_id uuid references public.businesses (id) on delete set null,
  business_type text not null default 'company'
    check (business_type in ('company', 'brand', 'franchise', 'institution')),
  industry_id uuid references public.industries (id) on delete set null,
  website text,
  country text not null default 'Botswana',
  city text,
  description text,
  directory_status text not null default 'discovered'
    check (directory_status in ('discovered', 'under_review', 'published', 'hidden')),
  claim_status text not null default 'unclaimed'
    check (claim_status in ('unclaimed', 'pending', 'claimed')),
  discovery_source text,
  discovery_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Branches
create table if not exists public.business_branches (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  name text not null,
  address text,
  city text,
  verification_status text not null default 'unverified'
    check (verification_status in ('unverified', 'verified')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Aliases (other names a business is known by)
create table if not exists public.business_aliases (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  alias text not null,
  alias_type text not null default 'trading_name'
    check (alias_type in ('trading_name', 'former_name', 'abbreviation', 'brand', 'common_misspelling')),
  verification_status text not null default 'unverified'
    check (verification_status in ('unverified', 'verified')),
  created_at timestamptz not null default now(),
  unique (business_id, alias)
);

-- Indexes for fast search and filtering
create index if not exists businesses_industry_idx on public.businesses (industry_id);
create index if not exists businesses_city_idx on public.businesses (city);
create index if not exists businesses_parent_idx on public.businesses (parent_id);
create index if not exists businesses_status_idx on public.businesses (directory_status);
create index if not exists businesses_name_trgm_idx
  on public.businesses using gin (name extensions.gin_trgm_ops);
create index if not exists branches_business_idx on public.business_branches (business_id);
create index if not exists aliases_business_idx on public.business_aliases (business_id);
create index if not exists aliases_alias_trgm_idx
  on public.business_aliases using gin (alias extensions.gin_trgm_ops);

-- Automatic "updated_at"
drop trigger if exists businesses_set_updated_at on public.businesses;
create trigger businesses_set_updated_at
  before update on public.businesses
  for each row execute function public.set_updated_at();

drop trigger if exists branches_set_updated_at on public.business_branches;
create trigger branches_set_updated_at
  before update on public.business_branches
  for each row execute function public.set_updated_at();

-- Lock everything until access rules are added
alter table public.industries enable row level security;
alter table public.businesses enable row level security;
alter table public.business_branches enable row level security;
alter table public.business_aliases enable row level security;