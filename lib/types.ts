export type ModeKey =
  | "general"
  | "model"
  | "creator"
  | "photographer"
  | "stylist"
  | "agent"
  | "freelancer"
  | "team";

export type TabKey = "today" | "board" | "money" | "people" | "portfolio";

export type WorkStatus = "New" | "Waiting" | "Option" | "Confirmed" | "Done" | "Paid";

export type PaymentStatus = "Expected" | "Pending" | "Overdue" | "Paid";

export type ConfidenceLevel = "High" | "Medium" | "Low";

export type CaptureContext = "general" | "money" | "work";

export type CaptureTab = "Speak" | "Paste" | "Screenshot" | "Ask";

export interface UserProfile {
  id: string;
  name: string;
  role: string;
  location: string;
  monthlyTarget: number;
}

export interface ModeOption {
  id: ModeKey;
  title: string;
  labels: string[];
  sampleLine: string;
}

export interface WorkItem {
  id: string;
  title: string;
  type: string;
  segment: string;
  client: string;
  personId: string;
  status: WorkStatus;
  date: string;
  time: string;
  startTime?: string;
  endTime?: string;
  rate: string;
  rateUnit?: "hour" | "day" | "flat";
  gross: number;
  net: number;
  currency: string;
  location: string;
  usage: string;
  risks: string[];
  missingFields: string[];
  nextActions: string[];
  paymentStatus: PaymentStatus;
  followUpDate: string;
  confidence: ConfidenceLevel;
  sourceChannel: string;
  sourceSnippet: string;
  notes: string;
  artifactId?: string;
  assertions?: TodayAssertion[];
  proposedAction?: string | TodayProposedAction;
  todayStatus?: "needs_decision";
  watches?: TodayWatch[];
  outcome?: string;
  history?: SituationEvent[];
}

export type AssertionDisplayKind = "observed" | "inference" | "hypothesis";

export interface TodayAssertion {
  id: string;
  label: string;
  kind?: AssertionDisplayKind;
  source?: string;
  confidence?: ConfidenceLevel;
  confirmed?: boolean;
  confirmedAt?: string;
  retracted?: boolean;
}

export type SituationEventKind =
  | "created"
  | "assertion_confirmed"
  | "assertion_retracted"
  | "watch_added"
  | "action_approved"
  | "marked_paid";

export interface SituationEvent {
  id: string;
  kind: SituationEventKind;
  label: string;
  at: string;
}

export interface TodayProposedAction {
  id?: string;
  label: string;
  message?: string;
}

export interface TodayWatch {
  id: string;
  label: string;
  condition?: string;
  dueAt: string;
  active?: boolean;
  status?: "active" | "done";
}

export type TodaySignalKind = "know" | "decide" | "do" | "watch";

export interface TodaySignal {
  id: string;
  kind: TodaySignalKind;
  title: string;
  detail?: string;
  dueAt?: string;
  situationId: string;
  situationTitle: string;
}

export type TodaySignals = Record<TodaySignalKind, TodaySignal[]>;

export interface Person {
  id: string;
  name: string;
  role: string;
  company: string;
  category: "Agents" | "Clients" | "Brands" | "Collaborators";
  lastInteraction: string;
  openLoops: string;
  moneyConnected: string;
  status: string;
  notes: string;
  suggestedMessage: string;
  situationIds?: string[];
  lastSituationAt?: string;
  totalMoneyExpected?: number;
  totalMoneyReceived?: number;
}

export type MoneyKind = "expected" | "invoiced" | "received" | "overdue" | "expense";

export interface MoneyRecord {
  id: string;
  label: string;
  amount: number;
  currency?: string;
  status: "Expected" | "Overdue" | "Pending" | "Paid" | "Upcoming";
  detail: string;
  workItemId?: string;
  situationId?: string;
  kind?: MoneyKind;
}

export type MoneyBucketKey = "expected" | "invoiced" | "received" | "overdue";

export interface MoneyBucket {
  key: MoneyBucketKey;
  label: string;
  tone: "open" | "risk" | "paid";
  total: number;
  records: MoneyRecord[];
}

export interface MoneySnapshot {
  currentBalance: number;
  monthlyTarget: number;
  confirmed: number;
  expected: number;
  pending: number;
  paid: number;
  overdue: number;
}

export interface CapturePayload {
  text: string;
  tab: CaptureTab;
}

export interface CaptureResult {
  close?: boolean;
  message: string;
  tone?: "success" | "error";
}

export interface MvpMetrics {
  captures: number;
  cardsCreated: number;
  cardsCorrected: number;
  paymentsMarkedPaid: number;
  rawDeleted: number;
}

export interface FollowUp {
  id: string;
  label: string;
  target: string;
  due: string;
  status: "Open" | "Done";
}

export interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  type: string;
  selected: boolean;
  date: string;
}

export interface AgencyAssignment {
  id: string;
  title: string;
  meta: string;
  action: string;
  people: {
    name: string;
    status: "Sent" | "Seen" | "Confirmed" | "Waiting";
    lastUpdate: string;
  }[];
}

export type AssertionKind = "observed" | "inference" | "user_confirmed";

export type DraftFieldId = "client" | "type" | "date" | "time" | "money";

export interface DraftField {
  id: DraftFieldId;
  label: string;
  value: string;
  kind: AssertionKind;
  missing: boolean;
}

export interface Artifact {
  id: string;
  kind: "text";
  rawContent: string;
  sourceChannel: CaptureTab;
  context: CaptureContext;
  ingestedAt: string;
}

export interface DraftSituation {
  work: WorkItem;
  fields: DraftField[];
  confidence: ConfidenceLevel;
  missingFields: string[];
  rawText: string;
  sourceTab: CaptureTab;
  edited: boolean;
}
