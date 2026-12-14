-- RecoverIntel — research submissions table
-- Run this in the Supabase SQL Editor (or via supabase db push).

create table if not exists public.research_submissions (
  id uuid primary key default gen_random_uuid(),
  country text not null,
  period text,
  service_type text not null,
  company_name text not null,
  company_website text,
  discovery_source text,
  issues text[] not null default '{}',
  risks_explained text,
  recovery_communications text,
  experience_description text,
  educational_interests text[] not null default '{}',
  contact_name text,
  contact_email text,
  contact_phone text,
  privacy_ack boolean not null default false,
  contact_permission boolean not null default false,
  newsletter_consent boolean not null default false,
  consent_version text,
  created_at timestamptz not null default now()
);

alter table public.research_submissions enable row level security;

-- The website inserts through a server route handler using the service role
-- key, so no anon insert policy is strictly required. This policy is a
-- fallback only if the app is ever configured to insert with the anon key.
create policy "research_submissions_anon_insert"
  on public.research_submissions
  for insert to anon
  with check (true);

-- Phase 6: replace this placeholder with a proper admin policy
-- (e.g. using a custom role claim) before the admin dashboard ships.
create policy "research_submissions_admin_read"
  on public.research_submissions
  for select to authenticated
  using (true);
