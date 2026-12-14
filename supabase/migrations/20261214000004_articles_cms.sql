-- RecoverIntel — article CMS tables
-- Articles are stored in the database so the content team can create,
-- edit, review and publish articles without developer involvement.

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text,
  category text not null,
  content text not null,
  author text not null default 'RecoverIntel Editorial Team',
  status text not null default 'draft',
  seo_title text,
  meta_description text,
  sources jsonb not null default '[]',
  version integer not null default 1,
  published_at timestamptz,
  last_reviewed date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint articles_status_check
    check (status in ('draft', 'review', 'published', 'archived'))
);

create index if not exists articles_status_idx on public.articles (status);
create index if not exists articles_category_idx on public.articles (category);

-- Version history: a new row is appended on every save.
create table if not exists public.article_versions (
  id uuid primary key default gen_random_uuid(),
  article_id uuid not null references public.articles(id) on delete cascade,
  version integer not null,
  title text not null,
  description text,
  content text not null,
  author text,
  sources jsonb not null default '[]',
  editor_note text,
  created_at timestamptz not null default now()
);

create index if not exists article_versions_article_idx
  on public.article_versions (article_id, version desc);

grant all on public.articles, public.article_versions
  to service_role, anon, authenticated;

alter table public.articles enable row level security;
alter table public.article_versions enable row level security;

-- Public visitors (via the anon role) may only read published articles.
create policy "articles_public_read"
  on public.articles
  for select to anon
  using (status = 'published');

-- Admins manage articles; version history is readable by admins only.
create policy "articles_admin_all"
  on public.articles
  for all to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'app_role') = 'admin');

create policy "article_versions_admin_read"
  on public.article_versions
  for select to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'app_role') = 'admin');
