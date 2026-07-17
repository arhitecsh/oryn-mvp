import type { MoneyBucket, MoneyBucketKey, MoneyRecord, MoneySnapshot } from "./types";

// B6: Money layer <-> Situation link. Money records belong to situations and the
// aggregated Money view is derived from the record list so the breakdown and the
// per-situation drill-down always agree. Aggregation lives here (not in the UI).

export function linkedSituationId(record: MoneyRecord): string | undefined {
  return record.situationId || record.workItemId || (record.id.startsWith("money-") ? record.id.slice(6) : undefined);
}

function bucketForStatus(status: MoneyRecord["status"]): MoneyBucketKey {
  if (status === "Paid") {
    return "received";
  }
  if (status === "Overdue") {
    return "overdue";
  }
  if (status === "Pending") {
    return "invoiced";
  }
  return "expected";
}

const bucketMeta: Record<MoneyBucketKey, { label: string; tone: MoneyBucket["tone"] }> = {
  expected: { label: "Expected", tone: "open" },
  invoiced: { label: "Invoiced", tone: "open" },
  received: { label: "Received", tone: "paid" },
  overdue: { label: "Overdue", tone: "risk" }
};

const bucketOrder: MoneyBucketKey[] = ["overdue", "invoiced", "expected", "received"];

export function getMoneyBreakdown(records: MoneyRecord[]): MoneyBucket[] {
  const grouped: Record<MoneyBucketKey, MoneyRecord[]> = {
    expected: [],
    invoiced: [],
    received: [],
    overdue: []
  };

  for (const record of records) {
    grouped[bucketForStatus(record.status)].push(record);
  }

  return bucketOrder
    .map((key) => ({
      key,
      label: bucketMeta[key].label,
      tone: bucketMeta[key].tone,
      total: grouped[key].reduce((sum, record) => sum + record.amount, 0),
      records: grouped[key]
    }))
    .filter((bucket) => bucket.records.length > 0);
}

// Recomputes the situation-derived parts of the snapshot from the records while
// preserving the user-controlled balance and goal.
export function computeMoneySnapshot(records: MoneyRecord[], base: Pick<MoneySnapshot, "currentBalance" | "monthlyTarget">): MoneySnapshot {
  const sumByStatus = (status: MoneyRecord["status"]) =>
    records.filter((record) => record.status === status).reduce((sum, record) => sum + record.amount, 0);

  const paid = sumByStatus("Paid");
  const expected = sumByStatus("Expected") + sumByStatus("Upcoming");
  const pending = sumByStatus("Pending");
  const overdue = sumByStatus("Overdue");

  return {
    currentBalance: base.currentBalance,
    monthlyTarget: base.monthlyTarget,
    confirmed: paid + pending,
    expected,
    pending,
    paid,
    overdue
  };
}
