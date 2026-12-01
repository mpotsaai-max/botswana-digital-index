-- BDI database, part 2: intelligence engine
-- Evidence, classification, methodology and score history. Tables start locked.

-- 1. Sources
create table if not exists public.sources (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  source_type text not null default 'other'
    check (source_type in ('official_api', 'licensed_provider', 'public_website', 'rss_feed',
                           'news', 'forum', 'business_submitted', 'direct_submission', 'other')),
  access_method text,
  permission_status text not null default 'not_assessed'
    check (permission_status in ('not_assessed', 'pending', 'approved', 'restricted', 'not_permitted')),
  terms_url text,
  collection_frequency text,
  health_status text not null default 'unknown'
    check (health_status in ('unknown', 'healthy', 'degraded', 'failing', 'disabled')),
  last_success_at timestamptz,
  coverage_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Observations: each piece of collected evidence
create table if not exists public.source_observations (
  id uuid primary key default gen_random_uuid(),
  source_id uuid not null references public.sources (id) on delete restrict,
  business_id uuid references public.businesses (id) on delete set null,
  branch_id uuid references public.business_branches (id) on delete set null,
  source_record_id text,
  source_url text,
  observation_type text not null
    check (observation_type in ('review', 'complaint', 'post', 'comment', 'news',
                                'business_response', 'rating', 'direct_submission')),
  observed_at timestamptz,
  collected_at timestamptz not null default now(),
  content_hash text,
  permission_basis text not null,
  match_status text not null default 'unmatched'
    check (match_status in ('unmatched', 'auto_matched', 'needs_review', 'confirmed', 'rejected')),
  match_confidence numeric(4, 3) check (match_confidence between 0 and 1),
  is_duplicate boolean not null default false,
  duplicate_of uuid references public.source_observations (id) on delete set null,
  created_at timestamptz not null default now()
);

create unique index if not exists observations_source_record_uniq
  on public.source_observations (source_id, source_record_id)
  where source_record_id is not null;
create index if not exists observations_business_idx on public.source_observations (business_id);
create index if not exists observations_hash_idx on public.source_observations (content_hash);
create index if not exists observations_match_idx on public.source_observations (match_status);

-- 3. Consumer feedback: classified, with no personal identifier fields
create table if not exists public.consumer_feedback (
  id uuid primary key default gen_random_uuid(),
  observation_id uuid not null unique references public.source_observations (id) on delete cascade,
  business_id uuid references public.businesses (id) on delete set null,
  rating smallint check (rating between 1 and 5),
  language text,
  derived_text text,
  sentiment text not null default 'uncertain'
    check (sentiment in ('positive', 'neutral', 'negative', 'mixed', 'uncertain')),
  sentiment_confidence numeric(4, 3) check (sentiment_confidence between 0 and 1),
  topic text not null default 'other'
    check (topic in ('customer_service', 'waiting_time', 'pricing', 'billing', 'product_quality',
                     'delivery', 'communication', 'staff_behaviour', 'technical_issues',
                     'refunds', 'availability', 'other')),
  classifier_version text not null,
  admin_reviewed boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists feedback_business_idx on public.consumer_feedback (business_id);

-- 4. Observable business responses
create table if not exists public.business_responses (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  feedback_observation_id uuid references public.source_observations (id) on delete set null,
  response_observation_id uuid references public.source_observations (id) on delete set null,
  responded_at timestamptz,
  response_category text
    check (response_category in ('acknowledged', 'resolved_claimed', 'asked_to_contact', 'generic_reply', 'other')),
  confidence numeric(4, 3) check (confidence between 0 and 1),
  created_at timestamptz not null default now()
);

create index if not exists responses_business_idx on public.business_responses (business_id);

-- 5. Methodology versions (weights and thresholds are configurable and versioned)
create table if not exists public.methodology_versions (
  id uuid primary key default gen_random_uuid(),
  version_label text not null unique,
  status text not null default 'draft'
    check (status in ('draft', 'pilot', 'active', 'retired')),
  weights jsonb not null,
  thresholds jsonb not null,
  notes text,
  created_at timestamptz not null default now(),
  activated_at timestamptz
);

insert into public.methodology_versions (version_label, status, weights, thresholds, notes)
values (
  'pilot-0.1',
  'draft',
  '{"sentiment": 0.30, "complaints": 0.20, "responsiveness": 0.20, "engagement": 0.15, "trend": 0.10, "visibility": 0.05}',
  '{"no_score_below": 20, "provisional_from": 20, "full_from": 50}',
  'Initial hypotheses from the BDI business plan. To be validated during the pilot; not validated measures.'
)
on conflict (version_label) do nothing;

-- 6. Sentiment summaries per business and period
create table if not exists public.sentiment_results (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  period_start date not null,
  period_end date not null,
  positive_count integer not null default 0 check (positive_count >= 0),
  neutral_count integer not null default 0 check (neutral_count >= 0),
  negative_count integer not null default 0 check (negative_count >= 0),
  mixed_count integer not null default 0 check (mixed_count >= 0),
  uncertain_count integer not null default 0 check (uncertain_count >= 0),
  sentiment_score numeric(5, 2),
  model_version text not null,
  calculated_at timestamptz not null default now(),
  check (period_end >= period_start),
  unique (business_id, period_start, period_end, model_version)
);

-- 7. Complaint topics per business and period
create table if not exists public.complaint_topics (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  topic text not null
    check (topic in ('customer_service', 'waiting_time', 'pricing', 'billing', 'product_quality',
                     'delivery', 'communication', 'staff_behaviour', 'technical_issues',
                     'refunds', 'availability', 'other')),
  frequency integer not null check (frequency >= 0),
  severity numeric(3, 2) check (severity between 0 and 1),
  period_start date not null,
  period_end date not null,
  confidence numeric(4, 3) check (confidence between 0 and 1),
  created_at timestamptz not null default now(),
  check (period_end >= period_start)
);

create index if not exists topics_business_idx on public.complaint_topics (business_id);

-- 8. Reputation scores (history: rows are never edited)
create table if not exists public.reputation_scores (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete restrict,
  methodology_version_id uuid not null references public.methodology_versions (id) on delete restrict,
  period_start date not null,
  period_end date not null,
  score numeric(5, 2) check (score between 0 and 100),
  status text not null
    check (status in ('insufficient_evidence', 'provisional', 'published')),
  confidence text check (confidence in ('low', 'medium', 'high')),
  unique_observation_count integer not null default 0 check (unique_observation_count >= 0),
  source_count integer not null default 0 check (source_count >= 0),
  calculated_at timestamptz not null default now(),
  check (period_end >= period_start),
  -- "Not enough evidence" must never carry a number
  check (status <> 'insufficient_evidence' or score is null)
);

create index if not exists scores_business_idx
  on public.reputation_scores (business_id, calculated_at desc);

create or replace function public.block_score_edits()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  raise exception 'Reputation scores are history and cannot be edited. Insert a new score instead.';
end;
$$;

drop trigger if exists scores_no_update on public.reputation_scores;
create trigger scores_no_update
  before update on public.reputation_scores
  for each row execute function public.block_score_edits();

-- 9. Score components (an unavailable component never counts as zero)
create table if not exists public.score_components (
  id uuid primary key default gen_random_uuid(),
  score_id uuid not null references public.reputation_scores (id) on delete cascade,
  component text not null
    check (component in ('sentiment', 'complaints', 'responsiveness', 'engagement', 'trend', 'visibility')),
  weight numeric(4, 3) not null check (weight between 0 and 1),
  value numeric(5, 2) check (value between 0 and 100),
  available boolean not null,
  note text,
  unique (score_id, component),
  check (available or value is null)
);

-- 10. Pipeline logs (every processing step is recorded)
create table if not exists public.pipeline_logs (
  id uuid primary key default gen_random_uuid(),
  source_id uuid references public.sources (id) on delete set null,
  step text not null,
  status text not null check (status in ('started', 'succeeded', 'failed', 'skipped')),
  message text,
  records_processed integer check (records_processed >= 0),
  started_at timestamptz not null default now(),
  finished_at timestamptz
);

create index if not exists logs_source_idx on public.pipeline_logs (source_id, started_at desc);

-- Updated-at triggers
drop trigger if exists sources_set_updated_at on public.sources;
create trigger sources_set_updated_at
  before update on public.sources
  for each row execute function public.set_updated_at();

-- Lock everything until access rules are added
alter table public.sources enable row level security;
alter table public.source_observations enable row level security;
alter table public.consumer_feedback enable row level security;
alter table public.business_responses enable row level security;
alter table public.methodology_versions enable row level security;
alter table public.sentiment_results enable row level security;
alter table public.complaint_topics enable row level security;
alter table public.reputation_scores enable row level security;
alter table public.score_components enable row level security;
alter table public.pipeline_logs enable row level security;