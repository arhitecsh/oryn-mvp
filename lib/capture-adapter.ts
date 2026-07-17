import { buildWorkFromCapture, extractKnownClient, getCaptureText, slugify } from "./capture-parser";
import type {
  Artifact,
  CaptureContext,
  CapturePayload,
  DraftField,
  DraftFieldId,
  DraftSituation,
  WorkItem
} from "./types";

export function parseCaptureToDraftSituation(payload: CapturePayload, context: CaptureContext): DraftSituation {
  const work = buildWorkFromCapture(payload, context);
  const text = getCaptureText(payload);
  const knownClient = extractKnownClient(text);
  const isMissing = (field: string) => work.missingFields.includes(field);

  const fields: DraftField[] = [
    {
      id: "client",
      label: "Client",
      value: work.client === "New client" ? "" : work.client,
      kind: knownClient === "New client" ? "inference" : "observed",
      missing: work.client === "New client"
    },
    { id: "type", label: "Type", value: work.type, kind: "inference", missing: false },
    {
      id: "date",
      label: "Date",
      value: isMissing("Date") ? "" : work.date,
      kind: "observed",
      missing: isMissing("Date")
    },
    { id: "time", label: "Time", value: work.time, kind: "observed", missing: !work.time },
    {
      id: "money",
      label: "Rate",
      value: work.gross ? String(work.gross) : "",
      kind: "observed",
      missing: isMissing("Rate")
    }
  ];

  return {
    work,
    fields,
    confidence: work.confidence,
    missingFields: work.missingFields,
    rawText: text,
    sourceTab: payload.tab,
    edited: false
  };
}

function fieldValue(draft: DraftSituation, id: DraftFieldId): string {
  return draft.fields.find((field) => field.id === id)?.value.trim() || "";
}

export function applyDraftCorrections(draft: DraftSituation): WorkItem {
  const client = fieldValue(draft, "client") || draft.work.client;
  const type = fieldValue(draft, "type") || draft.work.type;
  const date = fieldValue(draft, "date") || draft.work.date;
  const time = fieldValue(draft, "time") || draft.work.time;
  const gross = Number(fieldValue(draft, "money").replace(/[^\d.]/g, "")) || 0;

  const missingFields = draft.work.missingFields.filter((field) => {
    if (field === "Date") {
      return !fieldValue(draft, "date");
    }
    if (field === "Rate") {
      return !gross;
    }
    return true;
  });

  return {
    ...draft.work,
    client,
    type,
    title: client === "New client" ? draft.work.title : `${client} ${type}`,
    date,
    time,
    gross,
    net: gross ? Math.round(gross * 0.8) : 0,
    missingFields,
    risks: missingFields.map((field) => `${field} missing`),
    nextActions: draft.work.nextActions,
    paymentStatus: gross ? "Expected" : "Pending",
    confidence: missingFields.length > 2 ? "Medium" : draft.work.confidence
  };
}

export function draftHasEdits(draft: DraftSituation): boolean {
  return draft.fields.some((field) => field.kind === "user_confirmed");
}

export function makeArtifactFromCapture(payload: CapturePayload, context: CaptureContext): Artifact {
  return {
    id: `artifact-${slugify(payload.tab)}-${Date.now()}`,
    kind: "text",
    rawContent: getCaptureText(payload),
    sourceChannel: payload.tab,
    context,
    ingestedAt: new Date().toISOString()
  };
}
