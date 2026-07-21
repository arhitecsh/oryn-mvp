import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

// B5 verification: People are derived from Situations (WorkItems) so the
// two-way link stays correct when situations change.

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(tmpdir(), `oryn-people-test-${Date.now()}`);

execFileSync(
  path.join(repoRoot, "node_modules", ".bin", "tsc"),
  [
    "lib/people-utils.ts",
    "lib/money-utils.ts",
    "lib/types.ts",
    "--target",
    "ES2020",
    "--module",
    "NodeNext",
    "--moduleResolution",
    "NodeNext",
    "--outDir",
    outDir,
    "--skipLibCheck",
    "--esModuleInterop"
  ],
  { cwd: repoRoot, stdio: "inherit" }
);

const { derivePerson, getPersonSituations } = await import(
  pathToFileURL(path.join(outDir, "people-utils.js")).href
);

function work(id, personId, overrides = {}) {
  return {
    id,
    title: id,
    type: "Casting",
    segment: "Model",
    client: "C",
    personId,
    status: "Option",
    date: "Tomorrow",
    time: "11:00",
    rate: "TBC",
    gross: 0,
    net: 0,
    currency: "USD",
    location: "",
    usage: "",
    risks: [],
    missingFields: [],
    nextActions: [],
    paymentStatus: "Expected",
    followUpDate: "Today",
    confidence: "High",
    sourceChannel: "T",
    sourceSnippet: "",
    notes: "",
    ...overrides
  };
}

const person = {
  id: "p1",
  name: "Agent A",
  role: "Booker",
  company: "Studio",
  category: "Agents",
  lastInteraction: "Today",
  openLoops: "",
  moneyConnected: "",
  status: "Active",
  notes: "",
  suggestedMessage: ""
};

const workItems = [work("s1", "p1"), work("s2", "p1"), work("s3", "p2")];
const moneyRecords = [
  { id: "money-s1", label: "C", amount: 1000, status: "Expected", detail: "", workItemId: "s1" },
  { id: "money-s2", label: "C", amount: 500, status: "Paid", detail: "", workItemId: "s2" },
  { id: "money-s3", label: "C", amount: 900, status: "Expected", detail: "", workItemId: "s3" },
  // B6-style record linked only via situationId (no workItemId) — matches the
  // real mock data. Regression guard: derivePerson must resolve this the same
  // way money-utils does, or the contact's money totals silently drop it.
  { id: "sample-fee", label: "C", amount: 300, status: "Paid", detail: "", situationId: "s1" }
];

assert.equal(getPersonSituations(workItems, "p1").length, 2, "p1 should link 2 situations");

const derived = derivePerson(person, workItems, moneyRecords);
assert.deepEqual(derived.situationIds, ["s1", "s2"], "situationIds link only p1's situations");
assert.equal(derived.totalMoneyExpected, 1000, "expected sums only p1's non-paid records");
assert.equal(
  derived.totalMoneyReceived,
  800,
  "received sums p1's paid records incl. situationId-linked ones"
);

const noSituations = derivePerson({ ...person, id: "p9" }, workItems, moneyRecords);
assert.deepEqual(noSituations.situationIds, [], "person with no situations links none");

rmSync(outDir, { recursive: true, force: true });

console.log("People link smoke tests passed.");
