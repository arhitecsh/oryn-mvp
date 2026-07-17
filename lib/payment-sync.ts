import type { MoneyRecord, WorkItem } from "./types";
import { linkedSituationId } from "./money-utils";

export function isMoneyRecordLinkedToSituation(record: MoneyRecord, situationId: string): boolean {
  return linkedSituationId(record) === situationId;
}

export function unpaidAmountForSituation(records: MoneyRecord[], situationId: string): number {
  return records
    .filter((record) => record.status !== "Paid" && isMoneyRecordLinkedToSituation(record, situationId))
    .reduce((sum, record) => sum + record.amount, 0);
}

export function markMoneyRecordsPaidForSituation(records: MoneyRecord[], situationId: string): MoneyRecord[] {
  return records.map((record) =>
    record.status !== "Paid" && isMoneyRecordLinkedToSituation(record, situationId)
      ? { ...record, status: "Paid", detail: "Marked paid" }
      : record
  );
}

export function isSituationPaidAfterRecord(
  records: MoneyRecord[],
  situationId: string,
  paidRecordId: string
): boolean {
  const linkedRecords = records.filter((record) => isMoneyRecordLinkedToSituation(record, situationId));
  return linkedRecords.length > 0 && linkedRecords.every(
    (record) => record.id === paidRecordId || record.status === "Paid"
  );
}

export function markWorkItemPaid(work: WorkItem, at: string, eventId: string): WorkItem {
  if (work.paymentStatus === "Paid") {
    return work;
  }

  return {
    ...work,
    status: "Paid",
    paymentStatus: "Paid",
    missingFields: [],
    risks: [],
    history: [{ id: eventId, kind: "marked_paid", label: "Marked paid", at }, ...(work.history || [])]
  };
}
