import type { CaptureContext, CapturePayload, CaptureTab, MoneyRecord, WorkItem } from "./types";

const knownClients = [
  "Shooting Istanbul",
  "Istanbul Studio",
  "Beauty Studio",
  "Beymen",
  "Zara",
  "Mavi",
  "Nike",
  "Adidas"
];

export function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "item";
}

export function getCaptureText(payload: CapturePayload) {
  if (payload.text.trim()) {
    return payload.text.trim();
  }

  if (payload.tab === "Speak") {
    return "Beymen confirmed three days, 420 per day, call time still missing, remind me to ask usage tomorrow.";
  }

  if (payload.tab === "Screenshot") {
    return "Screenshot from client: booking details visible, but usage and payment timing are not clear.";
  }

  return "New work message captured. Scope, usage and payment timing need confirmation.";
}

export function extractAmounts(text: string) {
  const values = new Set<number>();
  const amountPatterns = [
    /\$\s*(\d{2,6})/gi,
    /\b(\d{2,6})\s*(?:usd|dollars?|eur|tl)\b/gi,
    /\b(?:budget|rate|fee|owes|owed|unpaid|cash|around|about)\s*(?:is|of|around|about)?\s*\$?\s*(\d{2,6})\b/gi,
    /\b(\d{2,6})\s*(?:per day|\/day|daily)\b/gi
  ];

  amountPatterns.forEach((pattern) => {
    Array.from(text.matchAll(pattern)).forEach((match) => values.add(Number(match[1])));
  });

  return Array.from(values).filter((amount) => Number.isFinite(amount));
}

export function extractKnownClient(text: string) {
  const lower = text.toLowerCase();
  const found = knownClients.find((client) => lower.includes(client.toLowerCase()));
  if (found) {
    return found;
  }

  const brandMatch = text.match(/\b(?:brand|client|for|from|with)\s+([A-Z][A-Za-z0-9& ]{2,24})/);
  return cleanClientName(brandMatch?.[1]) || "New client";
}

export function buildMoneyRecordFromCapture(payload: CapturePayload): {
  balanceAmount: number;
  client: string;
  record?: MoneyRecord;
  status: MoneyRecord["status"];
} {
  const text = getCaptureText(payload);
  const lower = text.toLowerCase();
  const amounts = extractAmounts(text);
  const client = extractKnownClient(text);
  const balanceAmount = lower.includes("cash") || lower.includes("paid me") || lower.includes("received")
    ? amounts[0] || 0
    : 0;
  const owedAmount = lower.includes("owe") || lower.includes("overdue") || lower.includes("unpaid")
    ? amounts[1] || amounts[0] || 0
    : amounts[0] || 0;
  const status: MoneyRecord["status"] =
    lower.includes("owe") || lower.includes("overdue") || lower.includes("unpaid")
      ? "Overdue"
      : lower.includes("paid") || lower.includes("cash") || lower.includes("received")
        ? "Paid"
        : "Pending";

  return {
    balanceAmount,
    client,
    status,
    record: owedAmount
      ? {
          id: `money-${slugify(client)}-${Date.now()}`,
          label: client === "New client" ? "Captured payment" : client,
          amount: owedAmount,
          status,
          detail: status === "Overdue" ? "Captured as overdue" : "Captured from money update"
        }
      : undefined
  };
}

export function buildWorkFromCapture(payload: CapturePayload, context: CaptureContext): WorkItem {
  const text = getCaptureText(payload);
  const lower = text.toLowerCase();
  const client = extractKnownClient(text);
  const dayCount = extractDayCount(text);
  const dayRate = extractDayRate(text);
  const amounts = extractAmounts(text);
  const gross = dayRate && dayCount ? dayRate * dayCount : amounts[0] || 0;
  const missingFields = missingFieldsFromText(text, gross);
  const type = extractWorkType(lower);
  const status = lower.includes("confirmed")
    ? "Confirmed"
    : lower.includes("option")
      ? "Option"
      : lower.includes("waiting")
        ? "Waiting"
        : "New";

  return {
    id: `capture-${slugify(client)}-${Date.now()}`,
    title: client === "New client" ? "Captured Job Card" : `${client} ${type}`,
    type,
    segment: context === "work" ? "Creative / Commercial" : "Model / Booking",
    client,
    personId: personIdForClient(client),
    status,
    date: extractDate(text),
    time: extractTime(text),
    rate: dayRate ? `$${dayRate}/day` : gross ? `$${gross}` : "TBC",
    gross,
    net: gross ? Math.round(gross * 0.8) : 0,
    currency: "USD",
    location: extractLocation(text),
    usage: lower.includes("usage") || lower.includes("rights") ? "Needs confirmation" : "Unknown",
    risks: missingFields.map((field) => `${field} missing`),
    missingFields,
    nextActions: buildNextActions(missingFields, client),
    paymentStatus: gross ? "Expected" : "Pending",
    followUpDate: lower.includes("today") ? "Today" : "Tomorrow",
    confidence: missingFields.length > 2 ? "Medium" : "High",
    sourceChannel: sourceFromTab(payload.tab),
    sourceSnippet: text,
    notes: "Created from Capture."
  };
}

