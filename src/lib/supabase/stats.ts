import { connection } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";

export type StatGroup = { label: string; count: number };

export type ResearchStats = {
  total: number;
  last30Days: number;
  countries: StatGroup[];
  issues: StatGroup[];
  serviceTypes: StatGroup[];
  educationalInterests: StatGroup[];
  monthly: StatGroup[];
};

/** Minimum group size for public display — prevents identifying individuals. */
export const PUBLIC_MIN_GROUP_SIZE = 5;
/** Minimum sample size before any public statistics are shown. */
export const PUBLIC_MIN_TOTAL = 10;

async function groupQuery(column: string): Promise<StatGroup[]> {
  const client = createServiceClient();
  const { data, error } = await client.rpc("research_group_counts", {
    group_column: column,
    since_ts: null,
  });
  if (error) throw error;
  return (data ?? []).map((row: { label: string; count: number }) => ({
    label: row.label,
    count: Number(row.count),
  }));
}

export async function getResearchStats(): Promise<ResearchStats> {
  // Live data — never prerender it.
  await connection();

  const client = createServiceClient();

  const totalQuery = await client
    .from("research_submissions")
    .select("id", { count: "exact", head: true });
  if (totalQuery.error) throw totalQuery.error;
  const total = totalQuery.count ?? 0;

  const since30 = new Date();
  since30.setDate(since30.getDate() - 30);
  const last30Query = await client
    .from("research_submissions")
    .select("id", { count: "exact", head: true })
    .gte("created_at", since30.toISOString());
  const last30Days = last30Query.count ?? 0;

  const [countries, serviceTypes, issues, educationalInterests, monthlyRaw] =
    await Promise.all([
      groupQuery("country"),
      groupQuery("service_type"),
      groupQuery("issues"),
      groupQuery("educational_interests"),
      groupQuery("created_at_month"),
    ]);

  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
  const monthly = monthlyRaw
    .filter((m) => m.label >= sixMonthsAgo.toISOString().slice(0, 7))
    .sort((a, b) => a.label.localeCompare(b.label));

  return {
    total,
    last30Days,
    countries,
    issues,
    serviceTypes,
    educationalInterests,
    monthly,
  };
}

/** Applies small-group suppression for public display. */
export function suppressStats(stats: ResearchStats): ResearchStats {
  const suppress = (groups: StatGroup[]) =>
    groups.filter((g) => g.count >= PUBLIC_MIN_GROUP_SIZE);
  return {
    ...stats,
    countries: suppress(stats.countries),
    issues: suppress(stats.issues),
    serviceTypes: suppress(stats.serviceTypes),
    educationalInterests: suppress(stats.educationalInterests),
    monthly: suppress(stats.monthly),
  };
}
