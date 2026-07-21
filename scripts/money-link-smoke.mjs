import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

// B6 verification: the Money aggregation and per-situation link are derived from
// the record list, so the breakdown totals and drill-down targets stay correct.

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(tmpdir(), `oryn-money-test-${Date.now()}`);

execFileSync(
  path.join(repoRoot, "node_modules", ".bin", "tsc"),
  [
    "lib/money-utils.ts",
    "lib/payment-sync.ts",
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

const { getMoneyBreakdown, computeMoneySnapshot, linkedSituationId } = await import(
  pathToFileURL(path.join(outDir, "money-utils.js")).href
);
const {
  isMoneyRecordLinkedToSituation,
  isSituationPaidAfterRecord,
  markMoneyRecordsPaidForSituation,
  markWorkItemPaid,
  unpaidAmountForSituation
} = await import(pathToFileURL(path.join(outDir, "payment-sync.js")).href);

const records = [
  { id: "money-s1", label: "A", amount: 1000, status: "Expected", detail: "", situationId: "s1" },
  { id: "money-s2", label: "B", amount: 500, status: "Paid", detail: "", workItemId: "s2" },
  { id: "money-s3", label: "C", amount: 800, status: "Overdue", detail: "", situationId: "s3" },
  { id: "money-s4", label: "D", amount: 300, status: "Pending", detail: "" }
];

// Link resolution: situationId, then workItemId, then money- prefix.
assert.equal(linkedSituationId(records[0]), "s1");
assert.equal(linkedSituationId(records[1]), "s2");
assert.equal(linkedSituationId(records[3]), "s4", "money- prefix fallback");

const breakdown = getMoneyBreakdown(records);
const byKey = Object.fromEntries(breakdown.map((bucket) => [bucket.key, bucket]));
assert.equal(byKey.expected.total, 1000, "expected bucket total");
assert.equal(byKey.received.total, 500, "received bucket total");
assert.equal(byKey.overdue.total, 800, "overdue bucket total");
assert.equal(byKey.invoiced.total, 300, "invoiced bucket total");
assert.ok(!breakdown.some((bucket) => bucket.records.length === 0), "empty buckets are dropped");
assert.equal(breakdown[0].key, "overdue", "overdue surfaces first");

const snapshot = computeMoneySnapshot(records, { currentBalance: 4200, monthlyTarget: 5000 });
assert.equal(snapshot.currentBalance, 4200, "balance preserved from base");
assert.equal(snapshot.monthlyTarget, 5000, "goal preserved from base");
assert.equal(snapshot.expected, 1000);
assert.equal(snapshot.paid, 500);
assert.equal(snapshot.overdue, 800);
assert.equal(snapshot.pending, 300);
assert.equal(snapshot.confirmed, 800, "confirmed = paid + invoiced");

assert.equal(isMoneyRecordLinkedToSituation(records[0], "s1"), true, "situationId record links to situation");
assert.equal(isMoneyRecordLinkedToSituation(records[1], "s2"), true, "workItemId record links to situation");
assert.equal(isMoneyRecordLinkedToSituation(records[3], "s4"), true, "legacy money-id record links to situation");
assert.equal(unpaidAmountForSituation(records, "s1"), 1000, "unpaid linked amount is used for balance");

const paidRecords = markMoneyRecordsPaidForSituation(records, "s1");
assert.equal(paidRecords[0].status, "Paid", "paying a situation updates its linked Money record");
assert.equal(paidRecords[0].detail, "Marked paid");
assert.equal(paidRecords[2].status, "Overdue", "unrelated Money records stay unchanged");

const installmentRecords = [
  { id: "part-1", label: "Part 1", amount: 400, status: "Expected", detail: "", situationId: "split" },
  { id: "part-2", label: "Part 2", amount: 600, status: "Expected", detail: "", situationId: "split" }
];
assert.equal(
  isSituationPaidAfterRecord(installmentRecords, "split", "part-1"),
  false,
  "one installment does not close the Situation"
);
assert.equal(
  isSituationPaidAfterRecord([{ ...installmentRecords[0], status: "Paid" }, installmentRecords[1]], "split", "part-2"),
  true,
  "the last installment closes the Situation"
);

const work = {
  id: "s1",
  status: "Confirmed",
  paymentStatus: "Expected",
  missingFields: ["Invoice"],
  risks: ["Payment overdue"],
  history: []
};
const paidWork = markWorkItemPaid(work, "2026-07-17T12:00:00.000Z", "event-paid-s1");
assert.equal(paidWork.status, "Paid", "paying a Money record updates the linked Situation status");
assert.equal(paidWork.paymentStatus, "Paid");
assert.equal(paidWork.history[0].kind, "marked_paid", "Situation receives payment history");

rmSync(outDir, { recursive: true, force: true });

console.log("Money link smoke tests passed.");
