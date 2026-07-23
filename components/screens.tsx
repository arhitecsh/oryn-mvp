"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Check,
  ChevronLeft,
  FolderPlus,
  Landmark,
  Plus,
  UserRoundCheck,
  X
} from "lucide-react";
import { agencyAssignments, modeOptions, userProfile } from "@/lib/mock-data";
import type {
  AgencyAssignment,
  ModeKey,
  MoneyBucket,
  MoneyRecord,
  MoneySnapshot,
  Person,
  PortfolioItem,
  WorkItem,
  WorkStatus
} from "@/lib/types";
import {
  AIInsight,
  Card,
  formatCurrency,
  MiniCommand,
  MoneyRecordRow,
  MoneyStat,
  PersonCard,
  PortfolioCard,
  PrimaryButton,
  AnimatedProgressBar,
  ProgressBar,
  SecondaryButton,
  SectionHeader,
  StatLine,
  StatusLabel,
  WorkCard,
  cn
} from "./ui";

export { TodayScreen } from "./screens/TodayScreen";
import { SituationDetailScreen, type AddWatchInput } from "./screens/SituationDetailScreen";
import { computeMoneySnapshot, getMoneyBreakdown } from "@/lib/money-utils";

const statusOrder: WorkStatus[] = ["New", "Waiting", "Option", "Confirmed", "Done", "Paid"];
const shortModeLabel: Record<ModeKey, string> = {
  general: "Creative work",
  model: "Model",
  creator: "Creator",
  photographer: "Photo",
  stylist: "Stylist",
  agent: "Agent",
  freelancer: "Freelance",
  team: "Team"
};

function statusChipClass(status: WorkStatus, active: boolean) {
  if (!active) {
    return "border border-white/55 bg-white/26 text-muted";
  }

  if (status === "Waiting") {
    return "border border-white/85 bg-white/62 text-ink glass-accent-know";
  }
  if (status === "Option") {
    return "border border-white/85 bg-white/62 text-ink glass-accent-decide";
  }
  if (status === "Done" || status === "Paid") {
    return "border border-white/85 bg-white/62 text-ink glass-accent-do";
  }
  if (status === "Confirmed") {
    return "border border-white/85 bg-white/62 text-ink glass-accent-know";
  }
  return "border border-white/85 bg-white/62 text-ink shadow-[0_8px_20px_rgba(17,24,32,0.07)]";
}

const modeCopy: Record<
  ModeKey,
  {
    scheduleType: string;
    boardIntro: string;
    detailSegment: string;
  }
> = {
  general: {
    scheduleType: "Work opportunity",
    boardIntro: "Opportunities, people, money and open loops.",
    detailSegment: "Creative & Talent Work"
  },
  model: {
    scheduleType: "Casting",
    boardIntro: "Castings, options, bookings and usage loops.",
    detailSegment: "Model / Fashion"
  },
  creator: {
    scheduleType: "Brand approval",
    boardIntro: "Brand deals, deliverables, approvals and posting dates.",
    detailSegment: "Creator / Fashion"
  },
  photographer: {
    scheduleType: "Shoot hold",
    boardIntro: "Shoots, clients, licensing and delivery dates.",
    detailSegment: "Photography / Fashion"
  },
  stylist: {
    scheduleType: "Fitting",
    boardIntro: "Pulls, fittings, returns and editorial loops.",
    detailSegment: "Styling / Fashion"
  },
  agent: {
    scheduleType: "Talent request",
    boardIntro: "Requests, options, negotiations, logistics and collections.",
    detailSegment: "Talent Management"
  },
  freelancer: {
    scheduleType: "Client review",
    boardIntro: "Projects, clients, invoices and deadlines.",
    detailSegment: "Freelance / Fashion"
  },
  team: {
    scheduleType: "Team assignment",
    boardIntro: "Assignments, owners, approvals and payment loops.",
    detailSegment: "Team / Fashion"
  }
};

