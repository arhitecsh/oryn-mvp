"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Check,
  ChevronLeft,
  Copy,
  FolderPlus,
  Landmark,
  Plus,
  UserRoundCheck,
  X
} from "lucide-react";
import { agencyAssignments, modeOptions, userProfile } from "@/lib/mock-data";
import type {
  AgencyAssignment,
  FollowUp,
  ModeKey,
  MoneyRecord,
  MoneySnapshot,
  PaymentStatus,
  Person,
  PortfolioItem,
  WorkItem,
  WorkStatus
} from "@/lib/types";
import {
  ActionRow,
  AIInsight,
  Card,
  formatCurrency,
  MiniCommand,
  MoneyRecordRow,
  MoneyStat,
  PersonCard,
  PortfolioCard,
  PrimaryButton,
  ProgressBar,
  SecondaryButton,
  SectionHeader,
  StatLine,
  StatusLabel,
  WorkCard,
  cn
} from "./ui";

const statusOrder: WorkStatus[] = ["New", "Waiting", "Option", "Confirmed", "Done", "Paid"];
const paymentStatusOptions: PaymentStatus[] = ["Expected", "Pending", "Overdue", "Paid"];
const shortModeLabel: Record<ModeKey, string> = {
  model: "Model",
  creator: "Creator",
  photographer: "Photo",
  stylist: "Stylist",
  freelancer: "Freelance",
  team: "Team"
};

function formatRadarDate() {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric"
  }).format(new Date());
}

function statusChipClass(status: WorkStatus, active: boolean) {
  if (!active) {
    return "bg-mist text-muted";
  }

  if (status === "Waiting") {
    return "bg-sky text-ink shadow-[0_8px_20px_rgba(70,48,28,0.08)]";
  }
  if (status === "Option") {
    return "bg-lilac text-ink shadow-[0_8px_20px_rgba(70,48,28,0.08)]";
  }
  if (status === "Done" || status === "Paid") {
    return "bg-mint text-ink shadow-[0_8px_20px_rgba(70,48,28,0.08)]";
  }
  if (status === "Confirmed") {
    return "bg-aqua text-ink shadow-[0_8px_20px_rgba(70,48,28,0.08)]";
  }
  return "bg-cream text-ink shadow-[0_8px_20px_rgba(70,48,28,0.08)]";
}

const modeCopy: Record<
  ModeKey,
  {
    scheduleType: string;
    boardIntro: string;
    detailSegment: string;
  }
