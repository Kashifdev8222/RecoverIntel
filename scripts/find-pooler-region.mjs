// Finds which Supabase pooler region hosts this project.
// Usage: SUPABASE_DB_PASSWORD="..." PROJECT_REF="..." node scripts/find-pooler-region.mjs
import pg from "pg";

const ref = process.env.PROJECT_REF;
const password = process.env.SUPABASE_DB_PASSWORD;
if (!ref || !password) {
  console.error("Set PROJECT_REF and SUPABASE_DB_PASSWORD.");
  process.exit(1);
}

const regions = [
  "ap-southeast-1",
  "ap-south-1",
  "ap-southeast-2",
  "ap-northeast-1",
  "eu-central-1",
  "eu-west-1",
  "eu-west-2",
  "us-east-1",
  "us-west-1",
  "us-west-2",
  "sa-east-1",
  "ca-central-1",
];

for (const region of regions) {
  const host = `aws-0-${region}.pooler.supabase.com`;
  const url = `postgresql://postgres.${ref}:${encodeURIComponent(password)}@${host}:6543/postgres`;
  const client = new pg.Client({
    connectionString: url,
    connectionTimeoutMillis: 10000,
  });
  try {
    await client.connect();
    console.log(`✓ ${region} — connected (tenant found)`);
    await client.end();
    break;
  } catch (err) {
    const message = String(err?.message ?? err);
    if (/tenant|user.*not found/i.test(message)) {
      console.log(`✗ ${region} — tenant not found`);
    } else if (/password authentication failed/i.test(message)) {
      console.log(`✓✓ ${region} — TENANT FOUND but password rejected: ${message.split("\n")[0]}`);
      break;
    } else {
      console.log(`? ${region} — ${message.split("\n")[0]}`);
    }
    await client.end().catch(() => {});
  }
}
console.log("Done.");