export function LandingScreen({
  onDemo,
  onOpen
}: {
  onDemo: () => void;
  onOpen: () => void;
}) {
  const features = ["Capture", "Situations", "Today risks", "Money owed", "People memory", "Quiet digest"];

  return (
    <main className="glass-shell min-h-[100svh] text-ink">
      <section className="relative min-h-[82svh] overflow-hidden px-5 py-6 md:px-10">
        <LandingProductScene />
        <div className="relative z-10 mx-auto flex min-h-[calc(82svh-48px)] max-w-5xl flex-col justify-between">
          <nav className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-serif text-3xl leading-none">telltrack</p>
            <p className="max-w-[260px] text-sm leading-5 text-muted sm:text-right">Your work remembers everything.</p>
          </nav>

          <div className="max-w-3xl pb-8 pt-20 md:pt-28">
            <h1 className="max-w-2xl font-serif text-5xl leading-[0.98] text-ink md:text-7xl">
              Never lose a booking, reply or payment.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-ink md:text-lg">
                Send one work message. telltrack keeps the source, builds the situation and
                shows what needs you next.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PrimaryButton onClick={onOpen} icon={<ArrowRight size={16} strokeWidth={1.75} />}>
                Start with a message
              </PrimaryButton>
              <SecondaryButton onClick={onDemo}>View demo flow</SecondaryButton>
              </div>
              <p className="mt-6 text-sm text-muted sm:hidden">
                Your work remembers everything.
              </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl grid-cols-2 gap-3 px-5 py-6 md:grid-cols-6 md:px-10">
        {features.map((feature) => (
          <div key={feature} className="glass-inset rounded-[24px] p-4">
            <p className="text-sm font-medium text-ink">{feature}</p>
          </div>
        ))}
      </section>
    </main>
  );
}

function LandingProductScene() {
  return (
    <div aria-hidden className="absolute inset-0">
      <div className="glass-panel-strong absolute right-[-120px] top-20 hidden h-[620px] w-[360px] rounded-[44px] p-5 md:block">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <div className="h-3 w-20 rounded-full bg-ink" />
            <div className="mt-3 h-2 w-32 rounded-full bg-soft" />
          </div>
          <div className="h-8 w-20 rounded-full bg-cream" />
        </div>
        <div className="space-y-3">
          <div className="rounded-[24px] bg-aqua p-4">
            <div className="flex items-center justify-between">
              <div className="h-3 w-28 rounded-full bg-ink" />
              <div className="h-5 w-16 rounded-full bg-white/70" />
            </div>
            <div className="mt-5 h-2 rounded-full bg-soft" />
            <div className="mt-2 h-2 w-3/4 rounded-full bg-soft" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="h-28 rounded-[24px] bg-rose" />
            <div className="h-28 rounded-[24px] bg-mint" />
          </div>
          <div className="h-48 rounded-[24px] bg-lilac" />
        </div>
      </div>
    </div>
  );
}

export function ModeSwitcher({
  onClose,
  onSetPrimaryMode,
  onToggleMode,
  primaryMode,
  selectedModes
}: {
  onClose: () => void;
  onSetPrimaryMode: (mode: ModeKey) => void;
  onToggleMode: (mode: ModeKey) => void;
  primaryMode: ModeKey;
  selectedModes: ModeKey[];
}) {
  return (
    <div className="absolute inset-0 z-40 flex items-start justify-center bg-ink/18 px-4 pt-[max(78px,env(safe-area-inset-top))] backdrop-blur-sm">
      <section className="glass-panel-strong w-full rounded-[30px] p-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase text-muted">Optional</p>
            <h2 className="mt-1 text-xl font-semibold text-ink">Work context</h2>
            <p className="mt-1 text-xs leading-5 text-muted">Helps telltrack understand your language and defaults.</p>
          </div>
          <button
            onClick={onClose}
            className="glass-inset flex h-9 w-9 items-center justify-center rounded-full active:scale-[0.98]"
            aria-label="Close mode switcher"
          >
            <X size={18} strokeWidth={1.75} />
          </button>
        </div>
        <ModeTileGrid
          compact
          onSetPrimaryMode={onSetPrimaryMode}
          onToggleMode={onToggleMode}
          primaryMode={primaryMode}
          selectedModes={selectedModes}
        />
        <PrimaryButton onClick={onClose} disabled={!selectedModes.length} className="mt-4 w-full">
          Save context
        </PrimaryButton>
      </section>
    </div>
  );
}

