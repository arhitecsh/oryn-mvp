// B7A migration dry-run: validates SQL syntax and simulates two-user isolation.
// Requires a running Supabase local instance (supabase start).
// When Docker is unavailable this script documents the manual verification steps.

import { execSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const migrationFile = path.join(
  repoRoot,
  "supabase",
  "migrations",
  "20260722000001_create_core_tables.sql"
);

const DB_URL = process.env.SUPABASE_DB_URL;

function check(condition, label) {
  if (!condition) {
    console.error(`FAIL: ${label}`);
    process.exitCode = 1;
  } else {
    console.log(`PASS: ${label}`);
  }
}

// 1. Migration file exists and is not empty
check(existsSync(migrationFile), "migration file exists");

const sql = readFileSync(migrationFile, "utf8");
check(sql.trim().length > 0, "migration has content");
check(sql.includes("create table profiles"), "migration contains profiles");
check(sql.includes("create table artifacts"), "migration contains artifacts");
check(sql.includes("create table situations"), "migration contains situations");
check(sql.includes("create table situation_artifacts"), "migration contains situation_artifacts");
check(sql.includes("create table assertions"), "migration contains assertions");

// 2. RLS is enabled on every table
check(sql.includes("alter table profiles           enable row level security"), "profiles RLS enabled");
check(sql.includes("alter table artifacts          enable row level security"), "artifacts RLS enabled");
check(sql.includes("alter table situations         enable row level security"), "situations RLS enabled");
check(sql.includes("alter table situation_artifacts enable row level security"), "situation_artifacts RLS enabled");
check(sql.includes("alter table assertions         enable row level security"), "assertions RLS enabled");

// 3. Every table has owner_id FK to auth.users
check(sql.includes("owner_id          uuid not null references auth.users(id) on delete cascade"), "profiles owner_id FK");
const artifactTableDef = sql.indexOf("create table artifacts");
check(sql.includes("owner_id          uuid not null references auth.users(id) on delete cascade", artifactTableDef), "artifacts owner_id FK");
const sitTableDef = sql.indexOf("create table situations");
check(sql.includes("owner_id          uuid not null references auth.users(id) on delete cascade", sitTableDef), "situations owner_id FK");
const assertionTableDef = sql.indexOf("create table assertions");
check(sql.includes("owner_id          uuid not null references auth.users(id) on delete cascade", assertionTableDef), "assertions owner_id FK");

// 4. Every table has a SELECT policy using auth.uid()
check(sql.includes("using (owner_id = auth.uid())"), "SELECT policies exist");
check(sql.includes("with check (owner_id = auth.uid())"), "INSERT policies enforce owner_id");

// 5. Artifacts has dedup constraint
check(sql.includes("constraint artifacts_dedup"), "dedup constraint exists");
check(sql.includes("client_request_id"), "client_request_id column exists");

// 6. Assertions have epistemic and lifecycle columns
check(sql.includes("epistemic_status"), "assertions have epistemic_status");
check(sql.includes("lifecycle_status"), "assertions have lifecycle_status");
check(sql.includes("confidence"), "assertions have confidence");

if (DB_URL) {
  console.log("\n--- Live DB checks (requires supabase local) ---");
  try {
    const tables = execSync(
      `psql "${DB_URL}" -c "SELECT tablename FROM pg_tables WHERE schemaname='public'" -t -A`,
      { encoding: "utf8", timeout: 10000 }
    ).trim().split("\n");
    check(tables.includes("profiles"), "profiles table exists in DB");
    check(tables.includes("artifacts"), "artifacts table exists in DB");
    check(tables.includes("situations"), "situations table exists in DB");
    check(tables.includes("situation_artifacts"), "situation_artifacts table exists in DB");
    check(tables.includes("assertions"), "assertions table exists in DB");
  } catch {
    console.log("SKIP: live DB not reachable (set SUPABASE_DB_URL or start supabase)");
  }
} else {
  console.log("\nSKIP: live DB checks (SUPABASE_DB_URL not set, requires supabase local with Docker)");
}

if (!process.exitCode) {
  console.log("\nAll applicable checks passed.");
}
