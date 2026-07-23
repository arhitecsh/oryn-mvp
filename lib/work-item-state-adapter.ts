import type { Artifact, ModeKey, MoneyRecord, SituationEvent, SituationEventKind, TodayAssertion, TodayWatch, WorkItem, WorkStatus } from "./types";
import {
  LOCAL_OWNER_ID,
  STATE_SCHEMA_VERSION,
  type EpistemicStatus,
  type ProfessionType,
  type SituationStatus,
  type V1Artifact,
  type V1Assertion,
  type V1Event,
  type V1MoneyRecord,
  type V1Situation,
  type V1StateBundle,
  type V1Track
} from "./state-contracts";

export interface LegacyAdapterOptions {
  artifact?: Artifact;
  moneyRecords?: MoneyRecord[];
  mode?: ModeKey;
  now?: string;
  ownerId?: string;
  professionPackId?: string;
}

export function modeToProfessionType(mode?: ModeKey): ProfessionType {
  switch (mode) {
    case "model":
    case "photographer":
    case "creator":
    case "stylist":
    case "freelancer":
      return mode;
    case "agent":
      return "agent_manager";
    default:
      return "unknown";
  }
}

function toSituationStatus(status: WorkItem["status"]): SituationStatus {
  return status.toLowerCase() as SituationStatus;
}

function assertionEpistemicStatus(assertion: TodayAssertion): EpistemicStatus {
  if (assertion.confirmed) {
    return "user_confirmed";
  }
  return assertion.kind === "observed" ? "observed" : "inferred";
}

function fallbackAssertions(work: WorkItem, ownerId: string, now: string): V1Assertion[] {
  const source = work.artifactId
    ? [{ artifactId: work.artifactId, quote: work.sourceSnippet }]
    : [];
  const values: Array<[string, string | number, EpistemicStatus]> = [
    ["kind", work.type, "inferred"]
  ];

  if (work.client && work.client !== "New client") {
    values.push(["clientName", work.client, "observed"]);
  }
  if (work.date && work.date !== "Date missing") {
    values.push(["scheduleLabel", work.date, "observed"]);
  }
  if (work.gross > 0) {
    values.push(["gross", work.gross, "observed"]);
    values.push(["currency", work.currency, "observed"]);
  }

  return values.map(([field, value, epistemicStatus]) => ({
    schemaVersion: STATE_SCHEMA_VERSION,
    id: `${work.id}-assertion-${field}`,
    ownerId,
    situationId: work.id,
    field,
    value,
    epistemicStatus,
    lifecycleStatus: "active",
    confidence: work.confidence,
    sources: source,
    createdAt: now
  }));
}

function adaptAssertions(work: WorkItem, ownerId: string, now: string): V1Assertion[] {
  if (!work.assertions?.length) {
    return fallbackAssertions(work, ownerId, now);
  }

  return work.assertions.map((assertion) => ({
    schemaVersion: STATE_SCHEMA_VERSION,
    id: assertion.id,
    ownerId,
    situationId: work.id,
    field: "summary",
    value: assertion.label,
    epistemicStatus: assertionEpistemicStatus(assertion),
    lifecycleStatus: assertion.retracted ? "retracted" : "active",
    confidence: assertion.confidence || work.confidence,
    sources: work.artifactId
      ? [{ artifactId: work.artifactId, quote: assertion.source || work.sourceSnippet }]
      : [],
    createdAt: assertion.confirmedAt || now,
    confirmedAt: assertion.confirmedAt
  }));
}

function v1StatusToWorkStatus(status: SituationStatus): WorkStatus {
  const map: Record<string, WorkStatus> = {
    new: "New",
    waiting: "Waiting",
    option: "Option",
    confirmed: "Confirmed",
    done: "Done",
    paid: "Paid",
    archived: "Done"
  };
  return map[status] || "New";
}

