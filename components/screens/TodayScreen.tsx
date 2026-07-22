"use client";

import {
  BadgeCheck,
  CalendarCheck,
  Check,
  ChevronRight,
  FileClock,
  Send
} from "lucide-react";
import type { ReactNode } from "react";
import type { TodaySignal, TodaySignals, WorkItem, WorkStatus } from "@/lib/types";
import { Card, SecondaryButton, cn, formatCurrency } from "../ui";

const workflowSteps = ["Captured", "Replied", "Contract", "Paid"];

function signalCount(signals: TodaySignals) {
  return signals.know.length + signals.decide.length + signals.do.length + signals.watch.length;
}

function workflowIndex(status?: WorkStatus) {
  if (status === "Paid" || status === "Done") {
    return 3;
  }
  if (status === "Confirmed") {
    return 2;
  }
  if (status === "Waiting" || status === "Option") {
    return 1;
  }
  return 0;
}

function deadlineLabel(work?: WorkItem, signal?: TodaySignal) {
  if (signal?.dueAt) {
    const due = new Date(signal.dueAt);
    if (!Number.isNaN(due.getTime())) {
      return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(due);
    }
  }
  return work?.followUpDate || work?.date || "Today";
}

function SignalRow({
  accent,
  icon,
  label,
  onOpenWork,
  signal
}: {
  accent: string;
  icon: ReactNode;
  label: string;
  onOpenWork: (workId: string) => void;
  signal: TodaySignal;
}) {
  return (
    <button
      onClick={() => onOpenWork(signal.situationId)}
      className="flex min-h-[58px] w-full items-center gap-3 border-b border-white/70 px-4 text-left last:border-b-0 active:bg-white/22"
    >
      <span className={cn("glass-inset signal-icon-tile flex h-8 w-8 shrink-0 items-center justify-center rounded-[12px]", accent)}>
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className={cn("block text-[9px] font-semibold uppercase leading-none", accent)}>{label}</span>
        <span className="mt-1.5 block truncate text-[15px] font-normal leading-5 text-ink">{signal.title}</span>
      </span>
      <ChevronRight className="shrink-0 text-ink/75" size={17} strokeWidth={1.55} />
    </button>
  );
}

export function KnowSignal({ onOpenWork, signal }: { onOpenWork: (workId: string) => void; signal: TodaySignal }) {
  return (
    <SignalRow
      accent="text-[#248a70]"
      icon={<BadgeCheck size={17} strokeWidth={1.55} />}
      label="Know"
      onOpenWork={onOpenWork}
      signal={signal}
    />
  );
}

export function DecideSignal({ onOpenWork, signal }: { onOpenWork: (workId: string) => void; signal: TodaySignal }) {
  return (
    <SignalRow
      accent="text-[#7055e0]"
      icon={<CalendarCheck size={17} strokeWidth={1.55} />}
      label="Decide"
      onOpenWork={onOpenWork}
      signal={signal}
    />
  );
}

export function DoSignal({ onOpenWork, signal }: { onOpenWork: (workId: string) => void; signal: TodaySignal }) {
  return (
    <SignalRow
      accent="text-[#2b9175]"
      icon={<Send size={17} strokeWidth={1.55} />}
      label="Do"
      onOpenWork={onOpenWork}
      signal={signal}
    />
  );
}

export function WatchSignal({ onOpenWork, signal }: { onOpenWork: (workId: string) => void; signal: TodaySignal }) {
  return (
    <SignalRow
      accent="text-[#d77743]"
      icon={<FileClock size={17} strokeWidth={1.55} />}
      label="Watch"
      onOpenWork={onOpenWork}
      signal={signal}
    />
  );
}

