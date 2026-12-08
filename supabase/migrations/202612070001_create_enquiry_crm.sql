begin;

create extension if not exists pgcrypto;
create schema if not exists cognify_private;
revoke all on schema cognify_private from public, anon, authenticated;

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  project_type text not null check (project_type in ('website', 'software', 'crm', 'ecommerce', 'integration', 'not-sure')),
  goals text not null check (char_length(goals) between 10 and 1500),
  features text[] not null check (cardinality(features) between 1 and 10),
  feature_details text not null default '' check (char_length(feature_details) <= 1000),
  budget text not null check (budget in ('under-5k', '5k-10k', '10k-20k', '20k-40k', '40k-plus', 'not-sure')),
  timescale text not null check (timescale in ('asap', '1-3-months', '3-6-months', '6-plus-months', 'flexible')),
  name text not null check (char_length(name) between 2 and 120),
  company text not null default '' check (char_length(company) <= 160),
  email text not null check (char_length(email) <= 254),
  phone text not null default '' check (char_length(phone) <= 40),
  consent boolean not null check (consent = true),
  status text not null default 'New' check (status in ('New', 'Reviewing', 'Contacted', 'Quoted', 'In Progress', 'Won', 'Lost')),
  source text not null default 'website' check (char_length(source) <= 80),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.enquiry_notes (
  id uuid primary key default gen_random_uuid(),
  enquiry_id uuid not null references public.enquiries(id) on delete cascade,
  author_id uuid not null references auth.users(id) on delete restrict,
  body text not null check (char_length(body) between 1 and 4000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.enquiry_status_history (
  id uuid primary key default gen_random_uuid(),
  enquiry_id uuid not null references public.enquiries(id) on delete cascade,
  from_status text,
  to_status text not null check (to_status in ('New', 'Reviewing', 'Contacted', 'Quoted', 'In Progress', 'Won', 'Lost')),
  changed_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists cognify_private.enquiry_rate_limits (
  key_hash text primary key check (key_hash ~ '^[0-9a-f]{64}$'),
  request_count integer not null default 1 check (request_count > 0),
  window_start timestamptz not null default now()
);

create index if not exists enquiries_status_created_idx on public.enquiries (status, created_at desc);
create index if not exists enquiries_created_idx on public.enquiries (created_at desc);
create index if not exists enquiries_email_lower_idx on public.enquiries (lower(email));
create index if not exists enquiry_notes_enquiry_created_idx on public.enquiry_notes (enquiry_id, created_at desc);
create index if not exists enquiry_history_enquiry_created_idx on public.enquiry_status_history (enquiry_id, created_at desc);
create index if not exists enquiry_rate_limits_window_idx on cognify_private.enquiry_rate_limits (window_start);

create or replace function public.cognify_set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = public, pg_temp
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists enquiries_set_updated_at on public.enquiries;
create trigger enquiries_set_updated_at before update on public.enquiries
for each row execute function public.cognify_set_updated_at();

drop trigger if exists enquiry_notes_set_updated_at on public.enquiry_notes;
create trigger enquiry_notes_set_updated_at before update on public.enquiry_notes
for each row execute function public.cognify_set_updated_at();

create or replace function public.record_enquiry_status_change()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if tg_op = 'INSERT' then
    insert into public.enquiry_status_history (enquiry_id, from_status, to_status, changed_by)
    values (new.id, null, new.status, auth.uid());
  elsif old.status is distinct from new.status then
    insert into public.enquiry_status_history (enquiry_id, from_status, to_status, changed_by)
    values (new.id, old.status, new.status, auth.uid());
  end if;
  return new;
end;
$$;

drop trigger if exists enquiry_status_history_trigger on public.enquiries;
create trigger enquiry_status_history_trigger
after insert or update of status on public.enquiries
for each row execute function public.record_enquiry_status_change();

create or replace function public.consume_enquiry_rate_limit(
  p_key text,
  p_max integer default 5,
  p_window_seconds integer default 900
)
returns table (allowed boolean, retry_after_seconds integer)
language plpgsql
security definer
set search_path = cognify_private, public, pg_temp
as $$
declare
  v_count integer;
  v_start timestamptz;
  v_now timestamptz := clock_timestamp();
begin
  if p_key !~ '^[0-9a-f]{64}$' or p_max < 1 or p_window_seconds < 1 then
    raise exception 'Invalid rate-limit parameters';
  end if;

  delete from cognify_private.enquiry_rate_limits
  where window_start < v_now - interval '1 day';

  insert into cognify_private.enquiry_rate_limits as limits (key_hash, request_count, window_start)
  values (p_key, 1, v_now)
  on conflict (key_hash) do update
  set
    request_count = case
      when limits.window_start + make_interval(secs => p_window_seconds) <= v_now then 1
      else limits.request_count + 1
    end,
    window_start = case
      when limits.window_start + make_interval(secs => p_window_seconds) <= v_now then v_now
      else limits.window_start
    end
  returning request_count, window_start into v_count, v_start;

  allowed := v_count <= p_max;
  retry_after_seconds := case
    when allowed then 0
    else greatest(1, ceil(extract(epoch from (v_start + make_interval(secs => p_window_seconds) - v_now)))::integer)
  end;
  return next;
end;
$$;

alter table public.enquiries enable row level security;
alter table public.enquiry_notes enable row level security;
alter table public.enquiry_status_history enable row level security;

drop policy if exists "Administrators read enquiries" on public.enquiries;
create policy "Administrators read enquiries"
on public.enquiries for select to authenticated
using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Administrators update enquiries" on public.enquiries;
create policy "Administrators update enquiries"
on public.enquiries for update to authenticated
using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Administrators read notes" on public.enquiry_notes;
create policy "Administrators read notes"
on public.enquiry_notes for select to authenticated
using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Administrators add notes" on public.enquiry_notes;
create policy "Administrators add notes"
on public.enquiry_notes for insert to authenticated
with check (
  (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  and author_id = (select auth.uid())
);

drop policy if exists "Administrators update own notes" on public.enquiry_notes;
create policy "Administrators update own notes"
on public.enquiry_notes for update to authenticated
using (
  (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  and author_id = (select auth.uid())
)
with check (
  (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  and author_id = (select auth.uid())
);

drop policy if exists "Administrators delete own notes" on public.enquiry_notes;
create policy "Administrators delete own notes"
on public.enquiry_notes for delete to authenticated
using (
  (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  and author_id = (select auth.uid())
);

drop policy if exists "Administrators read status history" on public.enquiry_status_history;
create policy "Administrators read status history"
on public.enquiry_status_history for select to authenticated
using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

revoke all on public.enquiries, public.enquiry_notes, public.enquiry_status_history from anon, authenticated;
grant select, update on public.enquiries to authenticated;
grant select, insert, update, delete on public.enquiry_notes to authenticated;
grant select on public.enquiry_status_history to authenticated;

revoke all on function public.consume_enquiry_rate_limit(text, integer, integer) from public, anon, authenticated;
grant execute on function public.consume_enquiry_rate_limit(text, integer, integer) to service_role;

commit;
