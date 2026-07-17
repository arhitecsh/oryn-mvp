import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

// B4 verification: the Situation Detail actions (confirm assertion, add watch)
// only matter if they surface in Today. This test locks the data contract that
// getTodaySignals reads, so B4's handlers stay wired to the Today surface.

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(tmpdir(), `oryn-signals-test-${Date.now()}`);

execFileSync(
  path.join(repoRoot, "node_modules", ".bin", "tsc"),
  [
    "lib/today-signals.ts",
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

const { getTodaySignals } = await import(pathToFileURL(path.join(outDir, "today-signals.js")).href);

const now = new Date();
const iso = (offsetMs) => new Date(now.getTime() + offsetMs).toISOString();
const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

function baseWork(overrides) {
  return {
    id: "w1",
    title: "Test Situation",
    type: "Casting",
    segment: "Model",
    client: "Test Client",
    personId: "p1",
    status: "Option",
    date: "Tomorrow",
    time: "11:00",
    rate: "TBC",
    gross: 0,
    net: 0,
    currency: "USD",
    location: "TBC",
    usage: "TBC",
    risks: [],
    missingFields: [],
    nextActions: [],
    paymentStatus: "Expected",
    followUpDate: "Today",
    confidence: "High",
    sourceChannel: "Test",
    sourceSnippet: "raw",
    notes: "",
    ...overrides
  };
}

// A watch added from the detail screen (due within 7 days) must appear in Today > Watch.
const withWatch = baseWork({
  watches: [{ id: "watch-1", label: "Wait for contract", condition: "if no reply", dueAt: iso(2 * DAY), active: true, status: "active" }]
});
const s1 = getTodaySignals([withWatch], now);
assert.equal(s1.watch.length, 1, "added watch should surface in Today Watch");
assert.equal(s1.watch[0].title, "Wait for contract");

// A confirmed assertion (within last 24h) must appear in Today > Know.
const withConfirmed = baseWork({
  assertions: [{ id: "a1", label: "Call time 11:00", confirmed: true, confirmedAt: iso(-1 * HOUR) }]
});
const s2 = getTodaySignals([withConfirmed], now);
assert.equal(s2.know.length, 1, "confirmed assertion should surface in Today Know");

// A retracted / unconfirmed assertion must NOT appear in Know.
const withRetracted = baseWork({
  assertions: [{ id: "a2", label: "Maybe at studio", confirmed: false, retracted: true }]
});
const s3 = getTodaySignals([withRetracted], now);
assert.equal(s3.know.length, 0, "retracted assertion must not surface in Know");

// A done watch must NOT surface.
const withDoneWatch = baseWork({
  watches: [{ id: "watch-2", label: "Old watch", dueAt: iso(2 * DAY), status: "done" }]
});
const s4 = getTodaySignals([withDoneWatch], now);
assert.equal(s4.watch.length, 0, "done watch must not surface");

rmSync(outDir, { recursive: true, force: true });

console.log("Situation signals smoke tests passed.");
