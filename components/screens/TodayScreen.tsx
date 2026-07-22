"use client";

import { BadgeCheck, Check, CircleHelp, Clock, Send } from "lucide-react";
import type { ReactNode } from "react";
import type { TodaySignal, TodaySignals } from "@/lib/types";
import { Card, SecondaryButton, SectionHeader, StatusLabel, cn } from "../ui";

function formatTodayDate() {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric"
  }).format(new Date());
}

function formatDueDate(value?: string) {
  if (!value) {
    return "";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric"
  }).format(date);
}

function signalCount(signals: TodaySignals) {
  return signals.know.length + signals.decide.length + signals.do.length + signals.watch.length;
}

function SignalCard({
  children,
  className,
  onOpenWork,
  signal
}: {
  children?: ReactNode;
  className?: string;
  onOpenWork: (workId: string) => void;
  signal: TodaySignal;
}) {
  return (
    <Card className={cn("p-3 shadow-none", className)}>
      <button
        onClick={() => onOpenWork(signal.situationId)}
        className="flex w-full items-start justify-between gap-3 text-left active:scale-[0.99]"
      >
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold leading-5 text-ink truncate">{signal.title}</p>
          <p className="mt-1 text-xs leading-4 text-muted truncate">
            {signal.detail || signal.situationTitle}
          </p>
        </div>
        <StatusLabel tone="open" className="flex-shrink-0">{signal.situationTitle}</StatusLabel>
      </button>
      {children ? <div className="mt-3">{children}</div> : null}
    </Card>
  );
}

export function KnowSignal({
  onOpenWork,
  signal
}: {
  onOpenWork: (workId: string) => void;
  signal: TodaySignal;
}) {
  return (
    <SignalCard className="bg-aqua" onOpenWork={onOpenWork} signal={signal}>
      <div className="inline-flex items-center gap-2 text-xs font-medium text-muted">
        <BadgeCheck size={14} strokeWidth={1.75} />
        Confirmed from source
      </div>
    </SignalCard>
  );
}

export function DecideSignal({
  onOpenWork,
  signal
}: {
  onOpenWork: (workId: string) => void;
  signal: TodaySignal;
}) {
  return (
    <SignalCard className="bg-peach" onOpenWork={onOpenWork} signal={signal}>
      <div className="grid grid-cols-2 gap-2" onClick={(event) => event.stopPropagation()}>
        <SecondaryButton
          onClick={() => console.log("today.decide.confirm", signal)}
          className="min-h-9 px-2 text-xs"
          icon={<Check size={14} strokeWidth={1.75} />}
        >
          Confirm
        </SecondaryButton>
        <SecondaryButton
          onClick={() => console.log("today.decide.clarify", signal)}
          className="min-h-9 px-2 text-xs"
          icon={<CircleHelp size={14} strokeWidth={1.75} />}
        >
          Clarify
        </SecondaryButton>
      </div>
    </SignalCard>
  );
}

export function DoSignal({
  onOpenWork,
  signal
}: {
  onOpenWork: (workId: string) => void;
  signal: TodaySignal;
}) {
  return (
    <SignalCard className="bg-cream" onOpenWork={onOpenWork} signal={signal}>
      <div onClick={(event) => event.stopPropagation()}>
        <SecondaryButton
          onClick={() => console.log("today.do.send", signal)}
          className="min-h-9 px-3 text-xs"
          icon={<Send size={14} strokeWidth={1.75} />}
        >
          Send
        </SecondaryButton>
      </div>
    </SignalCard>
  );
}

export function WatchSignal({
  onOpenWork,
  signal
}: {
  onOpenWork: (workId: string) => void;
  signal: TodaySignal;
}) {
  return (
    <SignalCard className="bg-sky" onOpenWork={onOpenWork} signal={signal}>
      <div className="inline-flex items-center gap-2 text-xs font-medium text-muted">
        <Clock size={14} strokeWidth={1.75} />
        {formatDueDate(signal.dueAt)}
      </div>
    </SignalCard>
  );
}

function TodaySection({
  children,
  subtitle,
  title
}: {
  children: ReactNode;
  subtitle: string;
  title: string;
}) {
  return (
    <section>
      <SectionHeader title={title} subtitle={subtitle} />
      <div className="space-y-2">{children}</div>
    </section>
  );
}

export function TodayScreen({
  onOpenWork,
  onPasteMessage,
  todaySignals
}: {
  onOpenWork: (workId: string) => void;
  onPasteMessage: () => void;
  todaySignals: TodaySignals;
}) {
  const total = signalCount(todaySignals);

  return (
    <div className="space-y-6">
      <section>
        <p className="text-sm text-muted">{formatTodayDate()}</p>
        <h1 className="mt-2 font-serif text-4xl leading-tight">Today</h1>
        <p className="mt-3 max-w-[320px] text-base leading-7 text-muted">
          Know what changed, decide what needs you, do the next reply, and watch what is still pending.
        </p>
      </section>

      {total === 0 ? (
          <Card className="bg-aqua text-center shadow-none">
            <p className="text-lg font-semibold text-ink">Capture your first work message</p>
            <p className="mx-auto mt-2 max-w-[260px] text-sm leading-6 text-muted">
              Paste a work message and telltrack will turn it into a Situation and Today signals.
          </p>
          <SecondaryButton onClick={onPasteMessage} className="mx-auto mt-4 min-h-9 px-3 text-xs">
            Paste message
          </SecondaryButton>
        </Card>
      ) : (
        <>
          <TodaySection title="Know" subtitle="Confirmed changes from the last day">
            {todaySignals.know.map((signal) => (
              <KnowSignal key={signal.id} signal={signal} onOpenWork={onOpenWork} />
            ))}
            {!todaySignals.know.length ? <EmptySectionLine /> : null}
          </TodaySection>

          <TodaySection title="Decide" subtitle="Choices that block a booking">
            {todaySignals.decide.map((signal) => (
              <DecideSignal key={signal.id} signal={signal} onOpenWork={onOpenWork} />
            ))}
            {!todaySignals.decide.length ? <EmptySectionLine /> : null}
          </TodaySection>

          <TodaySection title="Do" subtitle="Prepared actions to send or check">
            {todaySignals.do.map((signal) => (
              <DoSignal key={signal.id} signal={signal} onOpenWork={onOpenWork} />
            ))}
            {!todaySignals.do.length ? <EmptySectionLine /> : null}
          </TodaySection>

          <TodaySection title="Watch" subtitle="Open loops due in the next 7 days">
            {todaySignals.watch.map((signal) => (
              <WatchSignal key={signal.id} signal={signal} onOpenWork={onOpenWork} />
            ))}
            {!todaySignals.watch.length ? <EmptySectionLine /> : null}
          </TodaySection>
        </>
      )}
    </div>
  );
}

function EmptySectionLine() {
  return (
    <div className="rounded-[22px] bg-mist px-3 py-3 text-sm text-muted">
      Nothing urgent here.
    </div>
  );
}