function cleanClientName(value?: string) {
  return value
    ?.replace(/\b(asks?|wants?|confirmed|booking|shoot|casting|next|tomorrow|today)\b.*$/i, "")
    .trim();
}

function extractDayCount(text: string) {
  const lower = text.toLowerCase();
  const wordMap: Record<string, number> = { one: 1, two: 2, three: 3, four: 4, five: 5 };
  const wordMatch = lower.match(/\b(one|two|three|four|five)\s+days?\b/);
  if (wordMatch) {
    return wordMap[wordMatch[1]] || 1;
  }
  const numberMatch = lower.match(/\b(\d)\s+days?\b/);
  return numberMatch ? Number(numberMatch[1]) : 1;
}

function extractDayRate(text: string) {
  const match = text.match(/\$?\s*(\d{2,6})\s*(?:per day|\/day|daily)\b/i);
  return match ? Number(match[1]) : 0;
}

function extractDate(text: string) {
  const lower = text.toLowerCase();
  if (lower.includes("tomorrow")) {
    return "Tomorrow";
  }
  if (lower.includes("next week")) {
    return "Next week";
  }
  if (lower.includes("friday")) {
    return "Friday";
  }
  if (lower.includes("today")) {
    return "Today";
  }
  const dateMatch = text.match(/\b(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+\d{1,2}(?:-\d{1,2})?/i);
  return dateMatch?.[0] || "Date TBC";
}

function extractTime(text: string) {
  const timeMatch = text.match(/\b\d{1,2}[:.]\d{2}\b/);
  if (timeMatch) {
    return timeMatch[0].replace(".", ":");
  }
  return text.toLowerCase().includes("call time") ? "Call time missing" : "Time TBC";
}

function extractLocation(text: string) {
  const lower = text.toLowerCase();
  if (lower.includes("remote")) {
    return "Remote";
  }
  const locationMatch = text.match(/\b(?:at|location|studio|address)\s+([A-Z][A-Za-z0-9 .-]{2,30})/);
  return locationMatch?.[1]?.trim() || "Location TBC";
}

function extractWorkType(lower: string) {
  if (lower.includes("reel") || lower.includes("post") || lower.includes("ugc") || lower.includes("story")) {
    return "Brand deal";
  }
  if (lower.includes("casting")) {
    return "Casting";
  }
  if (lower.includes("shoot")) {
    return "Shoot";
  }
  if (lower.includes("fitting")) {
    return "Fitting";
  }
  return "Booking";
}

function missingFieldsFromText(text: string, amount: number) {
  const lower = text.toLowerCase();
  const fields = new Set<string>();

  if (!amount || lower.includes("rate tbc") || (lower.includes("budget") && lower.includes("not clear"))) {
    fields.add("Rate");
  }
  if (lower.includes("usage") || lower.includes("rights")) {
    fields.add("Usage");
  }
  if (lower.includes("call time") || lower.includes("time missing")) {
    fields.add("Call time");
  }
  if (lower.includes("location") || lower.includes("address")) {
    fields.add("Location");
  }
  if (lower.includes("payment") || lower.includes("terms")) {
    fields.add("Payment terms");
  }
  if (lower.includes("post date") || lower.includes("posting date")) {
    fields.add("Post date");
  }
  if (lower.includes("not clear") || lower.includes("tbc") || lower.includes("unknown") || lower.includes("missing")) {
    fields.add("Scope");
  }

  if (!fields.size) {
    fields.add("Confirm details");
  }

  return Array.from(fields);
}

function buildNextActions(missingFields: string[], client: string) {
  const firstFields = missingFields.slice(0, 2).map((field) => field.toLowerCase()).join(" and ");
  return [`Ask ${firstFields || "details"}`, `Confirm ${client === "New client" ? "client" : client} terms`];
}

function personIdForClient(client: string) {
  if (client === "Beymen") {
    return "dilek";
  }
  if (client === "Beauty Studio") {
    return "selin";
  }
  if (client === "Shooting Istanbul" || client === "Istanbul Studio") {
    return "istanbul-studio";
  }
  if (client === "Mavi") {
    return "mavi-team";
  }
  return "zara-production";
}

function sourceFromTab(tab: CaptureTab) {
  if (tab === "Speak") {
    return "Voice capture";
  }
  if (tab === "Screenshot") {
    return "Screenshot";
  }
  if (tab === "Ask") {
    return "Oryn question";
  }
  return "Pasted message";
}
