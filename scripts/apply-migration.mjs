// Applies supabase/migrations/*.sql to the Supabase database.
// Usage: node scripts/apply-migration.mjs [migration-file]
// Requires SUPABASE_DB_URL (direct or pooler connection string) in env.
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const migrationsDir = join(root, "supabase", "migrations");

const dbUrl =
  process.env.SUPABASE_DB_URL ??
  process.env.DATABASE_URL ??
  (() => {
    // Fallback: build from Supabase env vars + DB password if present
    const url = process.env.SUPABASE_URL;
    const password = process.env.SUPABASE_DB_PASSWORD;
    if (!url || !password) return null;
    const ref = url.replace("https://", "").split(".")[0];
    return `postgresql://postgres:${encodeURIComponent(password)}@db.${ref}.supabase.co:5432/postgres`;
  })();

if (!dbUrl) {
  console.error("Set SUPABASE_DB_URL (or DATABASE_URL) to run migrations.");
  process.exit(1);
}

const files = process.argv.slice(2).length
  ? process.argv.slice(2).map((f) => join(root, f))
  : readdirSync(migrationsDir)
      .filter((f) => f.endsWith(".sql"))
      .sort()
      .map((f) => join(migrationsDir, f));

const client = new pg.Client({ connectionString: dbUrl });
await client.connect();

try {
  for (const file of files) {
    const sql = readFileSync(file, "utf8");
    console.log(`Applying ${file} …`);
    await client.query(sql);
    console.log("  ✓ done");
  }
  console.log("\nAll migrations applied.");
} finally {
  await client.end();
}
