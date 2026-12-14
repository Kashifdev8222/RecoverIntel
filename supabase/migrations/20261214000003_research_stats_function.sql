-- RecoverIntel — research statistics helper
-- Groups rows by a column; for array columns (issues, educational_interests)
-- it unnest-lateral-expands first. For created_at it buckets by month.
-- Returns table(label text, count bigint).

create or replace function public.research_group_counts(
  group_column text,
  since_ts timestamptz default null
)
returns table (label text, count bigint)
language sql
stable
security definer
set search_path = public
as $$
  select label, count(*)::bigint as count
  from (
    select case
      when group_column = 'issues'
        then issue
      when group_column = 'educational_interests'
        then interest
      when group_column = 'created_at_month'
        then to_char(created_at, 'YYYY-MM')
      when group_column = 'country' then country
      when group_column = 'service_type' then service_type
      else null
    end as label
    from public.research_submissions rs
    left join lateral unnest(rs.issues) as issue on group_column = 'issues'
    left join lateral unnest(rs.educational_interests) as interest
      on group_column = 'educational_interests'
    where (since_ts is null or rs.created_at >= since_ts)
  ) t
  where label is not null and label <> ''
  group by label
  order by count desc, label asc;
$$;

grant execute on function public.research_group_counts(text, timestamptz)
  to service_role, authenticated;