> = {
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
  const features = ["Capture", "Job cards", "Today risks", "Money owed", "Goal strip", "Digest"];

  return (
    <main className="min-h-[100svh] bg-paper text-ink">
      <section className="relative min-h-[82svh] overflow-hidden px-5 py-6 md:px-10">
        <LandingProductScene />
        <div className="relative z-10 mx-auto flex min-h-[calc(82svh-48px)] max-w-5xl flex-col justify-between">
          <nav className="flex items-center justify-between">
            <p className="font-serif text-3xl leading-none">Oryn</p>
            <p className="hidden text-sm text-muted sm:block">AI booking assistant for work in messages.</p>
          </nav>

          <div className="max-w-3xl pb-8 pt-20 md:pt-28">
            <h1 className="max-w-2xl font-serif text-5xl leading-[0.98] text-ink md:text-7xl">
              Never lose a booking, reply or payment.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-ink md:text-lg">
              Oryn turns forwarded chats, screenshots and voice notes into clean job cards,
              reminders and money follow-ups.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PrimaryButton onClick={onOpen} icon={<ArrowRight size={16} strokeWidth={1.75} />}>
                Open prototype
              </PrimaryButton>
              <SecondaryButton onClick={onDemo}>View demo flow</SecondaryButton>
            </div>
            <p className="mt-6 text-sm text-muted sm:hidden">
              AI booking assistant for work in messages.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl grid-cols-2 gap-3 px-5 py-6 md:grid-cols-6 md:px-10">
        {features.map((feature) => (
          <div key={feature} className="rounded-[24px] bg-mist p-4">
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
      <div className="absolute right-[-120px] top-20 hidden h-[620px] w-[360px] rounded-[44px] bg-white/72 p-5 shadow-[0_24px_70px_rgba(70,48,28,0.10)] md:block">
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

export function OnboardingScreen({
  onContinue,
  onSetPrimaryMode,
  onToggleMode,
  primaryMode,
  selectedModes
}: {
  onContinue: () => void;
  onSetPrimaryMode: (mode: ModeKey) => void;
  onToggleMode: (mode: ModeKey) => void;
  primaryMode: ModeKey;
  selectedModes: ModeKey[];
}) {
  return (
    <main className="min-h-[100svh] bg-paper px-4 py-5 text-ink md:flex md:items-center md:justify-center md:bg-mist">
      <section className="mx-auto w-full max-w-[430px] bg-paper md:rounded-[40px] md:p-5 md:shadow-[0_24px_70px_rgba(70,48,28,0.10)]">
        <div className="mb-5 flex items-center justify-between">
          <p className="font-serif text-3xl leading-none">Oryn</p>
          <StatusLabel>Setup</StatusLabel>
        </div>
        <h1 className="font-serif text-3xl leading-tight">What work do you receive?</h1>
        <p className="mt-3 text-sm leading-6 text-muted">
          Pick one or more modes. Oryn will keep cards and reminders focused.
        </p>

        <ModeTileGrid
          onSetPrimaryMode={onSetPrimaryMode}
          onToggleMode={onToggleMode}
          primaryMode={primaryMode}
          selectedModes={selectedModes}
        />

        <PrimaryButton onClick={onContinue} disabled={!selectedModes.length} className="mt-5 w-full">
          Continue
        </PrimaryButton>
      </section>
    </main>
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
      <section className="w-full rounded-[30px] bg-paper p-4 shadow-[0_24px_70px_rgba(70,48,28,0.18)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase text-muted">Work modes</p>
            <h2 className="mt-1 text-xl font-semibold text-ink">Tune your setup</h2>
          </div>
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-mist active:scale-[0.98]"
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
          Done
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
              "min-h-28 rounded-[22px] p-3 text-left transition active:scale-[0.99]",
              selected ? "bg-cream shadow-[0_10px_24px_rgba(70,48,28,0.08)]" : "bg-mist"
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

export function TodayScreen({
  followUps,
  isCleanTesterMode = false,
  mode,
  onOpenArchive,
  onOpenWork,
  onPasteMessage,
  onResetData,
  onStartMvpTest,
  workItems
}: {
  followUps: FollowUp[];
  isCleanTesterMode?: boolean;
  mode: ModeKey;
  onOpenArchive: () => void;
  onOpenWork: (workId: string) => void;
  onPasteMessage: () => void;
  onResetData: () => void;
  onStartMvpTest: () => void;
  workItems: WorkItem[];
}) {
  const copy = modeCopy[mode];
  const atRisk = workItems
    .filter((item) => item.risks.length > 0 || item.paymentStatus === "Overdue")
    .slice(0, 2);
  const missingFieldCount = workItems.reduce((total, item) => total + item.missingFields.length, 0);
  const openToday = followUps.filter((item) => item.due === "Today").length;
  const radarDate = formatRadarDate();
  const cleanEmpty = isCleanTesterMode && workItems.length === 0 && followUps.length === 0;

  return (
    <div className="space-y-6">
      <section>
        <p className="text-sm text-muted">{radarDate}</p>
        <h1 className="mt-2 font-serif text-4xl leading-tight">Radar</h1>
        <p className="mt-3 max-w-[320px] text-base leading-7 text-muted">
          Only the things that can cost you a booking today.
        </p>
      </section>

      {cleanEmpty ? (
        <TesterIntroCard
          onPasteMessage={onPasteMessage}
          onResetData={onResetData}
          onTrySample={onStartMvpTest}
        />
      ) : null}

      {!cleanEmpty ? (
      <Card className="bg-aqua shadow-none">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase text-muted">Work-only capture</p>
            <p className="mt-2 text-lg font-semibold text-ink">No full inbox access needed.</p>
            <p className="mt-2 text-sm leading-6 text-muted">
              Forward one work message or screenshot. Oryn turns it into a card you can check.
            </p>
            <div className="mt-4 flex gap-2">
              <SecondaryButton onClick={onStartMvpTest} className="min-h-9 px-3 text-xs">
                Try sample
              </SecondaryButton>
              <button
                onClick={onResetData}
                className="rounded-full bg-white/62 px-3 text-xs font-medium text-muted active:scale-[0.98]"
              >
                {isCleanTesterMode ? "Reset test data" : "Reset"}
              </button>
              <button
                onClick={onOpenArchive}
                className="rounded-full bg-white/62 px-3 text-xs font-medium text-muted active:scale-[0.98]"
              >
                Archive
              </button>
            </div>
          </div>
          <StatusLabel>Beta</StatusLabel>
        </div>
      </Card>
      ) : null}

      {!cleanEmpty ? (
      <section>
        <SectionHeader title="At risk" subtitle={`${missingFieldCount} missing fields across active cards`} />
        <div className="space-y-3">
          {atRisk.map((item) => (
            <WorkCard key={item.id} item={item} onClick={() => onOpenWork(item.id)} />
          ))}
        </div>
      </section>
      ) : null}

      {!cleanEmpty ? (
      <section>
        <SectionHeader title="Needs reply" subtitle={copy.boardIntro} />
        <Card className="bg-sky p-2 shadow-none">
          {followUps.slice(0, 3).map((item) => (
            <ActionRow key={item.id} label={item.label} detail={`${item.target} · ${item.due}`} />
          ))}
        </Card>
      </section>
      ) : null}

      {!cleanEmpty ? (
      <section>
        <SectionHeader title="Tiny digest" />
        <Card className="bg-cream p-2 shadow-none">
          <ActionRow label={`${openToday} replies need attention`} detail="Start with the closest booking risk" />
          <ActionRow label={`${missingFieldCount} missing fields`} detail="Check rate, call time, usage and payment terms" />
          <ActionRow label={`${atRisk.length} cards need review`} detail="Open the card, check the missing field, send one reply" />
        </Card>
      </section>
      ) : null}

      {!cleanEmpty ? (
        <AIInsight>Main risk: a confirmed sample booking still needs usage and call time confirmation.</AIInsight>
      ) : null}
    </div>
  );
}

export function BoardScreen({
  isCleanTesterMode = false,
  mode,
  onAddWork,
  onAddFollowUp,
  onAddToPortfolio,
  onBackFromDetail,
  onDeleteRawSource,
  onDeleteWork,
  onMarkPaid,
  onOpenWork,
  onPasteMessage,
  onResetData,
  onStartMvpTest,
  onUpdateWork,
  selectedWork,
  workItems
}: {
  isCleanTesterMode?: boolean;
  mode: ModeKey;
  onAddWork: () => void;
  onAddFollowUp: (work: WorkItem) => void;
  onAddToPortfolio: (work: WorkItem) => void;
  onBackFromDetail: () => void;
  onDeleteRawSource: (workId: string) => void;
  onDeleteWork: (workId: string) => void;
  onMarkPaid: (work: WorkItem) => void;
  onOpenWork: (workId: string) => void;
  onPasteMessage: () => void;
  onResetData: () => void;
  onStartMvpTest: () => void;
  onUpdateWork: (work: WorkItem) => void;
  selectedWork: WorkItem | null;
  workItems: WorkItem[];
}) {
  const [copied, setCopied] = useState(false);
  const [detailNotice, setDetailNotice] = useState("");
  const [editing, setEditing] = useState(false);
  const [boardView, setBoardView] = useState<"status" | "calendar">("status");
  const [activeStatus, setActiveStatus] = useState<WorkStatus>("Waiting");
  const copy = modeCopy[mode];

  if (selectedWork) {
    const reply = selectedWork.missingFields.length
      ? `Hey, just to confirm — can you please send ${selectedWork.missingFields
          .map((field) => field.toLowerCase())
          .join(", ")} for ${selectedWork.title} when available?`
      : `Thanks, I have the key details for ${selectedWork.title}.`;

    async function copyReply() {
      try {
        await navigator.clipboard.writeText(reply);
      } catch {
        // The visual copied state still matters in the prototype when clipboard access is blocked.
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }

    function showNotice(message: string) {
      setDetailNotice(message);
      setTimeout(() => setDetailNotice(""), 2200);
    }

    function saveEdit(updatedWork: WorkItem) {
      onUpdateWork(updatedWork);
      setEditing(false);
      showNotice("Card corrected and saved.");
    }

    return (
      <div className="space-y-5">
        <button
          onClick={onBackFromDetail}
          className="inline-flex items-center gap-2 rounded-[18px] bg-mist px-3 py-2 text-sm font-medium active:scale-[0.98]"
        >
          <ChevronLeft size={16} strokeWidth={1.75} />
          Cards
        </button>

        <section>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-muted">
                {selectedWork.sourceChannel} · {selectedWork.segment}
              </p>
              <h1 className="mt-2 font-serif text-4xl leading-tight">{selectedWork.title}</h1>
            </div>
            <StatusLabel>{selectedWork.status}</StatusLabel>
          </div>
        </section>

        {detailNotice ? (
          <div className="rounded-[22px] bg-mint p-3 text-sm font-medium text-ink">{detailNotice}</div>
        ) : null}

        <Card className="bg-aqua shadow-none">
          <div className="flex flex-wrap gap-2">
            <StatusLabel>{selectedWork.confidence} confidence</StatusLabel>
            <StatusLabel tone={selectedWork.missingFields.length ? "risk" : "paid"}>
              {selectedWork.missingFields.length
                ? `${selectedWork.missingFields.length} missing`
                : "Ready"}
            </StatusLabel>
          </div>
          <p className="mt-4 text-sm leading-6 text-ink">{selectedWork.sourceSnippet}</p>
        </Card>

        <Card className="bg-white/62 p-0 shadow-none">
          <StatLine label="Dates" value={selectedWork.date} />
          <StatLine label="Rate" value={selectedWork.rate} />
          <StatLine label="Gross" value={formatCurrency(selectedWork.gross)} />
          <StatLine label="Agency commission" value="See terms" />
          <StatLine label="Net estimate" value={formatCurrency(selectedWork.net)} />
          <StatLine label="Location" value={selectedWork.location} />
          <StatLine label="Usage" value={selectedWork.usage} />
          <StatLine label="Agent" value={selectedWork.client} />
          <StatLine label="Payment status" value={selectedWork.paymentStatus} />
          <StatLine label="Follow-up date" value={selectedWork.followUpDate} />
          <StatLine label="Related person" value={selectedWork.client} />
        </Card>

        <section>
          <SectionHeader title="Missing / risk fields" />
          <div className="flex flex-wrap gap-2">
            {[...selectedWork.missingFields, ...selectedWork.risks].map((risk) => (
              <StatusLabel key={risk} tone="risk">
                {risk}
              </StatusLabel>
            ))}
            {!selectedWork.missingFields.length && !selectedWork.risks.length ? (
              <StatusLabel tone="paid">No critical gaps</StatusLabel>
            ) : null}
          </div>
        </section>

        <section>
          <SectionHeader title="Next actions" />
          <Card className="p-0">
            {selectedWork.nextActions.map((action) => (
              <ActionRow key={action} label={action} detail={selectedWork.followUpDate} />
            ))}
          </Card>
        </section>

        <AIInsight title="Suggested reply">{reply}</AIInsight>

        <div className="grid grid-cols-2 gap-2">
          <SecondaryButton
            onClick={copyReply}
            icon={<Copy size={15} strokeWidth={1.75} />}
            className="px-2"
          >
            {copied ? "Copied" : "Copy reply"}
          </SecondaryButton>
          <SecondaryButton
            onClick={() => {
              onMarkPaid(selectedWork);
              showNotice("Payment status updated.");
            }}
            className="px-2"
          >
            Mark paid
          </SecondaryButton>
          <SecondaryButton
            onClick={() => setEditing((value) => !value)}
            className="px-2"
          >
            {editing ? "Close edit" : "Edit card"}
          </SecondaryButton>
          <SecondaryButton
            onClick={() => {
              onAddFollowUp(selectedWork);
              showNotice("Follow-up added.");
            }}
            className="px-2"
          >
            Add follow-up
          </SecondaryButton>
          <PrimaryButton
            onClick={() => {
              onAddToPortfolio(selectedWork);
              showNotice("Saved to archive.");
            }}
            className="px-2"
          >
            Save card
          </PrimaryButton>
        </div>

        {editing ? (
          <WorkEditPanel
            onCancel={() => setEditing(false)}
            onDelete={() => {
              onDeleteWork(selectedWork.id);
            }}
            onDeleteRaw={() => {
              onDeleteRawSource(selectedWork.id);
              showNotice("Raw source deleted.");
            }}
            onSave={saveEdit}
            work={selectedWork}
          />
        ) : null}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section>
        <p className="text-sm text-muted">Parsed from messages</p>
        <h1 className="mt-2 font-serif text-4xl leading-tight">Job cards</h1>
        <p className="mt-3 text-sm leading-6 text-muted">
          {copy.boardIntro} Open one status at a time, or switch to calendar.
        </p>
      </section>

      <div className="grid grid-cols-2 rounded-full bg-mist p-1">
        {(["status", "calendar"] as const).map((view) => (
          <button
            key={view}
            onClick={() => setBoardView(view)}
            className={cn(
              "h-10 rounded-full text-sm font-medium capitalize transition active:scale-[0.98]",
              boardView === view ? "bg-white text-ink shadow-[0_8px_20px_rgba(70,48,28,0.08)]" : "text-muted"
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

            <div className="space-y-3">
              {workItems
                .filter((item) => item.status === activeStatus)
                .map((item) => (
                  <WorkCard key={item.id} item={item} onClick={() => onOpenWork(item.id)} />
                ))}
              {!workItems.some((item) => item.status === activeStatus) ? (
                <Card className="bg-mist text-center shadow-none">
                  <p className="text-sm text-muted">No cards here.</p>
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
      <p className="text-lg font-semibold text-ink">Your booking inbox, turned into action cards.</p>
      <p className="mt-2 text-sm leading-6 text-muted">
        Paste a booking message to create a card, follow-up, and payment reminder.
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
          <section key={date} className="rounded-[28px] bg-mist p-3">
            <div className="mb-3 flex items-center justify-between px-1">
              <p className="text-sm font-semibold text-ink">{date}</p>
              <span className="text-xs text-muted">{dateItems.length}</span>
            </div>
            <div className="space-y-2">
              {dateItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onOpenWork(item.id)}
                  className="flex w-full items-center justify-between gap-3 rounded-[20px] bg-white/64 px-3 py-3 text-left active:scale-[0.99]"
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

function WorkEditPanel({
  onCancel,
  onDelete,
  onDeleteRaw,
  onSave,
  work
}: {
  onCancel: () => void;
  onDelete: () => void;
  onDeleteRaw: () => void;
  onSave: (work: WorkItem) => void;
  work: WorkItem;
}) {
  const [draft, setDraft] = useState({
    client: work.client,
    date: work.date,
    followUpDate: work.followUpDate,
    gross: String(work.gross),
    location: work.location,
    missingFields: work.missingFields.join(", "),
    nextActions: work.nextActions.join(", "),
    notes: work.notes,
    paymentStatus: work.paymentStatus,
    rate: work.rate,
    risks: work.risks.join(", "),
    sourceSnippet: work.sourceSnippet,
    status: work.status,
    time: work.time,
    title: work.title,
    usage: work.usage
  });

  useEffect(() => {
    setDraft({
      client: work.client,
      date: work.date,
      followUpDate: work.followUpDate,
      gross: String(work.gross),
      location: work.location,
      missingFields: work.missingFields.join(", "),
      nextActions: work.nextActions.join(", "),
      notes: work.notes,
      paymentStatus: work.paymentStatus,
      rate: work.rate,
      risks: work.risks.join(", "),
      sourceSnippet: work.sourceSnippet,
      status: work.status,
      time: work.time,
      title: work.title,
      usage: work.usage
    });
  }, [work]);

  function updateDraft(key: keyof typeof draft, value: string) {
    setDraft((current) => ({
      ...current,
      [key]: value
    }));
  }

  function splitList(value: string) {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  function save() {
    const gross = Number(draft.gross.replace(/[^\d.]/g, "")) || 0;
    onSave({
      ...work,
      client: draft.client,
      date: draft.date,
      followUpDate: draft.followUpDate,
      gross,
      location: draft.location,
      missingFields: splitList(draft.missingFields),
      net: gross ? Math.round(gross * 0.8) : 0,
      nextActions: splitList(draft.nextActions),
      notes: draft.notes,
      paymentStatus: draft.paymentStatus as PaymentStatus,
      rate: draft.rate,
      risks: splitList(draft.risks),
      sourceSnippet: draft.sourceSnippet,
      status: draft.status as WorkStatus,
      time: draft.time,
      title: draft.title,
      usage: draft.usage
    });
  }

  return (
    <Card className="bg-lilac shadow-none">
      <SectionHeader title="Correct card" subtitle="Fix AI fields before you trust the reminder." />
      <div className="grid grid-cols-2 gap-3">
        <EditInput label="Title" value={draft.title} onChange={(value) => updateDraft("title", value)} />
        <EditInput label="Client" value={draft.client} onChange={(value) => updateDraft("client", value)} />
        <EditInput label="Date" value={draft.date} onChange={(value) => updateDraft("date", value)} />
        <EditInput label="Time" value={draft.time} onChange={(value) => updateDraft("time", value)} />
        <EditInput label="Rate" value={draft.rate} onChange={(value) => updateDraft("rate", value)} />
        <EditInput label="Gross" value={draft.gross} onChange={(value) => updateDraft("gross", value)} />
        <EditInput label="Location" value={draft.location} onChange={(value) => updateDraft("location", value)} />
        <EditInput label="Usage" value={draft.usage} onChange={(value) => updateDraft("usage", value)} />
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <EditSelect
          label="Status"
          options={statusOrder}
          value={draft.status}
          onChange={(value) => updateDraft("status", value)}
        />
        <EditSelect
          label="Payment"
          options={paymentStatusOptions}
          value={draft.paymentStatus}
          onChange={(value) => updateDraft("paymentStatus", value)}
        />
      </div>

      <div className="mt-3 space-y-3">
        <EditTextarea
          label="Missing fields"
          value={draft.missingFields}
          onChange={(value) => updateDraft("missingFields", value)}
        />
        <EditTextarea
          label="Next actions"
          value={draft.nextActions}
          onChange={(value) => updateDraft("nextActions", value)}
        />
        <EditTextarea
          label="Raw source"
          value={draft.sourceSnippet}
          onChange={(value) => updateDraft("sourceSnippet", value)}
        />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <PrimaryButton onClick={save} className="px-2">
          Save correction
        </PrimaryButton>
        <SecondaryButton onClick={onCancel} className="px-2">
          Cancel
        </SecondaryButton>
        <SecondaryButton onClick={onDeleteRaw} className="px-2">
          Delete raw
        </SecondaryButton>
        <SecondaryButton onClick={onDelete} className="px-2">
          Delete card
        </SecondaryButton>
      </div>
    </Card>
  );
}

function EditInput({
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
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 h-11 w-full rounded-[18px] bg-white/62 px-3 text-sm text-ink outline-none focus:bg-white"
      />
    </label>
  );
}

function EditSelect({
  label,
  onChange,
  options,
  value
}: {
  label: string;
  onChange: (value: string) => void;
  options: string[];
  value: string;
}) {
  return (
    <label className="block">
      <span className="text-xs text-muted">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 h-11 w-full rounded-[18px] bg-white/62 px-3 text-sm text-ink outline-none focus:bg-white"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function EditTextarea({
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
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 min-h-20 w-full resize-none rounded-[18px] bg-white/62 px-3 py-3 text-sm leading-6 text-ink outline-none focus:bg-white"
      />
    </label>
  );
}

export function MoneyScreen({
  money,
  onMarkRecordPaid,
  onMoneyCapture,
  onUpdateMoneySettings,
  records
}: {
  money: MoneySnapshot;
  onMarkRecordPaid: (record: MoneyRecord) => void;
  onMoneyCapture: () => void;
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
  const unpaid = records.filter((record) => ["Overdue", "Pending", "Upcoming"].includes(record.status));
  const expected = records.filter((record) => record.status === "Expected" || record.status === "Upcoming");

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
    <div className="space-y-6">
      <section>
        <p className="text-sm text-muted">Money</p>
        <h1 className="mt-2 font-serif text-4xl leading-tight">My current balance</h1>
      </section>

      <Card className="bg-mint shadow-none">
        <div>
          <p className="text-xs text-muted">Balance</p>
          <p className="mt-3 text-5xl font-semibold tracking-normal text-ink">{formatCurrency(money.currentBalance)}</p>
          <p className="mt-3 text-sm text-muted">
            {remainingToGoal > 0 ? `${formatCurrency(remainingToGoal)} until your goal` : "Goal reached"}
          </p>
        </div>
        <ProgressBar value={goalProgress} className="mt-6" />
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
          <section>
            <SectionHeader title="Unpaid first" />
            <Card className="bg-peach p-2 shadow-none">
              {unpaid.map((record) => (
                <MoneyRecordRow key={record.id} record={record} onMarkPaid={onMarkRecordPaid} />
              ))}
            </Card>
          </section>

          <section>
            <SectionHeader title="Expected next" />
            <Card className="bg-sky p-2 shadow-none">
              {expected.map((record) => (
                <MoneyRecordRow key={record.id} record={record} onMarkPaid={onMarkRecordPaid} />
              ))}
            </Card>
          </section>

          <div className="grid grid-cols-2 gap-3">
            <MoneyStat label="Confirmed" value={formatCurrency(money.confirmed)} />
            <MoneyStat label="Expected" value={formatCurrency(money.expected)} />
            <MoneyStat label="Pending" value={formatCurrency(money.pending)} />
            <MoneyStat label="Overdue" value={formatCurrency(money.overdue)} />
          </div>
        </>
      ) : null}
    </div>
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
        className="mt-2 h-12 w-full rounded-full bg-white/62 px-4 text-sm text-ink outline-none focus:bg-white"
      />
    </label>
  );
}

export function PeopleScreen({
  onBack,
  onOpenPerson,
  people,
  selectedPerson
}: {
  onBack: () => void;
  onOpenPerson: (personId: string) => void;
  people: Person[];
  selectedPerson: Person | null;
}) {
  if (selectedPerson) {
    return (
      <div className="space-y-5">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-[18px] bg-mist px-3 py-2 text-sm font-medium active:scale-[0.98]"
        >
          <ChevronLeft size={16} strokeWidth={1.75} />
          People
        </button>

        <section>
          <p className="text-sm text-muted">{selectedPerson.role}</p>
          <h1 className="mt-2 font-serif text-4xl leading-tight">{selectedPerson.name}</h1>
          <p className="mt-3 text-sm text-muted">{selectedPerson.company}</p>
        </section>

        <Card className="bg-white/62 p-1 shadow-none">
          <StatLine label="Contact summary" value={selectedPerson.status} />
          <StatLine label="Active work" value={selectedPerson.openLoops} />
          <StatLine label="Money" value={selectedPerson.moneyConnected} />
          <StatLine label="Follow-ups" value={selectedPerson.lastInteraction} />
        </Card>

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
    <div className="space-y-6">
      <section>
        <p className="text-sm text-muted">People</p>
        <h1 className="mt-2 font-serif text-4xl leading-tight">Contacts</h1>
        <p className="mt-3 text-sm leading-6 text-muted">
          People connected to cards and replies.
        </p>
      </section>

      <div className="rounded-[30px] bg-white/50 p-2">
        {people.map((person) => (
          <PersonCard key={person.id} person={person} onClick={() => onOpenPerson(person.id)} />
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
    <div className="space-y-6">
      <section>
        <p className="text-sm text-muted">Archive</p>
        <h1 className="mt-2 font-serif text-4xl leading-tight">Work history</h1>
        <p className="mt-3 text-sm leading-6 text-muted">
          A quiet record of completed cards. Not the core loop.
        </p>
      </section>

      <div className="grid grid-cols-2 rounded-full bg-mist p-1">
        <button
          onClick={() => setView("private")}
          className={cn(
            "h-10 rounded-full text-sm font-medium transition active:scale-[0.98]",
            view === "private" ? "bg-white text-ink shadow-[0_8px_20px_rgba(70,48,28,0.08)]" : "text-muted"
          )}
        >
          Private view
        </button>
        <button
          onClick={() => setView("public")}
          className={cn(
            "h-10 rounded-full text-sm font-medium transition active:scale-[0.98]",
            view === "public" ? "bg-white text-ink shadow-[0_8px_20px_rgba(70,48,28,0.08)]" : "text-muted"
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
    <div className="space-y-6">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-[18px] bg-mist px-3 py-2 text-sm font-medium active:scale-[0.98]"
      >
        <ChevronLeft size={16} strokeWidth={1.75} />
        App
      </button>

      <section>
        <p className="text-sm text-muted">B2B preview</p>
        <h1 className="mt-2 font-serif text-4xl leading-tight">Agency Preview</h1>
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
