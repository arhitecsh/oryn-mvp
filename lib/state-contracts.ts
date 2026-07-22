import type { ConfidenceLevel } from "./types";

export const STATE_SCHEMA_VERSION = 1 as const;
export const LOCAL_OWNER_ID = "local-prototype-user";

export type ProfessionType =
  | "unknown"
  | "model"
  | "photographer"
  | "creator"
  | "stylist"
  | "agent_manager"
  | "freelancer";

export type ArtifactKind = "text" | "screenshot" | "voice" | "file";
export type EpistemicStatus = "observed" | "inferred" | "user_confirmed";
export type AssertionLifecycleStatus = "active" | "retracted" | "superseded";
export type SituationStatus = "new" | "waiting" | "option" | "confirmed" | "done" | "paid" | "archived";
export type TrackStatus = "draft" | "active" | "paused" | "resolved" | "cancelled";
export type CanonicalMoneyStatus = "expected" | "pending" | "overdue" | "paid" | "upcoming";

export interface SourceReference {
  artifactId: string;
  quote?: string;
  start?: number;
  end?: number;
}

export interface V1Artifact {
  schemaVersion: typeof STATE_SCHEMA_VERSION;
  id: string;
  ownerId: string;
  kind: ArtifactKind;
  rawContent: string;
  sourceChannel: string;
  context: "general" | "money" | "work";
  createdAt: string;
}

export interface V1Assertion {
  schemaVersion: typeof STATE_SCHEMA_VERSION;
  id: string;
  ownerId: string;
  situationId: string;
  field: string;
  value: string | number | boolean | null;
  epistemicStatus: EpistemicStatus;
  lifecycleStatus: AssertionLifecycleStatus;
  confidence: ConfidenceLevel;
  sources: SourceReference[];
  createdAt: string;
  confirmedAt?: string;
}

export interface V1Situation {
  schemaVersion: typeof STATE_SCHEMA_VERSION;
  id: string;
  ownerId: string;
  professionType: ProfessionType;
  professionPackId?: string;
  title: string;
  kind: string;
  status: SituationStatus;
  clientName: string;
  primaryPersonId?: string;
  scheduleLabel: string;
  timeLabel: string;
  location: string;
  usage: string;
  riskLabels: string[];
  missingFields: string[];
  nextActions: string[];
  sourceArtifactIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface V1Person {
  schemaVersion: typeof STATE_SCHEMA_VERSION;
  id: string;
  ownerId: string;
  name: string;
  role: string;
  organization: string;
  createdAt: string;
  updatedAt: string;
}

export interface V1MoneyRecord {
  schemaVersion: typeof STATE_SCHEMA_VERSION;
  id: string;
  ownerId: string;
  situationId: string;
  label: string;
  amount: number;
  currency: string;
  kind: "expected" | "invoiced" | "received" | "overdue" | "expense";
  status: CanonicalMoneyStatus;
  detail: string;
  createdAt: string;
  updatedAt: string;
}

export interface V1Track {
  schemaVersion: typeof STATE_SCHEMA_VERSION;
  id: string;
  ownerId: string;
  situationId: string;
  label: string;
  condition: string;
  dueAt: string;
  status: TrackStatus;
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
}

export interface V1Event {
  schemaVersion: typeof STATE_SCHEMA_VERSION;
  id: string;
  ownerId: string;
  situationId: string;
  kind:
    | "created"
    | "assertion_confirmed"
    | "assertion_retracted"
    | "track_added"
    | "action_approved"
    | "marked_paid";
  label: string;
  occurredAt: string;
}

export interface V1StateBundle {
  artifact?: V1Artifact;
  situation: V1Situation;
  assertions: V1Assertion[];
  moneyRecords: V1MoneyRecord[];
  tracks: V1Track[];
  events: V1Event[];
}
