-- RecoverIntel — grants and admin access policy
-- The table created in migration 1 did not inherit default role grants,
-- so grant explicitly. Also replace the placeholder admin policy with a
-- real one based on the app_role claim.

grant all on public.research_submissions to service_role, anon, authenticated;

drop policy if exists "research_submissions_admin_read" on public.research_submissions;

create policy "research_submissions_admin_read"
  on public.research_submissions
  for select to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'app_role') = 'admin');
