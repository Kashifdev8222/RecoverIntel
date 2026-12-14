-- RecoverIntel — newsletter subscriptions, email delivery tracking,
-- and research follow-up fields.

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  first_name text,
  status text not null default 'pending',
  confirm_token text unique not null default gen_random_uuid()::text,
  unsubscribe_token text unique not null default gen_random_uuid()::text,
  consent_version text,
  source text not null default 'footer',
  subscribed_at timestamptz not null default now(),
  confirmed_at timestamptz,
  unsubscribed_at timestamptz,
  constraint newsletter_status_check
    check (status in ('pending', 'active', 'unsubscribed'))
);

create index if not exists newsletter_status_idx
  on public.newsletter_subscribers (status);

-- One row per sequence step delivered to a subscriber.
create table if not exists public.email_deliveries (
  id uuid primary key default gen_random_uuid(),
  subscriber_id uuid not null
    references public.newsletter_subscribers(id) on delete cascade,
  step integer not null,
  email_type text not null,
  status text not null default 'sent',
  error text,
  sent_at timestamptz not null default now(),
  constraint email_deliveries_status_check
    check (status in ('sent', 'simulated', 'failed')),
  constraint email_deliveries_unique_step
    unique (subscriber_id, step)
);

-- Every outbound email attempt, for admin review and dev verification.
create table if not exists public.email_log (
  id uuid primary key default gen_random_uuid(),
  recipient text not null,
  subject text not null,
  step integer,
  provider text,
  status text not null,
  body_html text,
  error text,
  created_at timestamptz not null default now()
);

create index if not exists email_log_created_idx
  on public.email_log (created_at desc);

-- Research follow-up workflow (used with contact_permission only).
alter table public.research_submissions
  add column if not exists followup_status text not null default 'none';
alter table public.research_submissions
  add column if not exists followup_notes text;

grant all on public.newsletter_subscribers, public.email_deliveries,
  public.email_log to service_role, authenticated;

alter table public.newsletter_subscribers enable row level security;
alter table public.email_deliveries enable row level security;
alter table public.email_log enable row level security;

-- Public endpoints (subscribe/confirm/unsubscribe) are handled by server
-- route handlers using the service role key, so no anon policies are
-- required. The research_submissions grants from migration 2 already
-- cover the new columns.
