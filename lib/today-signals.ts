import type { TodaySignal, TodaySignalKind, TodaySignals, WorkItem } from "./types";

const SECTION_LIMIT = 2;
const TOTAL_LIMIT = 5;
const ONE_DAY_MS = 24 * 60 * 60 * 1000;
const SEVEN_DAYS_MS = 7 * ONE_DAY_MS;

type TodaySituation = WorkItem & {
  status?: string;
};

const signalOrder: TodaySignalKind[] = ["know", "decide", "do", "watch"];

function emptySignals(): TodaySignals {
  return {
    know: [],
    decide: [],
    do: [],
    watch: []
  };
}

function parseDate(value?: string) {
  if (!value) {
    return null;
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function isWithinLastDay(value?: string, now = new Date()) {
  const date = parseDate(value);
  if (!date) {
    return true;
  }

  const age = now.getTime() - date.getTime();
  return age >= 0 && age <= ONE_DAY_MS;
}

function isDueWithinSevenDays(value?: string, now = new Date()) {
  const date = parseDate(value);
  if (!date) {
    return false;
  }

  const diff = date.getTime() - now.getTime();
  return diff >= 0 && diff < SEVEN_DAYS_MS;
}

function pushSignal(signals: TodaySignals, signal: TodaySignal) {
  if (signals[signal.kind].length >= SECTION_LIMIT) {
    return;
  }

  signals[signal.kind].push(signal);
}

function totalSignals(signals: TodaySignals) {
  return signalOrder.reduce((total, kind) => total + signals[kind].length, 0);
}

export function getTodaySignals(situations: TodaySituation[], now = new Date()): TodaySignals {
  const signals = emptySignals();

  for (const situation of situations) {
    const confirmedAssertions = situation.assertions?.filter(
      (assertion) => assertion.confirmed && isWithinLastDay(assertion.confirmedAt, now)
    ) || [];

    for (const assertion of confirmedAssertions) {
      pushSignal(signals, {
        id: `${situation.id}-know-${assertion.id}`,
        kind: "know",
        title: assertion.label,
        detail: situation.title,
        situationId: situation.id,
        situationTitle: situation.title
      });
    }

    if (String(situation.status) === "needs_decision" || situation.todayStatus === "needs_decision") {
      pushSignal(signals, {
        id: `${situation.id}-decide`,
        kind: "decide",
        title: situation.missingFields[0]
          ? `Confirm ${situation.missingFields[0].toLowerCase()}?`
          : "Confirm this booking detail?",
        detail: situation.title,
        situationId: situation.id,
        situationTitle: situation.title
      });
    }

    if (situation.proposedAction) {
      const proposedAction = typeof situation.proposedAction === "string"
        ? { label: situation.proposedAction }
        : situation.proposedAction;

      pushSignal(signals, {
        id: `${situation.id}-do-${proposedAction.id || "action"}`,
        kind: "do",
        title: proposedAction.label,
        detail: proposedAction.message || situation.client,
        situationId: situation.id,
        situationTitle: situation.title
      });
    }

    const activeWatches = situation.watches?.filter(
      (watch) => watch.active !== false && watch.status !== "done" && isDueWithinSevenDays(watch.dueAt, now)
    ) || [];

    for (const watch of activeWatches) {
      pushSignal(signals, {
        id: `${situation.id}-watch-${watch.id}`,
        kind: "watch",
        title: watch.label,
        detail: watch.condition,
        dueAt: watch.dueAt,
        situationId: situation.id,
        situationTitle: situation.title
      });
    }
  }

  const limited = emptySignals();

  for (const kind of signalOrder) {
    for (const signal of signals[kind]) {
      if (totalSignals(limited) >= TOTAL_LIMIT) {
        return limited;
      }

      limited[kind].push(signal);
    }
  }

  return limited;
}
