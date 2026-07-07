import type { CaptureContext, CapturePayload, CaptureTab, MoneyRecord, WorkItem } from "./types";

const knownClients = [
  { name: "Shooting Istanbul", aliases: ["shooting istanbul"] },
  { name: "Istanbul Studio", aliases: ["istanbul studio"] },
  { name: "Beauty Studio", aliases: ["beauty studio"] },
  { name: "Beymen", aliases: ["beymen", "беймен"] },
  { name: "Zara", aliases: ["zara", "зара"] },
  { name: "Mavi", aliases: ["mavi", "мави"] },
  { name: "Nike", aliases: ["nike", "найк"] },
  { name: "Adidas", aliases: ["adidas", "адидас"] }
];

const englishMonths: Record<string, string> = {
  jan: "January",
  january: "January",
  feb: "February",
  february: "February",
  mar: "March",
  march: "March",
  apr: "April",
  april: "April",
  may: "May",
  jun: "June",
  june: "June",
  jul: "July",
  july: "July",
  aug: "August",
  august: "August",
  sep: "September",
  sept: "September",
  september: "September",
  oct: "October",
  october: "October",
  nov: "November",
  november: "November",
  dec: "December",
  december: "December"
};

const russianMonths: Record<string, string> = {
  января: "January",
  февраля: "February",
  марта: "March",
  апреля: "April",
  мая: "May",
  июня: "June",
  июля: "July",
  августа: "August",
  сентября: "September",
  октября: "October",
  ноября: "November",
  декабря: "December"
};

const weekdays = [
  { label: "Monday", english: "monday", russian: ["понедельник"] },
  { label: "Tuesday", english: "tuesday", russian: ["вторник"] },
  { label: "Wednesday", english: "wednesday", russian: ["среда", "среду"] },
  { label: "Thursday", english: "thursday", russian: ["четверг"] },
  { label: "Friday", english: "friday", russian: ["пятница", "пятницу"] },
  { label: "Saturday", english: "saturday", russian: ["суббота", "субботу"] },
  { label: "Sunday", english: "sunday", russian: ["воскресенье"] }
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
    /\b(?:budget|rate|fee|owes|owed|unpaid|cash|around|about|ставка|гонорар|оплата)\s*(?:is|of|around|about|около)?\s*\$?\s*(\d{2,6})\b/gi,
    /\b(\d{2,6})\s*(?:per day|\/day|daily)\b/gi,
    /(?:^|[,;])\s*\$?\s*(\d{2,6})\b(?!\s*(?:\/|\.|:|january|jan|february|feb|march|mar|april|apr|may|june|jun|july|jul|august|aug|september|sep|sept|october|oct|november|nov|december|dec|января|февраля|марта|апреля|мая|июня|июля|августа|сентября|октября|ноября|декабря))/giu
  ];

  amountPatterns.forEach((pattern) => {
    Array.from(text.matchAll(pattern)).forEach((match) => values.add(Number(match[1])));
  });

  return Array.from(values).filter((amount) => Number.isFinite(amount));
}

