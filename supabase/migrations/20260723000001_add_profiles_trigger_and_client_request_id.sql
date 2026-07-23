-- B9A: Profiles auto-creation on signup, situations client_request_id
-- Extends B7A migration for the backend vertical slice

-- Auto-create profile on user signup
create or replace function handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, owner_id, schema_version, display_name)
  values (
    new.id,
    new.id,
    1,
    coalesce(new.raw_user_meta_data ->> 'display_name', '')
  );
  return new;
end;
$$;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- Add client_request_id to situations for idempotency
alter table situations
  add column if not exists client_request_id text;

alter table situations
  add constraint situations_dedup unique (owner_id, client_request_id);

-- Add index for faster lookup by client_request_id
create index if not exists idx_situations_client_request
  on situations (owner_id, client_request_id);
