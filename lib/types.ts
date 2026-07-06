export type ModeKey =
  | "model"
  | "creator"
  | "photographer"
  | "stylist"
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
  rate: string;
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
}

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
}

export interface MoneyRecord {
  id: string;
  label: string;
  amount: number;
  status: "Expected" | "Overdue" | "Pending" | "Paid" | "Upcoming";
  detail: string;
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