function ModeTileGrid({
  compact = false,
  onSetPrimaryMode,
  onToggleMode,
  primaryMode,
  selectedModes
}: {
  compact?: boolean;
  onSetPrimaryMode: (mode: ModeKey) => void;
  onToggleMode: (mode: ModeKey) => void;
  primaryMode: ModeKey;
  selectedModes: ModeKey[];
}) {
  return (
    <div className={cn("grid grid-cols-2 gap-2", compact ? "mt-4" : "mt-5")}>
      {modeOptions.map((option) => {
        const selected = selectedModes.includes(option.id);
        const primary = primaryMode === option.id;

        return (
          <button
            key={option.id}
            onClick={() => onToggleMode(option.id)}
            className={cn(
              "min-h-28 rounded-[22px] border p-3 text-left transition active:scale-[0.99]",
              selected
                ? "border-white/90 bg-white/62 shadow-[0_10px_24px_rgba(17,24,32,0.07)]"
                : "border-white/50 bg-white/24"
            )}
          >
            <span className="flex items-start justify-between gap-2">
              <span>
                <span className="block text-sm font-semibold text-ink">{shortModeLabel[option.id]}</span>
                <span className="mt-1 block text-[11px] leading-4 text-muted">{option.labels.slice(0, 2).join(" · ")}</span>
              </span>
              <span
                className={cn(
                  "flex h-6 w-6 shrink-0 items-center justify-center rounded-full",
                  selected ? "bg-ink text-paper" : "bg-white/72 text-muted"
                )}
              >
                {selected ? <Check size={14} strokeWidth={1.75} /> : null}
              </span>
            </span>
            {selected ? (
              <span className="mt-3 flex items-center justify-between gap-2">
                <span className="text-[10px] font-semibold uppercase text-muted">{primary ? "Primary" : "Selected"}</span>
                {!primary ? (
                  <span
                    onClick={(event) => {
                      event.stopPropagation();
                      onSetPrimaryMode(option.id);
                    }}
                    className="rounded-full bg-white/72 px-2 py-1 text-[10px] font-medium text-ink"
                  >
                    Make primary
                  </span>
                ) : null}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export function BoardScreen({
  isCleanTesterMode = false,
  mode,
  moneyRecords,
  onAddWork,
  onAddFollowUp,
  onAddToPortfolio,
  onAddWatch,
  onApproveAction,
  onBackFromDetail,
  onConfirmAssertion,
  onDeleteRawSource,
  onDeleteWork,
  onMarkPaid,
  onOpenPerson,
  onOpenWork,
  onPasteMessage,
  onResetData,
  onRetractAssertion,
  onStartMvpTest,
  onUpdateWork,
  selectedWork,
  selectedWorkPerson,
  workItems
}: {
  isCleanTesterMode?: boolean;
  mode: ModeKey;
  moneyRecords: MoneyRecord[];
  onAddWork: () => void;
  onAddFollowUp: (work: WorkItem) => void;
  onAddToPortfolio: (work: WorkItem) => void;
  onAddWatch: (workId: string, input: AddWatchInput) => void;
  onApproveAction: (workId: string, label: string) => void;
  onBackFromDetail: () => void;
  onConfirmAssertion: (workId: string, assertionId: string) => void;
  onDeleteRawSource: (workId: string) => void;
  onDeleteWork: (workId: string) => void;
  onMarkPaid: (work: WorkItem) => void;
  onOpenPerson: (personId: string) => void;
  onOpenWork: (workId: string) => void;
  onPasteMessage: () => void;
  onResetData: () => void;
  onRetractAssertion: (workId: string, assertionId: string) => void;
  onStartMvpTest: () => void;
  onUpdateWork: (work: WorkItem) => void;
  selectedWork: WorkItem | null;
  selectedWorkPerson: Person | null;
  workItems: WorkItem[];
}) {
  const [boardView, setBoardView] = useState<"status" | "calendar">("status");
  const [activeStatus, setActiveStatus] = useState<WorkStatus>("Waiting");
  const copy = modeCopy[mode];

  if (selectedWork) {
    return (
      <SituationDetailScreen
        work={selectedWork}
        person={selectedWorkPerson}
        moneyRecords={moneyRecords}
        onAddFollowUp={onAddFollowUp}
        onAddToPortfolio={onAddToPortfolio}
        onAddWatch={onAddWatch}
        onApproveAction={onApproveAction}
        onBack={onBackFromDetail}
        onConfirmAssertion={onConfirmAssertion}
        onDeleteRawSource={onDeleteRawSource}
        onDeleteWork={onDeleteWork}
        onMarkPaid={onMarkPaid}
        onOpenPerson={onOpenPerson}
        onRetractAssertion={onRetractAssertion}
        onUpdateWork={onUpdateWork}
      />
    );
  }

  return (
    <div className="animate-fade-in space-y-6">
      <section>
        <p className="text-sm text-muted">Parsed from messages</p>
        <h1 className="mt-2 font-serif text-[28px] font-normal leading-tight">Work</h1>
        <p className="mt-3 text-sm leading-6 text-muted">
          {copy.boardIntro} Open one status at a time, or switch to calendar.
        </p>
      </section>

      <div className="glass-inset grid grid-cols-2 rounded-full p-1">
        {(["status", "calendar"] as const).map((view) => (
          <button
            key={view}
            onClick={() => setBoardView(view)}
            className={cn(
              "h-10 rounded-full text-sm font-medium capitalize transition active:scale-[0.98]",
              boardView === view ? "bg-white/72 text-ink shadow-[0_8px_20px_rgba(17,24,32,0.07)]" : "text-muted"
            )}
          >
            {view}
          </button>
        ))}
      </div>

      <SectionHeader
        title={boardView === "status" ? "Status" : "Calendar"}
        action={
          <SecondaryButton onClick={onAddWork} icon={<Plus size={15} strokeWidth={1.75} />} className="h-9 min-h-9 px-3">
            Create
          </SecondaryButton>
        }
      />

      {isCleanTesterMode && workItems.length === 0 ? (
        <TesterIntroCard
          onPasteMessage={onPasteMessage}
          onResetData={onResetData}
          onTrySample={onStartMvpTest}
        />
      ) : null}

      {!(isCleanTesterMode && workItems.length === 0) ? (
        boardView === "status" ? (
          <div className="space-y-4">
            <div className="hide-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
              {statusOrder.map((status) => {
                const count = workItems.filter((item) => item.status === status).length;
                return (
                  <button
                    key={status}
                    onClick={() => setActiveStatus(status)}
                    className={cn(
                      "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition active:scale-[0.98]",
                      statusChipClass(status, activeStatus === status)
                    )}
                  >
                    {status} {count ? count : ""}
                  </button>
                );
              })}
            </div>

            <div className="stagger-fade space-y-3">
              {workItems
                .filter((item) => item.status === activeStatus)
                .map((item) => (
                  <WorkCard key={item.id} item={item} onClick={() => onOpenWork(item.id)} />
                ))}
              {!workItems.some((item) => item.status === activeStatus) ? (
                <Card className="bg-mist text-center shadow-none">
                  <p className="text-sm text-muted">No work here.</p>
                </Card>
              ) : null}
            </div>
          </div>
        ) : (
          <CalendarCards items={workItems} onOpenWork={onOpenWork} />
        )
      ) : null}
    </div>
  );
}

function TesterIntroCard({
  onPasteMessage,
  onResetData,
  onTrySample
}: {
  onPasteMessage: () => void;
  onResetData: () => void;
  onTrySample: () => void;
}) {
  return (
    <Card className="bg-aqua shadow-none">
      <p className="text-lg font-semibold text-ink">Your work messages, turned into living situations.</p>
      <p className="mt-2 text-sm leading-6 text-muted">
        Paste a real work message to create a Situation, follow-up, and payment reminder.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <PrimaryButton onClick={onTrySample} className="min-h-9 px-3 text-xs">
          Try sample
        </PrimaryButton>
        <SecondaryButton onClick={onPasteMessage} className="min-h-9 px-3 text-xs">
          Paste my message
        </SecondaryButton>
        <button
          onClick={onResetData}
          className="rounded-full bg-white/62 px-3 text-xs font-medium text-muted active:scale-[0.98]"
        >
          Reset test data
        </button>
      </div>
    </Card>
  );
}

function CalendarCards({
  items,
  onOpenWork
}: {
  items: WorkItem[];
  onOpenWork: (workId: string) => void;
}) {
  const dates = Array.from(new Set(items.map((item) => item.date)));

  return (
    <div className="space-y-4">
      {dates.map((date) => {
        const dateItems = items.filter((item) => item.date === date);
        return (
          <section key={date} className="glass-inset rounded-[28px] p-3">
            <div className="mb-3 flex items-center justify-between px-1">
              <p className="text-sm font-semibold text-ink">{date}</p>
              <span className="text-xs text-muted">{dateItems.length}</span>
            </div>
            <div className="space-y-2">
              {dateItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onOpenWork(item.id)}
                  className="rounded-[20px] border border-white/70 bg-white/42 px-3 py-3 text-left transition active:scale-[0.99] flex w-full items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-ink">{item.title}</p>
                    <p className="mt-1 text-xs text-muted">{item.time} · {item.client}</p>
                  </div>
                  <StatusLabel tone={item.status === "Paid" || item.status === "Done" ? "paid" : "open"}>
                    {item.status}
                  </StatusLabel>
                </button>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

export function MoneyScreen({
  money,
  onMarkRecordPaid,
  onMoneyCapture,
  onOpenWork,
  onUpdateMoneySettings,
  records
}: {
  money: MoneySnapshot;
  onMarkRecordPaid: (record: MoneyRecord) => void;
  onMoneyCapture: () => void;
  onOpenWork?: (workId: string) => void;
  onUpdateMoneySettings: (values: { currentBalance: number; monthlyTarget: number }) => void;
  records: MoneyRecord[];
}) {
  const [balanceDraft, setBalanceDraft] = useState(String(money.currentBalance));
  const [goalDraft, setGoalDraft] = useState(String(money.monthlyTarget));
  const [editOpen, setEditOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const goalProgress = money.monthlyTarget
    ? Math.min(100, Math.round((money.currentBalance / money.monthlyTarget) * 100))
    : 0;
  const remainingToGoal = Math.max(money.monthlyTarget - money.currentBalance, 0);
  const breakdown = getMoneyBreakdown(records);
  const snapshot = computeMoneySnapshot(records, money);

  useEffect(() => {
    setBalanceDraft(String(money.currentBalance));
    setGoalDraft(String(money.monthlyTarget));
  }, [money.currentBalance, money.monthlyTarget]);

  function parseMoneyInput(value: string) {
    return Number(value.replace(/[^\d.]/g, "")) || 0;
  }

  function saveMoneySettings() {
    onUpdateMoneySettings({
      currentBalance: parseMoneyInput(balanceDraft),
      monthlyTarget: Math.max(parseMoneyInput(goalDraft), 1)
    });
  }

  return (
    <div className="animate-fade-in space-y-6">
      <section>
        <p className="text-sm text-muted">Money</p>
        <h1 className="mt-2 font-serif text-[28px] font-normal leading-tight">My current balance</h1>
      </section>

      <Card className="bg-mint shadow-none">
        <div>
          <p className="text-xs text-muted">Balance</p>
          <p className="mt-3 text-[42px] font-medium tracking-normal text-ink">{formatCurrency(money.currentBalance)}</p>
          <p className="mt-3 text-sm text-muted">
            {remainingToGoal > 0 ? `${formatCurrency(remainingToGoal)} until your goal` : "Goal reached"}
          </p>
        </div>
        <AnimatedProgressBar value={goalProgress} className="mt-6" />
        <div className="mt-3 flex items-center justify-between text-xs text-muted">
          <span>{formatCurrency(money.currentBalance)}</span>
          <span>{formatCurrency(money.monthlyTarget)}</span>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-2">
        <PrimaryButton onClick={onMoneyCapture} icon={<Plus size={16} strokeWidth={1.75} />} className="px-3">
          Record
        </PrimaryButton>
        <SecondaryButton onClick={() => setEditOpen((value) => !value)} className="px-3">
          {editOpen ? "Close" : "Edit goal"}
        </SecondaryButton>
      </div>

      {editOpen ? (
        <section>
          <SectionHeader title="Balance and goal" />
          <Card className="bg-cream shadow-none">
            <div className="grid grid-cols-2 gap-3">
              <MoneyInput label="Balance" value={balanceDraft} onChange={setBalanceDraft} />
              <MoneyInput label="Goal" value={goalDraft} onChange={setGoalDraft} />
            </div>
            <PrimaryButton onClick={saveMoneySettings} className="mt-4 w-full">
              Save
            </PrimaryButton>
          </Card>
        </section>
      ) : null}

      <SecondaryButton onClick={() => setDetailsOpen((value) => !value)} className="w-full">
        {detailsOpen ? "Hide details" : "Show details"}
      </SecondaryButton>

      {detailsOpen ? (
        <>
          {breakdown.map((bucket) => (
            <MoneyBucketSection
              key={bucket.key}
              bucket={bucket}
              onMarkPaid={onMarkRecordPaid}
              onOpenWork={onOpenWork}
            />
          ))}
          {!breakdown.length ? (
            <Card className="bg-mist text-center shadow-none">
              <p className="text-sm text-muted">No money linked to situations yet.</p>
            </Card>
          ) : null}

          <div className="grid grid-cols-2 gap-3">
            <MoneyStat label="Confirmed" value={formatCurrency(snapshot.confirmed)} />
            <MoneyStat label="Expected" value={formatCurrency(snapshot.expected)} />
            <MoneyStat label="Invoiced" value={formatCurrency(snapshot.pending)} />
            <MoneyStat label="Overdue" value={formatCurrency(snapshot.overdue)} />
          </div>
        </>
      ) : null}
    </div>
  );
}

function MoneyBucketSection({
  bucket,
  onMarkPaid,
  onOpenWork
}: {
  bucket: MoneyBucket;
  onMarkPaid: (record: MoneyRecord) => void;
  onOpenWork?: (workId: string) => void;
}) {
  const [open, setOpen] = useState(bucket.key === "overdue");

  return (
    <section>
      <button
        onClick={() => setOpen((value) => !value)}
        className="glass-inset flex w-full items-center justify-between gap-3 rounded-[22px] px-4 py-3 text-left active:scale-[0.99]"
      >
        <div className="flex items-center gap-2">
          <StatusLabel tone={bucket.tone}>{bucket.label}</StatusLabel>
          <span className="text-xs text-muted">
            {bucket.records.length} situation{bucket.records.length === 1 ? "" : "s"}
          </span>
        </div>
        <p className="text-sm font-semibold text-ink">{formatCurrency(bucket.total)}</p>
      </button>
      {open ? (
        <Card className="mt-2 p-2">
          {bucket.records.map((record) => (
            <MoneyRecordRow key={record.id} record={record} onMarkPaid={onMarkPaid} onOpenWork={onOpenWork} />
          ))}
        </Card>
      ) : null}
    </section>
  );
}

function MoneyInput({
  label,
  onChange,
  value
}: {
  label: string;
  onChange: (value: string) => void;
  value: string;
}) {
  return (
    <label className="block">
      <span className="text-xs text-muted">{label}</span>
      <input
        inputMode="decimal"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 h-12 w-full rounded-full border border-white/80 bg-white/42 px-4 text-sm text-ink outline-none focus:bg-white/76"
      />
    </label>
  );
}

export function PeopleScreen({
  onBack,
  onOpenPerson,
  onOpenWork,
  people,
  selectedPerson,
  workItems
}: {
  onBack: () => void;
  onOpenPerson: (personId: string) => void;
  onOpenWork: (workId: string) => void;
  people: Person[];
  selectedPerson: Person | null;
  workItems: WorkItem[];
}) {
  if (selectedPerson) {
    const personSituations = workItems.filter((item) => item.personId === selectedPerson.id);
    const expected = selectedPerson.totalMoneyExpected || 0;
    const received = selectedPerson.totalMoneyReceived || 0;

    return (
      <div className="animate-fade-in space-y-5">
        <button
          onClick={onBack}
          className="glass-inset inline-flex items-center gap-2 rounded-[18px] px-3 py-2 text-sm font-medium active:scale-[0.98]"
        >
          <ChevronLeft size={16} strokeWidth={1.75} />
          People
        </button>

        <section>
          <p className="text-sm text-muted">{selectedPerson.role}</p>
          <h1 className="mt-2 font-serif text-[28px] font-normal leading-tight">{selectedPerson.name}</h1>
          <p className="mt-3 text-sm text-muted">{selectedPerson.company}</p>
        </section>

        <Card className="p-1">
          <StatLine label="Contact summary" value={selectedPerson.status} />
          <StatLine label="Situations" value={String(personSituations.length)} />
          <StatLine label="Expected" value={formatCurrency(expected)} />
          <StatLine label="Received" value={formatCurrency(received)} />
          <StatLine label="Follow-ups" value={selectedPerson.lastInteraction} />
        </Card>

        <section>
          <SectionHeader title="Situations" />
          <div className="space-y-3">
            {personSituations.map((item) => (
              <WorkCard key={item.id} item={item} onClick={() => onOpenWork(item.id)} />
            ))}
            {!personSituations.length ? (
              <Card className="bg-mist text-center shadow-none">
                <p className="text-sm text-muted">No situations linked yet.</p>
              </Card>
            ) : null}
          </div>
        </section>

        <section>
          <SectionHeader title="Notes" />
          <Card className="bg-lilac shadow-none">
            <p className="text-sm leading-6 text-ink">{selectedPerson.notes}</p>
          </Card>
        </section>

        <AIInsight title="Suggested message">{selectedPerson.suggestedMessage}</AIInsight>
      </div>
    );
  }

  return (
    <div className="animate-fade-in space-y-6">
      <section>
        <p className="text-sm text-muted">People</p>
        <h1 className="mt-2 font-serif text-[28px] font-normal leading-tight">Contacts</h1>
        <p className="mt-3 text-sm leading-6 text-muted">
          People connected to work and replies.
        </p>
      </section>

      <div className="glass-panel rounded-[30px] p-2">
        {people.map((person) => (
          <PersonCard
            key={person.id}
            person={person}
            situationCount={workItems.filter((item) => item.personId === person.id).length}
            onClick={() => onOpenPerson(person.id)}
          />
        ))}
      </div>
    </div>
  );
}

export function PortfolioScreen({
  items,
  money
}: {
  items: PortfolioItem[];
  money: MoneySnapshot;
}) {
  const [view, setView] = useState<"private" | "public">("private");

  return (
    <div className="animate-fade-in space-y-6">
      <section>
        <p className="text-sm text-muted">Archive</p>
        <h1 className="mt-2 font-serif text-[28px] font-normal leading-tight">Work history</h1>
        <p className="mt-3 text-sm leading-6 text-muted">
          A quiet record of completed work. Not the core loop.
        </p>
      </section>

      <div className="glass-inset grid grid-cols-2 rounded-full p-1">
        <button
          onClick={() => setView("private")}
          className={cn(
            "h-10 rounded-full text-sm font-medium transition active:scale-[0.98]",
            view === "private" ? "bg-white/72 text-ink shadow-[0_8px_20px_rgba(17,24,32,0.07)]" : "text-muted"
          )}
        >
          Private view
        </button>
        <button
          onClick={() => setView("public")}
          className={cn(
            "h-10 rounded-full text-sm font-medium transition active:scale-[0.98]",
            view === "public" ? "bg-white/72 text-ink shadow-[0_8px_20px_rgba(17,24,32,0.07)]" : "text-muted"
          )}
        >
          Public preview
        </button>
      </div>

      {view === "private" ? (
        <PrivatePortfolio items={items} money={money} />
      ) : (
        <PublicPortfolio items={items.filter((item) => item.selected)} />
      )}
    </div>
  );
}

function PrivatePortfolio({
  items,
  money
}: {
  items: PortfolioItem[];
  money: MoneySnapshot;
}) {
  return (
    <div className="space-y-6">
      <section>
        <SectionHeader title="Career stats" />
        <div className="grid grid-cols-2 gap-3">
          <MoneyStat label="Jobs completed" value="18" />
          <MoneyStat label="Brands worked with" value="11" />
          <MoneyStat label="Income this month" value={formatCurrency(money.confirmed + money.expected)} />
          <MoneyStat label="Average rate" value="$510" />
          <MoneyStat label="Repeat clients" value="4" />
          <MoneyStat label="Selected items" value={String(items.filter((item) => item.selected).length)} />
        </div>
      </section>

      <section>
        <SectionHeader title="Completed work" />
        <div className="space-y-3">
          {items.map((item) => (
            <PortfolioCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <ProgressPanel money={money} compact />
    </div>
  );
}

function PublicPortfolio({ items }: { items: PortfolioItem[] }) {
  return (
    <div className="space-y-5">
      <Card>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl leading-tight">{userProfile.name}</h2>
            <p className="mt-2 text-sm text-muted">{userProfile.role}</p>
            <p className="mt-1 text-sm text-muted">{userProfile.location}</p>
          </div>
          <StatusLabel>Available</StatusLabel>
        </div>
        <p className="mt-5 text-sm leading-6 text-ink">
          Model and creative professional available for fashion, e-commerce and campaign work.
        </p>
      </Card>

      <section>
        <SectionHeader title="Selected work" />
        <div className="grid grid-cols-2 gap-3">
          {items.map((item) => (
            <div key={item.id} className="aspect-[4/5] rounded-[24px] bg-mist p-3">
              <div className="flex h-full flex-col justify-end">
                <p className="text-sm font-semibold text-ink">{item.title}</p>
                <p className="mt-1 text-xs text-muted">{item.type}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionHeader title="Services" />
        <div className="flex flex-wrap gap-2">
          {["E-commerce", "Campaigns", "Fittings", "Creative direction"].map((service) => (
            <StatusLabel key={service}>{service}</StatusLabel>
          ))}
        </div>
      </section>

      <Card>
        <p className="text-xs text-muted">Availability</p>
        <p className="mt-2 text-lg font-semibold text-ink">Available next week</p>
      </Card>

      <PrimaryButton className="w-full">Request booking</PrimaryButton>
    </div>
  );
}

export function AgencyPreviewScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="animate-fade-in space-y-6">
      <button
        onClick={onBack}
        className="glass-inset inline-flex items-center gap-2 rounded-[18px] px-3 py-2 text-sm font-medium active:scale-[0.98]">
        <ChevronLeft size={16} strokeWidth={1.75} />
        App
      </button>

      <section>
        <p className="text-sm text-muted">B2B preview</p>
        <h1 className="mt-2 font-serif text-[28px] font-normal leading-tight">Agency Preview</h1>
        <p className="mt-3 text-sm leading-6 text-muted">Minimal booking board for teams and agencies.</p>
      </section>

      <div className="grid grid-cols-2 gap-3">
        <MiniCommand label="Action" value="Add work item" icon="arrow" />
        <MiniCommand label="Action" value="Assign creative" icon="arrow" />
        <MiniCommand label="Action" value="Set status" icon="arrow" />
        <MiniCommand label="Action" value="Send notification" icon="arrow" />
      </div>

      <section>
        <SectionHeader title="Assignments" />
        <div className="space-y-3">
          {agencyAssignments.map((assignment) => (
            <AgencyCard key={assignment.id} assignment={assignment} />
          ))}
        </div>
      </section>
    </div>
  );
}

function AgencyCard({ assignment }: { assignment: AgencyAssignment }) {
  return (
    <Card>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[15px] font-semibold text-ink">{assignment.title}</p>
          <p className="mt-1 text-xs text-muted">{assignment.meta}</p>
        </div>
        <StatusLabel>{assignment.action}</StatusLabel>
      </div>
      <div className="mt-4 space-y-3">
        {assignment.people.map((person) => (
          <div key={`${assignment.id}-${person.name}`} className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-ink">{person.name}</p>
              <p className="mt-1 text-xs text-muted">{person.lastUpdate}</p>
            </div>
            <StatusLabel tone={person.status === "Waiting" ? "risk" : "neutral"}>{person.status}</StatusLabel>
          </div>
        ))}
      </div>
    </Card>
  );
}

export function ProgressPanel({
  compact = false,
  money
}: {
  compact?: boolean;
  money: MoneySnapshot;
}) {
  const goalProgress = money.monthlyTarget
    ? Math.round((money.confirmed / money.monthlyTarget) * 100)
    : 0;
  const expectedProgress = money.monthlyTarget
    ? Math.round(((money.confirmed + money.expected) / money.monthlyTarget) * 100)
    : 0;
  const balanceProgress = money.monthlyTarget
    ? Math.min(100, Math.round((money.currentBalance / money.monthlyTarget) * 100))
    : 0;
  const remainingToGoal = Math.max(money.monthlyTarget - money.currentBalance, 0);

  return (
    <section>
      <SectionHeader title="Progress" subtitle={compact ? undefined : "Simple career readout"} />
      <Card>
        <div className="space-y-4">
          <ProgressLine
            label="Balance goal"
            value={remainingToGoal > 0 ? `${formatCurrency(remainingToGoal)} left` : "Reached"}
            percent={balanceProgress}
          />
          <ProgressLine label="Monthly income trend" value="$2.8k confirmed" percent={goalProgress} />
          <ProgressLine label="Confirmed vs expected" value="$4.1k pipeline" percent={expectedProgress} />
          <ProgressLine label="Open loops closed" value="9 / 13" percent={69} />
        </div>
        {!compact ? (
          <div className="mt-5 grid grid-cols-2 gap-3">
            <MiniCommand label="Jobs this month" value="7" icon="arrow" />
            <MiniCommand label="Best client" value="Northline" icon="arrow" />
            <MiniCommand label="Best type" value="Campaign" icon="arrow" />
            <MiniCommand label="Goal progress" value={`${goalProgress}%`} icon="arrow" />
          </div>
        ) : null}
      </Card>
    </section>
  );
}

function ProgressLine({
  label,
  percent,
  value
}: {
  label: string;
  percent: number;
  value: string;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <p className="text-xs text-muted">{label}</p>
        <p className="text-xs font-medium text-ink">{value}</p>
      </div>
      <ProgressBar value={percent} />
    </div>
  );
}

export function EmptyState({
  body,
  icon,
  title
}: {
  body: string;
  icon?: "folder" | "calendar" | "person" | "landmark";
  title: string;
}) {
  const Icon =
    icon === "folder"
      ? FolderPlus
      : icon === "person"
        ? UserRoundCheck
        : icon === "landmark"
          ? Landmark
          : CalendarDays;

  return (
    <Card className="bg-mist shadow-none">
      <div className="flex items-start gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/64">
          <Icon size={16} strokeWidth={1.75} />
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">{title}</p>
          <p className="mt-1 text-sm leading-6 text-muted">{body}</p>
        </div>
      </div>
    </Card>
  );
}

export function CaptureActionPreview() {
  return (
    <Card className="bg-lilac shadow-none">
      <div className="flex items-start gap-3">
        <BadgeCheck className="mt-0.5 shrink-0" size={18} strokeWidth={1.75} />
        <div>
          <p className="text-sm font-semibold text-ink">Action-oriented AI layer</p>
          <p className="mt-1 text-sm leading-6 text-muted">
            Parse messages, detect missing information, draft replies, calculate net income and
            update status without turning the product into a chat app.
          </p>
        </div>
      </div>
    </Card>
  );
}

export function useSelectedWork(workItems: WorkItem[], selectedWorkId: string | null) {
  return useMemo(
    () => workItems.find((item) => item.id === selectedWorkId) || null,
    [selectedWorkId, workItems]
  );
}
