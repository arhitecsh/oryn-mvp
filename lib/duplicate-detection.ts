import type { WorkItem } from "./types";

function normalizeDuplicateValue(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

export function duplicateKeyForSituation(
  item: Pick<WorkItem, "client" | "gross" | "sourceSnippet" | "type">
) {
  return [
    normalizeDuplicateValue(item.sourceSnippet),
    normalizeDuplicateValue(item.client),
    item.gross,
    normalizeDuplicateValue(item.type)
  ].join("|");
}

export function findDuplicateSituation(items: WorkItem[], candidate: WorkItem) {
  return items.find(
    (item) =>
      duplicateKeyForSituation(item) === duplicateKeyForSituation(candidate) ||
      (item.client !== "New client" &&
        item.client === candidate.client &&
        item.date === candidate.date &&
        item.date !== "Date missing")
  );
}