export function extractKnownClient(text: string) {
  const lower = normalizeText(text);
  const found = knownClients.find((client) => client.aliases.some((alias) => lower.includes(alias)));
  if (found) {
    return found.name;
  }

  const brandMatch = text.match(/\b(?:brand|client|for|from|with|бренд|клиент|для|от)\s+([\p{Lu}][\p{L}0-9& ]{2,24})/u);
  const firstCapitalizedWord = text.match(/^\s*([\p{Lu}][\p{L}0-9&-]{2,24})/u);
  return cleanClientName(brandMatch?.[1] || firstCapitalizedWord?.[1]) || "New client";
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
  const lower = normalizeText(text);
  const client = extractKnownClient(text);
  const dayCount = extractDayCount(text);
  const dayRate = extractDayRate(text);
  const amounts = extractAmounts(text);
  const gross = dayRate && dayCount ? dayRate * dayCount : amounts[0] || 0;
  const date = extractDate(text);
  const missingFields = missingFieldsFromText(text, gross, date);
  const type = extractWorkType(lower);
  const status = lower.includes("confirmed") || lower.includes("подтверждено") || lower.includes("подтвердили")
    ? "Confirmed"
    : lower.includes("option") || lower.includes("опшен")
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
    date,
    time: extractTime(text),
    rate: dayRate ? `$${dayRate}/day` : gross ? `$${gross}` : "TBC",
    gross,
    net: gross ? Math.round(gross * 0.8) : 0,
    currency: "USD",
    location: extractLocation(text),
    usage: hasAny(lower, ["usage", "rights", "права", "использование"]) ? "Needs confirmation" : "Unknown",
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
    ?.replace(/\b(asks?|wants?|confirmed|booking|shoot|casting|next|tomorrow|today|просит|хочет|подтверждено|подтвердили|съемка|съёмка|кастинг|завтра|сегодня)\b.*$/iu, "")
    .trim();
}

function normalizeText(value: string) {
  return value.toLowerCase().replace(/ё/g, "е");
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
  const match = text.match(/\$?\s*(\d{2,6})\s*(?:per day|\/day|daily|в день)\b/i);
  return match ? Number(match[1]) : 0;
}

function extractDate(text: string) {
  const lower = normalizeText(text);
  if (hasAny(lower, ["day after tomorrow", "послезавтра"])) {
    return "Day after tomorrow";
  }
  if (hasAny(lower, ["tomorrow", "завтра"])) {
    return "Tomorrow";
  }
  if (hasAny(lower, ["today", "сегодня"])) {
    return "Today";
  }
  if (lower.includes("next week")) {
    return "Next week";
  }

  const nextWeekday = weekdays.find(
    (weekday) =>
      lower.includes(`next ${weekday.english}`) ||
      weekday.russian.some(
        (russianDay) => lower.includes(`следующий ${russianDay}`) || lower.includes(`следующую ${russianDay}`)
      )
  );
  if (nextWeekday) {
    return `Next ${nextWeekday.label}`;
  }

  const weekday = weekdays.find(
    (day) =>
      new RegExp(`\\b${day.english}\\b`, "i").test(lower) ||
      day.russian.some((russianDay) => new RegExp(`(?:^|\\s)(?:в\\s+|во\\s+)?${russianDay}\\b`, "iu").test(lower))
  );
  if (weekday) {
    return weekday.label;
  }

  const englishMonthFirst = lower.match(
    /\b(january|jan|february|feb|march|mar|april|apr|may|june|jun|july|jul|august|aug|september|sept|sep|october|oct|november|nov|december|dec)\.?\s+(\d{1,2})(?:-(\d{1,2}))?\b/i
  );
  if (englishMonthFirst) {
    return formatMonthDate(englishMonthFirst[2], englishMonthFirst[1], englishMonthFirst[3]);
  }

  const englishDayFirst = lower.match(
    /\b(\d{1,2})(?:-(\d{1,2}))?\s+(january|jan|february|feb|march|mar|april|apr|may|june|jun|july|jul|august|aug|september|sept|sep|october|oct|november|nov|december|dec)\b/i
  );
  if (englishDayFirst) {
    return formatMonthDate(englishDayFirst[1], englishDayFirst[3], englishDayFirst[2]);
  }

  const russianDayFirst = lower.match(
    /\b(\d{1,2})(?:-(\d{1,2}))?\s+(января|февраля|марта|апреля|мая|июня|июля|августа|сентября|октября|ноября|декабря)\b/iu
  );
  if (russianDayFirst) {
    return formatMonthDate(russianDayFirst[1], russianDayFirst[3], russianDayFirst[2]);
  }

  const numericDate = lower.match(/\b(\d{1,2})[/.](\d{1,2})\b/);
  if (numericDate) {
    return formatMonthDate(numericDate[1], monthNameFromNumber(numericDate[2]));
  }

  return "Date missing";
}