export function adaptV1StateToWorkItem(bundle: V1StateBundle): WorkItem {
  const s = bundle.situation;
  const a = bundle.artifact;

  const grossVal = bundle.assertions.find((as) => as.field === "gross")?.value;
  const gross = typeof grossVal === "number" ? grossVal : 0;
  const currencyVal = bundle.assertions.find((as) => as.field === "currency")?.value;
  const currency = typeof currencyVal === "string" && currencyVal ? currencyVal : "USD";

  return {
    id: s.id,
    title: s.title,
    type: s.kind,
    segment: "",
    client: s.clientName,
    personId: s.primaryPersonId || "",
    status: v1StatusToWorkStatus(s.status),
    date: s.scheduleLabel,
    time: s.timeLabel,
    rate: "",
    gross,
    net: gross ? Math.round(gross * 0.8) : 0,
    currency,
    location: s.location,
    usage: s.usage,
    risks: [...s.riskLabels],
    missingFields: [...s.missingFields],
    nextActions: [...s.nextActions],
    paymentStatus: gross ? "Expected" : "Pending",
    followUpDate: "",
    confidence: "Medium",
    sourceChannel: a?.sourceChannel || "Paste",
    sourceSnippet: a?.rawContent || "",
    notes: "",
    artifactId: a?.id,
    assertions: bundle.assertions.map((as): TodayAssertion => ({
      id: as.id,
      label: `${as.field}: ${as.value ?? ""}`,
      kind: as.epistemicStatus === "observed" ? "observed" : "inference",
      source: as.sources?.[0]?.quote || "",
      confidence: as.confidence,
      confirmed: as.epistemicStatus === "user_confirmed",
      confirmedAt: as.confirmedAt,
      retracted: as.lifecycleStatus === "retracted"
    })),
    watches: bundle.tracks.map((t): TodayWatch => ({
      id: t.id,
      label: t.label,
      condition: t.condition,
      dueAt: t.dueAt,
      active: t.status !== "resolved",
      status: t.status === "resolved" ? "done" : "active"
    })),
    history: bundle.events.map((e): SituationEvent => ({
      id: e.id,
      kind: e.kind as SituationEventKind,
      label: e.label,
      at: e.occurredAt
    }))
  };
}

function adaptArtifact(artifact: Artifact | undefined, ownerId: string): V1Artifact | undefined {
  if (!artifact) {
    return undefined;
  }
  return {
    schemaVersion: STATE_SCHEMA_VERSION,
    id: artifact.id,
    ownerId,
    kind: artifact.sourceChannel === "Screenshot" ? "screenshot" : artifact.sourceChannel === "Speak" ? "voice" : "text",
    rawContent: artifact.rawContent,
    sourceChannel: artifact.sourceChannel,
    context: artifact.context,
    createdAt: artifact.ingestedAt
  };
}

function adaptMoneyRecord(record: MoneyRecord, situationId: string, ownerId: string, now: string): V1MoneyRecord {
  const status = record.status.toLowerCase() as V1MoneyRecord["status"];
  return {
    schemaVersion: STATE_SCHEMA_VERSION,
    id: record.id,
    ownerId,
    situationId,
    label: record.label,
    amount: record.amount,
    currency: record.currency || "USD",
    kind: record.kind || (status === "paid" ? "received" : status === "overdue" ? "overdue" : "expected"),
    status,
    detail: record.detail,
    createdAt: now,
    updatedAt: now
  };
}

function adaptTracks(work: WorkItem, ownerId: string, now: string): V1Track[] {
  return (work.watches || []).map((watch) => ({
    schemaVersion: STATE_SCHEMA_VERSION,
    id: watch.id,
    ownerId,
    situationId: work.id,
    label: watch.label,
    condition: watch.condition || watch.label,
    dueAt: watch.dueAt,
    status: watch.status === "done" || watch.active === false ? "resolved" : "active",
    createdAt: now,
    updatedAt: now,
    resolvedAt: watch.status === "done" || watch.active === false ? now : undefined
  }));
}

function adaptEvents(work: WorkItem, ownerId: string): V1Event[] {
  return (work.history || []).map((event) => ({
    schemaVersion: STATE_SCHEMA_VERSION,
    id: event.id,
    ownerId,
    situationId: work.id,
    kind: event.kind === "watch_added" ? "track_added" : event.kind,
    label: event.label,
    occurredAt: event.at
  }));
}

export function adaptWorkItemToV1State(work: WorkItem, options: LegacyAdapterOptions = {}): V1StateBundle {
  const now = options.now || new Date().toISOString();
  const ownerId = options.ownerId || LOCAL_OWNER_ID;
  const artifact = adaptArtifact(options.artifact, ownerId);
  const sourceArtifactIds = Array.from(new Set([work.artifactId, artifact?.id].filter(Boolean))) as string[];

  const situation: V1Situation = {
    schemaVersion: STATE_SCHEMA_VERSION,
    id: work.id,
    ownerId,
    professionType: modeToProfessionType(options.mode),
    professionPackId: options.professionPackId,
    title: work.title,
    kind: work.type,
    status: toSituationStatus(work.status),
    clientName: work.client,
    primaryPersonId: work.personId || undefined,
    scheduleLabel: work.date,
    timeLabel: work.time,
    location: work.location,
    usage: work.usage,
    riskLabels: [...work.risks],
    missingFields: [...work.missingFields],
    nextActions: [...work.nextActions],
    sourceArtifactIds,
    createdAt: now,
    updatedAt: now
  };

  const linkedMoney = (options.moneyRecords || []).filter(
    (record) => record.situationId === work.id || record.workItemId === work.id || record.id === `money-${work.id}`
  );

  return {
    artifact,
    situation,
    assertions: adaptAssertions(work, ownerId, now),
    moneyRecords: linkedMoney.map((record) => adaptMoneyRecord(record, work.id, ownerId, now)),
    tracks: adaptTracks(work, ownerId, now),
    events: adaptEvents(work, ownerId)
  };
}