function SituationCard({
  focusSignal,
  focusWork,
  onOpenWork,
  watchSignal
}: {
  focusSignal: TodaySignal;
  focusWork?: WorkItem;
  onOpenWork: (workId: string) => void;
  watchSignal?: TodaySignal;
}) {
  const activeStep = workflowIndex(focusWork?.status);
  const value = focusWork?.gross
    ? formatCurrency(focusWork.gross, focusWork.currency)
    : focusWork?.rate || "Not set";

  return (
    <button
      onClick={() => onOpenWork(focusSignal.situationId)}
      className="glass-panel-strong situation-glass w-full rounded-[31px] px-5 pb-5 pt-6 text-left transition active:scale-[0.995] shadow-[0_28px_60px_rgba(42,38,40,0.18),0_0_30px_rgba(92,174,114,0.06),0_0_0_1px_rgba(255,255,255,0.3)]"
    >
      <p className="text-[9px] font-semibold uppercase text-muted">Situation</p>
      <span className="mt-1 block h-px w-6 rounded-full bg-[#5cae72]" aria-hidden />
      <h2 className="mt-4 truncate text-[27px] font-normal leading-none text-ink">
        {focusWork?.title || focusSignal.situationTitle}
      </h2>
      <p className="mt-2 truncate text-[15px] font-normal text-muted">
        {focusWork?.nextActions[0] || focusSignal.detail || focusSignal.title}
      </p>

      <div className="relative mt-10 grid grid-cols-4">
        <span className="absolute left-[12.5%] right-[12.5%] top-[12px] h-px bg-white/90" aria-hidden />
        {workflowSteps.map((step, index) => {
          const complete = index < activeStep;
          const active = index === activeStep;
          return (
            <span key={step} className="relative flex flex-col items-center">
              <span
                className={cn(
                  "relative z-10 flex h-6 w-6 items-center justify-center rounded-full border text-ink",
                  complete && "border-white bg-white/84 shadow-[0_4px_12px_rgba(45,45,47,0.08)]",
                  active && "border-[#9fd8aa] bg-white/44 shadow-[0_0_0_5px_rgba(127,203,143,0.18),0_0_17px_rgba(92,174,114,0.24)]",
                  !complete && !active && "border-white/90 bg-white/18"
                )}
              >
                {complete ? (
                  <Check size={12} strokeWidth={2} />
                ) : (
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      active
                        ? "bg-[#5cae72] shadow-[0_0_8px_rgba(92,174,114,0.72)]"
                        : "bg-white/95"
                    )}
                  />
                )}
              </span>
              <span
                className={cn(
                  "mt-3 text-[10px] font-normal",
                  active ? "font-medium text-[#4f9f65]" : "text-muted"
                )}
              >
                {step}
              </span>
            </span>
          );
        })}
      </div>

      <div className="mt-10 grid grid-cols-2 gap-5">
        <div>
          <p className="text-[9px] font-semibold uppercase text-muted">Value</p>
          <p className="mt-2 truncate text-[29px] font-normal leading-none text-ink">{value}</p>
        </div>
        <div>
          <p className="text-[9px] font-semibold uppercase text-muted">Deadline</p>
          <p className="mt-2 truncate text-[24px] font-normal leading-none text-ink">
            {deadlineLabel(focusWork, watchSignal)}
          </p>
        </div>
      </div>
    </button>
  );
}

export function TodayScreen({
  onOpenWork,
  onPasteMessage,
  todaySignals,
  workItems
}: {
  onOpenWork: (workId: string) => void;
  onPasteMessage: () => void;
  todaySignals: TodaySignals;
  workItems: WorkItem[];
}) {
  const total = signalCount(todaySignals);
  const focusSignal =
    todaySignals.decide[0] || todaySignals.do[0] || todaySignals.watch[0] || todaySignals.know[0];
  const focusWork = focusSignal
    ? workItems.find((item) => item.id === focusSignal.situationId)
    : undefined;
  const primaryActions = [
    ...todaySignals.decide,
    ...todaySignals.do,
    ...todaySignals.watch
  ].slice(0, 3);
  const changes = todaySignals.know.length || total;

  return (
    <div className="space-y-4">
      <section className="pb-1">
        <h1 className="text-[22px] font-normal leading-none text-ink">Today</h1>
        <p className="mt-2 flex items-center gap-2 text-[13px] font-normal text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-[#28a47d]" aria-hidden />
          {changes} {changes === 1 ? "change" : "changes"} since yesterday
        </p>
      </section>

      {focusSignal ? (
        <>
          <SituationCard
            focusSignal={focusSignal}
            focusWork={focusWork}
            onOpenWork={onOpenWork}
            watchSignal={todaySignals.watch[0]}
          />

          <Card className="action-glass overflow-hidden rounded-[29px] p-0">
            {primaryActions.map((signal) =>
              signal.kind === "decide" ? (
                <DecideSignal key={signal.id} onOpenWork={onOpenWork} signal={signal} />
              ) : signal.kind === "do" ? (
                <DoSignal key={signal.id} onOpenWork={onOpenWork} signal={signal} />
              ) : (
                <WatchSignal key={signal.id} onOpenWork={onOpenWork} signal={signal} />
              )
            )}
          </Card>

        </>
      ) : (
        <Card className="glass-panel-strong text-center">
          <p className="text-[18px] font-medium text-ink">Capture your first work message</p>
          <p className="mx-auto mt-2 max-w-[260px] text-sm leading-6 text-muted">
            Paste a work message and telltrack will turn it into a Situation and Today signals.
          </p>
          <SecondaryButton onClick={onPasteMessage} className="mx-auto mt-4 min-h-9 px-3 text-xs">
            Paste message
          </SecondaryButton>
        </Card>
      )}
    </div>
  );
}