function extractTime(text: string) {
  const colonTime = text.match(/\b\d{1,2}:\d{2}\b/);
  if (colonTime) {
    return colonTime[0];
  }

  const lower = normalizeText(text);
  const dotTime = text.match(/\b\d{1,2}\.\d{2}\b/);
  if (dotTime && hasAny(lower, ["time", "call", "at ", "в "])) {
    return dotTime[0].replace(".", ":");
  }
  return lower.includes("call time") ? "Call time missing" : "Time TBC";
}

function extractLocation(text: string) {
  const lower = normalizeText(text);
  if (lower.includes("remote")) {
    return "Remote";
  }
  const locationMatch = text.match(/\b(?:at|location|studio|address|локация|адрес)\s+([\p{Lu}][\p{L}0-9 .-]{2,30})/u);
  return locationMatch?.[1]?.trim() || "Location TBC";
}

function extractWorkType(lower: string) {
  if (lower.includes("reel") || lower.includes("post") || lower.includes("ugc") || lower.includes("story")) {
    return "Brand deal";
  }
  if (lower.includes("casting") || lower.includes("кастинг")) {
    return "Casting";
  }
  if (lower.includes("shoot") || lower.includes("съемка")) {
    return "Shoot";
  }
  if (lower.includes("fitting") || lower.includes("фитинг")) {
    return "Fitting";
  }
  if (lower.includes("option") || lower.includes("опшен")) {
    return "Option";
  }
  return "Booking";
}

function missingFieldsFromText(text: string, amount: number, date: string) {
  const lower = normalizeText(text);
  const fields = new Set<string>();

  if (date === "Date missing") {
    fields.add("Date");
  }
  if (
    !amount ||
    hasAny(lower, ["rate tbc", "ставка непонятна", "гонорар непонят", "fee tbc", "rate unclear"]) ||
    ((lower.includes("budget") || lower.includes("rate") || lower.includes("fee") || lower.includes("ставка") || lower.includes("гонорар")) &&
      hasAny(lower, ["not clear", "unclear", "tbc", "непонят", "не ясно"]))
  ) {
    fields.add("Rate");
  }
  if (hasAny(lower, ["usage", "rights", "права", "использование"])) {
    fields.add("Usage");
  }
  if (lower.includes("call time") || lower.includes("time missing")) {
    fields.add("Call time");
  }
  if (hasAny(lower, ["location", "address", "локация", "адрес"])) {
    fields.add("Location");
  }
  if (
    hasAny(lower, ["payment terms", "payment unclear", "оплата непонят", "terms unclear"]) ||
    ((lower.includes("payment") || lower.includes("оплата")) && hasAny(lower, ["not clear", "unclear", "непонят", "не ясно"]))
  ) {
    fields.add("Payment terms");
  }
  if (lower.includes("post date") || lower.includes("posting date")) {
    fields.add("Post date");
  }
  const hasGeneralUnclearLanguage = hasAny(lower, ["not clear", "unclear", "tbc", "unknown", "missing", "непонят", "не ясно"]);
  if (hasGeneralUnclearLanguage && !fields.size) {
    fields.add("Scope");
  }

  if (!fields.size) {
    fields.add("Confirm details");
  }

  return Array.from(fields);
}

function hasAny(value: string, terms: string[]) {
  return terms.some((term) => value.includes(term));
}

function formatMonthDate(day: string, month: string, rangeEnd?: string) {
  const monthLabel = englishMonths[month.replace(".", "")] || russianMonths[month] || month;
  const dayLabel = rangeEnd ? `${Number(day)}-${Number(rangeEnd)}` : String(Number(day));
  return `${dayLabel} ${monthLabel}`;
}

function monthNameFromNumber(month: string) {
  const monthIndex = Number(month) - 1;
  const labels = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ];
  return labels[monthIndex] || month;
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
