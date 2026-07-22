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

type MoneyDetails = {
  amount: number;
  currency: string;
  rateUnit?: "hour" | "day" | "flat";
};

type TimeRange = {
  endTime?: string;
  label?: string;
  startTime?: string;
};

const moneyNumberPattern = String.raw`(?:\d{1,3}(?:[\s.,]\d{3})+|\d+)`;
const moneyMultiplierPattern = String.raw`(?:тысяча|тысячи|тысяч|тыс\.?|к|k)`;
const currencyPattern = String.raw`(?:€|eur|евро|\$|usd|dollars?|доллар(?:а|ов)?|дол\.?|₽|rub|руб(?:ль|ля|лей)?|руб\.?|tl|try)`;
const genericClientTerms = [
  "привет",
  "здравствуйте",
  "добрый",
  "добрый день",
  "меня",
  "съемка",
  "съёмка",
  "фотосъемка",
  "фотосъёмка",
  "фитинг",
  "примерка",
  "кастинг",
  "коллбек",
  "работа",
  "оплата",
  "ставка",
  "платят",
  "завтра",
  "сегодня",
  "option",
  "booking",
  "shoot",
  "fitting",
  "casting",
  "job"
];

const knownLocations = [
  { label: "Istanbul", aliases: ["istanbul", "стамбул", "стамбуле"] },
  { label: "Milan", aliases: ["milan", "milano", "милан", "милане"] },
  { label: "Paris", aliases: ["paris", "париж", "париже"] },
  { label: "London", aliases: ["london", "лондон", "лондоне"] }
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
  extractMoneyMatches(text).forEach((match) => values.add(match.amount));
  return Array.from(values).filter((amount) => Number.isFinite(amount));
}

export function extractMoneyDetails(text: string): MoneyDetails {
  return extractMoneyMatches(text)[0] || { amount: 0, currency: "USD", rateUnit: extractRateUnit(text) };
}

