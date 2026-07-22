-- B7A: Supabase core schema and RLS
-- Schema version: 1 (matches STATE_SCHEMA_VERSION)
-- Tables: profiles, artifacts, situations, situation_artifacts, assertions
-- Every user table has owner_id FK -> auth.users(id) ON DELETE CASCADE
-- RLS is enabled on every table; policies enforce owner-only access

-- ── extensions ───────────────────────────────────────────────────────────────

create extension if not exists "pgcrypto" with schema extensions;

-- ── profiles ─────────────────────────────────────────────────────────────────

create table profiles (
  id            uuid primary key references auth.users(id) on delete cascade,
  owner_id      uuid not null references auth.users(id) on delete cascade,
  schema_version integer not null default 1,
  display_name  text,
  role          text,
  profession_type text not null default 'unknown',
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),

  constraint profiles_self_owner check (owner_id = id)
);

-- ── artifacts ────────────────────────────────────────────────────────────────

create table artifacts (
  id                uuid primary key default gen_random_uuid(),
  owner_id          uuid not null references auth.users(id) on delete cascade,
  schema_version    integer not null default 1,
  kind              text not null check (kind in ('text', 'screenshot', 'voice', 'file')),
  raw_content       text not null,
  source_channel    text not null,
  context           text not null check (context in ('general', 'money', 'work')),
  client_request_id text not null,
  created_at        timestamptz not null default now(),

  constraint artifacts_dedup unique (owner_id, client_request_id)
);

create index idx_artifacts_owner_created
  on artifacts (owner_id, created_at desc);

-- ── situations ───────────────────────────────────────────────────────────────

create table situations (
  id                uuid primary key default gen_random_uuid(),
  owner_id          uuid not null references auth.users(id) on delete cascade,
  schema_version    integer not null default 1,
  title             text not null,
  kind              text not null,
  status            text not null check (
    status in ('new', 'waiting', 'option', 'confirmed', 'done', 'paid', 'archived')
  ),
  profession_type   text not null default 'unknown',
  client_name       text not null default '',
  primary_person_id text,
  schedule_label    text not null default '',
  time_label        text not null default '',
  location          text not null default '',
  usage             text not null default '',
  risk_labels       text[] not null default '{}',
  missing_fields    text[] not null default '{}',
  next_actions      text[] not null default '{}',
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

create index idx_situations_owner_status
  on situations (owner_id, status);

create index idx_situations_owner_updated
  on situations (owner_id, updated_at desc);

-- ── situation_artifacts (join) ───────────────────────────────────────────────

create table situation_artifacts (
  situation_id uuid not null references situations(id) on delete cascade,
  artifact_id  uuid not null references artifacts(id) on delete cascade,
  owner_id     uuid not null references auth.users(id) on delete cascade,
  created_at   timestamptz not null default now(),

  primary key (situation_id, artifact_id)
);

create index idx_sit_art_artifact
  on situation_artifacts (artifact_id);

-- ── assertions ───────────────────────────────────────────────────────────────

create table assertions (
  id                uuid primary key default gen_random_uuid(),
  owner_id          uuid not null references auth.users(id) on delete cascade,
  situation_id      uuid not null references situations(id) on delete cascade,
  schema_version    integer not null default 1,
  field             text not null,
  value             text,
  epistemic_status  text not null check (
    epistemic_status in ('observed', 'inferred', 'user_confirmed')
  ),
  lifecycle_status  text not null default 'active' check (
    lifecycle_status in ('active', 'retracted', 'superseded')
  ),
  confidence        text not null check (confidence in ('High', 'Medium', 'Low')),
  source_artifact_id uuid references artifacts(id) on delete set null,
  source_quote      text,
  created_at        timestamptz not null default now(),
  confirmed_at      timestamptz
);

create index idx_assertions_situation
  on assertions (situation_id, field);

create index idx_assertions_owner
  on assertions (owner_id);

-- ── updated_at triggers ──────────────────────────────────────────────────────

create or replace function trigger_set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger trg_profiles_updated_at
  before update on profiles for each row execute function trigger_set_updated_at();

create trigger trg_situations_updated_at
  before update on situations for each row execute function trigger_set_updated_at();

-- ── RLS enable ───────────────────────────────────────────────────────────────

alter table profiles           enable row level security;
alter table artifacts          enable row level security;
alter table situations         enable row level security;
alter table situation_artifacts enable row level security;
alter table assertions         enable row level security;

-- ── RLS policies: profiles ───────────────────────────────────────────────────

create policy "profiles_select_own"
  on profiles for select
  using (owner_id = auth.uid());

create policy "profiles_insert_own"
  on profiles for insert
  with check (owner_id = auth.uid());

create policy "profiles_update_own"
  on profiles for update
  using (owner_id = auth.uid())
  with check (owner_id = auth.uid());

create policy "profiles_delete_own"
  on profiles for delete
  using (owner_id = auth.uid());

-- ── RLS policies: artifacts ──────────────────────────────────────────────────

create policy "artifacts_select_own"
  on artifacts for select
  using (owner_id = auth.uid());

create policy "artifacts_insert_own"
  on artifacts for insert
  with check (owner_id = auth.uid());

create policy "artifacts_update_own"
  on artifacts for update
  using (owner_id = auth.uid())
  with check (owner_id = auth.uid());

create policy "artifacts_delete_own"
  on artifacts for delete
  using (owner_id = auth.uid());

-- ── RLS policies: situations ─────────────────────────────────────────────────

create policy "situations_select_own"
  on situations for select
  using (owner_id = auth.uid());

create policy "situations_insert_own"
  on situations for insert
  with check (owner_id = auth.uid());

create policy "situations_update_own"
  on situations for update
  using (owner_id = auth.uid())
  with check (owner_id = auth.uid());

create policy "situations_delete_own"
  on situations for delete
  using (owner_id = auth.uid());

-- ── RLS policies: situation_artifacts ────────────────────────────────────────

create policy "sit_art_select_own"
  on situation_artifacts for select
  using (owner_id = auth.uid());

create policy "sit_art_insert_own"
  on situation_artifacts for insert
  with check (owner_id = auth.uid());

create policy "sit_art_update_own"
  on situation_artifacts for update
  using (owner_id = auth.uid())
  with check (owner_id = auth.uid());

create policy "sit_art_delete_own"
  on situation_artifacts for delete
  using (owner_id = auth.uid());

-- ── RLS policies: assertions ─────────────────────────────────────────────────

create policy "assertions_select_own"
  on assertions for select
  using (owner_id = auth.uid());

create policy "assertions_insert_own"
  on assertions for insert
  with check (owner_id = auth.uid());

create policy "assertions_update_own"
  on assertions for update
  using (owner_id = auth.uid())
  with check (owner_id = auth.uid());

create policy "assertions_delete_own"
  on assertions for delete
  using (owner_id = auth.uid());

-- ── service role guard (unenforceable in SQL, documented here) ───────────────
-- Service role key (service_role) must never be used in frontend code.
-- Supabase client libraries default to anon key; backend API routes may use
-- service role only after verifying the caller is the application server.