export function extractKnownClient(text: string) {
  const lower = normalizeText(text);
  const found = knownClients.find((client) => client.aliases.some((alias) => lower.includes(alias)));
  if (found) {
    return found.name;
  }

  const clientPatterns = [
    /(?:для\s+(?:бренда\s+)?|бренд\s+|клиент\s+|client\s+|for\s+|from\s+|with\s+)([\p{L}][\p{L}\p{N}&' -]{1,42})/iu,
    /shoot\s+for\s+([\p{L}][\p{L}\p{N}&' -]{1,42})/iu
  ];
  for (const pattern of clientPatterns) {
    const cleaned = cleanClientName(text.match(pattern)?.[1]);
    if (isUsableClientName(cleaned)) {
      return cleaned as string;
    }
  }

  const firstCapitalizedBrand = text.match(
    /^\s*([A-Z][A-Za-z0-9&' -]{2,42})(?=\s+(?:shoot|fitting|casting|callback|option|booking|job|asks?|wants?|confirmed)\b|[,;]|$)/
  );
  const cleaned = cleanClientName(firstCapitalizedBrand?.[1]);
  return isUsableClientName(cleaned) ? cleaned as string : "New client";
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
  const moneyDetails = extractMoneyDetails(text);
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
          currency: moneyDetails.currency,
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
  const moneyDetails = extractMoneyDetails(text);
  const gross = moneyDetails.rateUnit === "day" && dayCount ? moneyDetails.amount * dayCount : moneyDetails.amount;
  const date = extractDate(text);
  const missingFields = missingFieldsFromText(text, gross, date);
  const type = extractWorkType(lower);
  const timeRange = extractTimeRange(text);
  const status = lower.includes("confirmed") || lower.includes("подтверждено") || lower.includes("подтвердили")
    ? "Confirmed"
    : isOptionHold(lower)
      ? "Option"
    : lower.includes("waiting")
        ? "Waiting"
        : "New";

  return {
    id: `capture-${slugify(client)}-${Date.now()}`,
    title: client === "New client" ? "Captured Job Card" : `${client} ${type}`,
    type,
    segment: context === "work" ? "Creative / Commercial" : "Creative & Talent Work",
    client,
    personId: personIdForClient(client),
    status,
    date,
    time: timeRange.label || extractTime(text),
    startTime: timeRange.startTime,
    endTime: timeRange.endTime,
    rate: formatRate(moneyDetails),
    rateUnit: moneyDetails.amount ? moneyDetails.rateUnit || "flat" : undefined,
    gross,
    net: gross ? Math.round(gross * 0.8) : 0,
    currency: moneyDetails.currency,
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
    notes: buildCaptureNotes(moneyDetails, timeRange)
  };
}

function cleanClientName(value?: string) {
  return value
    ?.replace(
      /\s+\d{1,2}(?:-\d{1,2})?\s+(?:january|jan|february|feb|march|mar|april|apr|may|june|jun|july|jul|august|aug|september|sept|sep|october|oct|november|nov|december|dec|января|февраля|марта|апреля|мая|июня|июля|августа|сентября|октября|ноября|декабря)(?=\s|,|\.|$).*$/iu,
      ""
    )
    ?.replace(
      /\s+\b(asks?|wants?|confirmed|booking|shoot|casting|fitting|callback|job|option|next|tomorrow|today|on|at|from|fee|rate|budget|payment|paid|pays?|оплата|ставка|платят|съемка|съёмка|фотосъемка|фотосъёмка|фитинг|примерка|кастинг|коллбек|работа|завтра|сегодня|послезавтра|с|до|на)\b.*$/iu,
      ""
    )
    .replace(/[,.!?;:]+$/g, "")
    .trim();
}

function normalizeText(value: string) {
  return value.toLowerCase().replace(/ё/g, "е");
}

function isUsableClientName(value?: string) {
  if (!value) {
    return false;
  }
  const lower = normalizeText(value).replace(/[,.!?;:]+$/g, "").trim();
  if (!lower || lower.length < 2) {
    return false;
  }
  if (genericClientTerms.includes(lower)) {
    return false;
  }
  return !genericClientTerms.some((term) => lower.startsWith(`${term} `));
}

function extractMoneyMatches(text: string): MoneyDetails[] {
  const matches: MoneyDetails[] = [];
  const seen = new Set<string>();
  const rateUnit = extractRateUnit(text);

  function add(rawAmount: string | undefined, rawCurrency?: string, rawMultiplier?: string) {
    if (!rawAmount) {
      return;
    }
    const amount = parseMoneyNumber(rawAmount) * multiplierFor(rawMultiplier);
    if (!amount || !Number.isFinite(amount)) {
      return;
    }
    const currency = mapCurrency(rawCurrency);
    const key = `${amount}-${currency}-${rateUnit || "flat"}`;
    if (seen.has(key)) {
      return;
    }
    seen.add(key);
    matches.push({ amount, currency, rateUnit: rateUnit || "flat" });
  }

  const currencyBefore = new RegExp(
    `(${currencyPattern})\\s*(${moneyNumberPattern})\\s*(${moneyMultiplierPattern})?`,
    "giu"
  );
  Array.from(text.matchAll(currencyBefore)).forEach((match) => add(match[2], match[1], match[3]));

  const currencyAfter = new RegExp(
    `(${moneyNumberPattern})\\s*(${moneyMultiplierPattern})?\\s*(${currencyPattern})`,
    "giu"
  );
  Array.from(text.matchAll(currencyAfter)).forEach((match) => add(match[1], match[3], match[2]));

  const keywordAmount = new RegExp(
    `\\b(?:budget|rate|fee|owes?|owed|unpaid|cash|around|about|payment|paid|pays?|ставка|гонорар|оплата|платят)\\s*(?:is|of|around|about|около)?\\s*(${currencyPattern})?\\s*(${moneyNumberPattern})\\s*(${moneyMultiplierPattern})?\\s*(${currencyPattern})?`,
    "giu"
  );
  Array.from(text.matchAll(keywordAmount)).forEach((match) => add(match[2], match[1] || match[4], match[3]));

  const dayOrHourRate = new RegExp(`(${moneyNumberPattern})\\s*(?:per day|\\/day|daily|per hour|\\/hour|hourly|в день|за час|в час|\\/час)\\b`, "giu");
  Array.from(text.matchAll(dayOrHourRate)).forEach((match) => add(match[1]));

  const bareAfterSeparator = new RegExp(
    `(?:^|[,;])\\s*(${moneyNumberPattern})(?!\\s*(?::|[/.]\\d|january|jan|february|feb|march|mar|april|apr|may|june|jun|july|jul|august|aug|september|sep|sept|october|oct|november|nov|december|dec|января|февраля|марта|апреля|мая|июня|июля|августа|сентября|октября|ноября|декабря))\\b`,
    "giu"
  );
  Array.from(text.matchAll(bareAfterSeparator)).forEach((match) => add(match[1]));

  return matches;
}

function parseMoneyNumber(value: string) {
  const compact = value.replace(/\u00a0/g, " ").trim();
  if (/^\d{1,3}([ .,\s])\d{3}(?:\1?\d{3})*$/.test(compact)) {
    return Number(compact.replace(/[ .,\s]/g, ""));
  }
  return Number(compact.replace(/\s/g, "").replace(",", "."));
}

function multiplierFor(value?: string) {
  if (!value) {
    return 1;
  }
  const lower = normalizeText(value).replace(".", "");
  return ["тысяча", "тысячи", "тысяч", "тыс", "к", "k"].includes(lower) ? 1000 : 1;
}

function mapCurrency(value?: string) {
  if (!value) {
    return "USD";
  }
  const lower = normalizeText(value).replace(".", "");
  if (lower === "€" || lower === "eur" || lower === "евро") {
    return "EUR";
  }
  if (lower === "$" || lower === "usd" || lower.startsWith("dollar") || lower.startsWith("дол")) {
    return "USD";
  }
  if (lower === "₽" || lower === "rub" || lower.startsWith("руб")) {
    return "RUB";
  }
  if (lower === "tl" || lower === "try") {
    return "TL";
  }
  return value.toUpperCase();
}

function extractRateUnit(text: string): MoneyDetails["rateUnit"] {
  const lower = normalizeText(text);
  if (hasAny(lower, ["за час", "в час", "/час", "per hour", "/hour", "hourly"])) {
    return "hour";
  }
  if (hasAny(lower, ["per day", "/day", "daily", "в день"])) {
    return "day";
  }
  return "flat";
}

function formatMoneyAmount(amount: number, currency: string) {
  if (!amount) {
    return "";
  }
  const formatted = amount.toLocaleString("en-US");
  if (currency === "EUR") {
    return `€${formatted}`;
  }
  if (currency === "RUB") {
    return `₽${formatted}`;
  }
  if (currency === "TL") {
    return `₺${formatted}`;
  }
  return `$${formatted}`;
}

function formatRate(details: MoneyDetails) {
  if (!details.amount) {
    return "TBC";
  }
  const amount = formatMoneyAmount(details.amount, details.currency);
  if (details.rateUnit === "hour") {
    return `${amount}/hour`;
  }
  if (details.rateUnit === "day") {
    return `${amount}/day`;
  }
  return amount;
}

export function extractTimeRange(text: string): TimeRange {
  const rangePatterns = [
    /(?:с|from)\s*(\d{1,2}[:.]\d{2})\s*(?:до|to|-|–|—)\s*(\d{1,2}[:.]\d{2})/iu,
    /\b(\d{1,2}[:.]\d{2})\s*(?:-|–|—)\s*(\d{1,2}[:.]\d{2})\b/u
  ];
  for (const pattern of rangePatterns) {
    const match = text.match(pattern);
    if (match) {
      const startTime = normalizeTime(match[1]);
      const endTime = normalizeTime(match[2]);
      return { startTime, endTime, label: `${startTime}-${endTime}` };
    }
  }
  return {};
}

function normalizeTime(value: string) {
  return value.replace(".", ":");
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
  const explicitDate = extractExplicitCalendarDate(lower);
  if (explicitDate) {
    return explicitDate;
  }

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

  return "Date missing";
}

function extractExplicitCalendarDate(lower: string) {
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
    /(?:^|\s)(\d{1,2})(?:-(\d{1,2}))?\s+(января|февраля|марта|апреля|мая|июня|июля|августа|сентября|октября|ноября|декабря)(?=\s|,|\.|$)/iu
  );
  if (russianDayFirst) {
    return formatMonthDate(russianDayFirst[1], russianDayFirst[3], russianDayFirst[2]);
  }

  const numericDate = lower.match(/\b(\d{1,2})[/.](\d{1,2})\b/);
  return numericDate ? formatMonthDate(numericDate[1], monthNameFromNumber(numericDate[2])) : null;
}

function extractTime(text: string) {
  const range = extractTimeRange(text);
  if (range.label) {
    return range.label;
  }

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
  const knownLocation = knownLocations.find((location) =>
    location.aliases.some((alias) => new RegExp(`(?:^|[^\\p{L}])${alias}(?:$|[^\\p{L}])`, "iu").test(lower))
  );
  if (knownLocation) {
    return knownLocation.label;
  }
  const locationMatch = text.match(/\b(?:at|location|studio|address|локация|адрес)\s+([\p{Lu}][\p{L}0-9 .-]{2,30})/u);
  return locationMatch?.[1]?.trim() || "Location TBC";
}

function extractWorkType(lower: string) {
  if (lower.includes("reel") || lower.includes("post") || lower.includes("ugc") || lower.includes("story")) {
    return "Brand deal";
  }
  if (hasAny(lower, ["casting", "кастинг"])) {
    return "Casting";
  }
  if (hasAny(lower, ["callback", "коллбек"])) {
    return "Callback";
  }
  if (hasAny(lower, ["shoot", "съемка", "фотосъемка"])) {
    return "Shoot";
  }
  if (hasAny(lower, ["fitting", "фитинг", "примерка"])) {
    return "Fitting";
  }
  if (isOptionHold(lower)) {
    return "Option";
  }
  if (hasAny(lower, ["booking", "job", "букинг", "работа"])) {
    return "Booking";
  }
  return "Booking";
}

function isOptionHold(lower: string) {
  return hasAny(lower, ["option", "опшен", "опшн", "вариант", "бронь"]);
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
  if (
    hasAny(lower, ["shoot", "casting", "fitting", "съемка", "фотосъемка", "кастинг", "фитинг", "примерка"]) &&
    extractTime(text) === "Time TBC"
  ) {
    fields.add("Time");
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
  const confirmTerms = `Confirm ${client === "New client" ? "client" : client} terms`;
  return firstFields ? [`Ask ${firstFields}`, confirmTerms] : [confirmTerms];
}

function personIdForClient(client: string) {
  return slugify(client === "New client" ? "new-client" : client);
}

function buildCaptureNotes(moneyDetails: MoneyDetails, timeRange: TimeRange) {
  const notes = ["Created from Capture."];
  if (moneyDetails.amount && moneyDetails.rateUnit === "hour") {
    notes.push("Hourly rate captured; total fee not calculated.");
  }
  if (timeRange.startTime && timeRange.endTime) {
    notes.push(`Time range: ${timeRange.startTime}-${timeRange.endTime}.`);
  }
  return notes.join(" ");
}

export function isMeaningfulCaptureText(text: string, context: CaptureContext = "work") {
  const value = text.trim();
  if (!value || value.length < 4 || value === "New work message captured.") {
    return false;
  }

  const lower = normalizeText(value);
  const money = extractMoneyDetails(value).amount > 0;
  if (context === "money") {
    return money;
  }

  const client = extractKnownClient(value) !== "New client";
  const date = extractDate(value) !== "Date missing";
  const time = extractTime(value) !== "Time TBC";
  const type = extractWorkType(lower) !== "Booking" || hasAny(lower, ["booking", "job", "букинг", "работа"]);
  const signals = [client, date, time, money, type].filter(Boolean).length;
  return type || signals >= 2;
}

function sourceFromTab(tab: CaptureTab) {
  if (tab === "Speak") {
    return "Voice capture";
  }
  if (tab === "Screenshot") {
    return "Screenshot";
  }
  if (tab === "Ask") {
    return "telltrack question";
  }
  return "Text capture";
}
