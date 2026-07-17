"use client";

import { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { CaptureSheet } from "@/components/capture-sheet";
import {
  AgencyPreviewScreen,
  BoardScreen,
  LandingScreen,
  ModeSwitcher,
  MoneyScreen,
  OnboardingScreen,
  PeopleScreen,
  PortfolioScreen,
  TodayScreen,
  useSelectedWork
} from "@/components/screens";
import {
  initialFollowUps,
  initialMoney,
  initialMoneyRecords,
  initialPeople,
  initialPortfolioItems,
  initialWorkItems
} from "@/lib/mock-data";
import {
  buildMoneyRecordFromCapture,
  buildWorkFromCapture,
  extractKnownClient,
  getCaptureText,
  isMeaningfulCaptureText,
  slugify
} from "@/lib/capture-parser";
import { applyDraftCorrections, draftHasEdits, makeArtifactFromCapture } from "@/lib/capture-adapter";
import { getTodaySignals } from "@/lib/today-signals";
import { derivePeople } from "@/lib/people-utils";
import type {
  Artifact,
  CapturePayload,
  CaptureContext,
  CaptureResult,
  CaptureTab,
  DraftSituation,
  FollowUp,
  ModeKey,
  MoneyRecord,
  MoneySnapshot,
  MvpMetrics,
  Person,
  PortfolioItem,
  SituationEvent,
  SituationEventKind,
  TabKey,
  TodaySignals,
  TodayWatch,
  WorkItem
} from "@/lib/types";
import type { AddWatchInput } from "@/components/screens/SituationDetailScreen";

type Stage = "landing" | "onboarding" | "app";

const DEMO_STORAGE_KEY = "oryn-mvp-state-v4";
const CLEAN_TEST_STORAGE_KEY = "oryn-mvp-clean-test-state-v1";

const defaultMetrics: MvpMetrics = {
  captures: 0,
  cardsCreated: 0,
  cardsCorrected: 0,
  paymentsMarkedPaid: 0,
  rawDeleted: 0
};

interface StoredState {
  artifacts?: Artifact[];
  followUps: FollowUp[];
  money: MoneySnapshot;
  moneyRecords: MoneyRecord[];
  metrics: MvpMetrics;
  mode?: ModeKey;
  people?: Person[];
  portfolioItems: PortfolioItem[];
  selectedModes?: ModeKey[];
  workItems: WorkItem[];
}

function createCleanMoney(): MoneySnapshot {
  return {
    currentBalance: 0,
    monthlyTarget: 5000,
    confirmed: 0,
    expected: 0,
    pending: 0,
    paid: 0,
    overdue: 0
  };
}

function normalizeDuplicateKey(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

function duplicateKeyForWork(item: Pick<WorkItem, "client" | "gross" | "sourceSnippet" | "type">) {
  return [
    normalizeDuplicateKey(item.sourceSnippet),
    normalizeDuplicateKey(item.client),
    item.gross,
    normalizeDuplicateKey(item.type)
  ].join("|");
}

const modeLabel: Record<ModeKey, string> = {
  model: "Model",
  creator: "Creator",
  photographer: "Photo",
  stylist: "Stylist",
  freelancer: "Freelance",
  team: "Team"
};

const validModes: ModeKey[] = ["model", "creator", "photographer", "stylist", "freelancer", "team"];

function normalizeStoredModes(value?: ModeKey[]): ModeKey[] {
  const modes = (value || []).filter((item): item is ModeKey => validModes.includes(item));
  return modes.length ? Array.from(new Set(modes)) : ["model"];
}

function buildModeSummary(selectedModes: ModeKey[], primaryMode: ModeKey) {
  const modes = selectedModes.length ? selectedModes : [primaryMode];
  const ordered = [primaryMode, ...modes.filter((item) => item !== primaryMode)];
  if (ordered.length === 1) {
    return "Work modes";
  }
  const first = ordered[0] || primaryMode;
  const second = ordered[1];
  return ordered.length === 2
    ? `${modeLabel[first]} + ${second ? modeLabel[second] : "Work"}`
    : `${modeLabel[first]} + ${ordered.length - 1}`;
}

export function OrynPrototype() {
  const [stage, setStage] = useState<Stage>("landing");
  const [mode, setMode] = useState<ModeKey>("model");
  const [selectedModes, setSelectedModes] = useState<ModeKey[]>(["model"]);
  const [activeTab, setActiveTab] = useState<TabKey>("today");
  const [showAgency, setShowAgency] = useState(false);
  const [workItems, setWorkItems] = useState<WorkItem[]>(initialWorkItems);
  const [todaySignals, setTodaySignals] = useState<TodaySignals>(() => getTodaySignals(initialWorkItems));
  const [people, setPeople] = useState<Person[]>(initialPeople);
  const [moneyRecords, setMoneyRecords] = useState<MoneyRecord[]>(initialMoneyRecords);
  const [money, setMoney] = useState<MoneySnapshot>(initialMoney);
  const [followUps, setFollowUps] = useState<FollowUp[]>(initialFollowUps);
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>(initialPortfolioItems);
  const [metrics, setMetrics] = useState<MvpMetrics>(defaultMetrics);
  const [artifacts, setArtifacts] = useState<Artifact[]>([]);
  const [cleanTesterMode, setCleanTesterMode] = useState(false);
  const [storageReady, setStorageReady] = useState(false);
  const [captureOpen, setCaptureOpen] = useState(false);
  const [captureContext, setCaptureContext] = useState<CaptureContext>("general");
  const [captureInitialTab, setCaptureInitialTab] = useState<CaptureTab>("Speak");
  const [captureSeedText, setCaptureSeedText] = useState("");
  const [modeSwitcherOpen, setModeSwitcherOpen] = useState(false);
  const [selectedWorkId, setSelectedWorkId] = useState<string | null>(null);
  const [selectedPersonId, setSelectedPersonId] = useState<string | null>(null);

  const selectedWork = useSelectedWork(workItems, selectedWorkId);
  const derivedPeople = useMemo(
    () => derivePeople(people, workItems, moneyRecords),
    [people, workItems, moneyRecords]
  );
  const selectedPerson = useMemo(
    () => derivedPeople.find((person) => person.id === selectedPersonId) || null,
    [derivedPeople, selectedPersonId]
  );
  const selectedWorkPerson = useMemo(
    () => (selectedWork ? derivedPeople.find((person) => person.id === selectedWork.personId) || null : null),
    [derivedPeople, selectedWork]
  );

  useEffect(() => {
    setTodaySignals(getTodaySignals(workItems));
  }, [workItems]);

  useEffect(() => {
    try {
      const isCleanTesterMode = new URLSearchParams(window.location.search).get("test") === "clean";
      const storageKey = isCleanTesterMode ? CLEAN_TEST_STORAGE_KEY : DEMO_STORAGE_KEY;
      setCleanTesterMode(isCleanTesterMode);

      if (isCleanTesterMode) {
        setStage("app");
        setActiveTab("today");
        setShowAgency(false);
        setSelectedWorkId(null);
        setSelectedPersonId(null);
        setWorkItems([]);
        setPeople([]);
        setMoneyRecords([]);
        setMoney(createCleanMoney());
        setFollowUps([]);
        setPortfolioItems([]);
        setMetrics(defaultMetrics);
        setArtifacts([]);
      }

      const stored = window.localStorage.getItem(storageKey);
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<StoredState>;
        if (parsed.workItems) {
          setWorkItems(parsed.workItems);
        }
        if (parsed.people) {
          setPeople(parsed.people);
        }
        if (parsed.moneyRecords) {
          setMoneyRecords(parsed.moneyRecords);
        }
        if (parsed.money) {
          setMoney(parsed.money);
        }
        if (parsed.followUps) {
          setFollowUps(parsed.followUps);
        }
        if (parsed.portfolioItems) {
          setPortfolioItems(parsed.portfolioItems);
        }
        if (parsed.metrics) {
          setMetrics({ ...defaultMetrics, ...parsed.metrics });
        }
        if (parsed.artifacts) {
          setArtifacts(parsed.artifacts);
        }
        const storedModes = normalizeStoredModes(parsed.selectedModes);
        setSelectedModes(storedModes);
        if (parsed.mode && storedModes.includes(parsed.mode)) {
          setMode(parsed.mode);
        } else {
          setMode(storedModes[0]);
        }
      }
    } catch {
      // Local prototype storage is best-effort; broken saved data should not block the app.
    } finally {
      setStorageReady(true);
    }
  }, []);

  useEffect(() => {
    if (!storageReady) {
      return;
    }

    const state: StoredState = {
      artifacts,
      followUps,
      money,
      moneyRecords,
      metrics,
      mode,
      people,
      portfolioItems,
      selectedModes,
      workItems
    };
    window.localStorage.setItem(cleanTesterMode ? CLEAN_TEST_STORAGE_KEY : DEMO_STORAGE_KEY, JSON.stringify(state));
  }, [
    artifacts,
    cleanTesterMode,
    followUps,
    mode,
    money,
    moneyRecords,
    metrics,
    people,
    portfolioItems,
    selectedModes,
    storageReady,
    workItems
  ]);

  function openCapture(context: CaptureContext = "general", tab: CaptureTab = "Speak", seedText = "") {
    setCaptureContext(context);
    setCaptureInitialTab(tab);
    setCaptureSeedText(seedText);
    setCaptureOpen(true);
  }

  function selectTab(tab: TabKey) {
    setActiveTab(tab);
    setShowAgency(false);
    setSelectedWorkId(null);
    setSelectedPersonId(null);
  }

  function continueFromOnboarding() {
    setStage("app");
    setShowAgency(false);
  }

  function toggleMode(nextMode: ModeKey) {
    setSelectedModes((current) => {
      if (current.includes(nextMode)) {
        if (current.length === 1) {
          return current;
        }

        const nextModes = current.filter((item) => item !== nextMode);
        if (mode === nextMode) {
          setMode(nextModes[0]);
        }
        return nextModes;
      }

      setMode((currentMode) => (current.length ? currentMode : nextMode));
      return [...current, nextMode];
    });
  }

  function setPrimaryMode(nextMode: ModeKey) {
    setMode(nextMode);
    setSelectedModes((current) => (current.includes(nextMode) ? current : [nextMode, ...current]));
  }

  function handleCaptureConfirm(context: CaptureContext, payload: CapturePayload, draft?: DraftSituation): CaptureResult {
    const text = getCaptureText(payload);
    if (!isMeaningfulCaptureText(text, context)) {
      return {
        message: context === "money"
          ? "Add an amount or payment detail before saving."
          : "Add a work type, date, client, time, or payment detail before creating work.",
        tone: "error"
      };
    }

    const client = extractKnownClient(text);
    const artifact = makeArtifactFromCapture(payload, context);
    setArtifacts((current) => [artifact, ...current]);

    setMetrics((current) => ({
      ...current,
      captures: current.captures + 1
    }));

    if (context === "money") {
      const moneyUpdate = buildMoneyRecordFromCapture(payload);

      setMoney((current) => ({
        ...current,
        currentBalance: current.currentBalance + moneyUpdate.balanceAmount,
        paid: moneyUpdate.status === "Paid" ? current.paid + moneyUpdate.balanceAmount : current.paid,
        pending: moneyUpdate.status === "Pending" && moneyUpdate.record
          ? current.pending + moneyUpdate.record.amount
          : current.pending,
        overdue: moneyUpdate.status === "Overdue" && moneyUpdate.record
          ? current.overdue + moneyUpdate.record.amount
          : current.overdue
      }));
      if (moneyUpdate.record) {
        setMoneyRecords((records) => [moneyUpdate.record as MoneyRecord, ...records]);
      }
      addFollowUp({
        label: `Follow up on ${client === "New client" ? "payment" : `${client} payment`}`,
        target: client,
        due: "Today"
      });
      return {
        close: true,
        message: moneyUpdate.balanceAmount
          ? `Added $${moneyUpdate.balanceAmount} to balance and saved the payment loop.`
          : "Saved a payment follow-up."
      };
    }

    const parsedWork = draft ? applyDraftCorrections(draft) : buildWorkFromCapture(payload, context);
    const newWork: WorkItem = { ...parsedWork, artifactId: artifact.id };
    const duplicate = workItems.find(
      (item) =>
        duplicateKeyForWork(item) === duplicateKeyForWork(newWork) ||
        (item.client !== "New client" &&
          item.client === newWork.client &&
          item.date === newWork.date &&
          item.date !== "Date missing")
    );
    if (duplicate) {
      setSelectedWorkId(duplicate.id);
      setActiveTab("board");
      return {
        close: true,
        message: "This card already exists. Opened existing card."
      };
    }

    setWorkItems((items) => [newWork, ...items]);
    setSelectedWorkId(newWork.id);
    setActiveTab("board");
    setMetrics((current) => ({
      ...current,
      cardsCreated: current.cardsCreated + 1,
      cardsCorrected: draft && draftHasEdits(draft) ? current.cardsCorrected + 1 : current.cardsCorrected
    }));
    if (newWork.gross) {
      setMoney((current) => ({
        ...current,
        expected: current.expected + newWork.gross
      }));
      setMoneyRecords((records) => [
        {
          id: `money-${newWork.id}`,
          label: newWork.client,
          amount: newWork.gross,
          currency: newWork.currency,
          status: "Expected",
          detail: `${newWork.title} · ${newWork.date}`,
          workItemId: newWork.id
        },
        ...records
      ]);
    }
    addFollowUp({
      label: newWork.nextActions[0] || `Check ${newWork.title}`,
      target: newWork.client,
      due: newWork.followUpDate
    });
    return {
      close: true,
      message: `Created ${newWork.title} and added a follow-up.`
    };
  }

  function addFollowUp({
    due,
    label,
    target
  }: {
    due: string;
    label: string;
    target: string;
  }) {
    setFollowUps((items) => [
      {
        id: `${slugify(label)}-${Date.now()}`,
        label,
        target,
        due,
        status: "Open"
      },
      ...items
    ]);
  }

  function markPaid(work: WorkItem) {
    if (work.paymentStatus === "Paid") {
      return;
    }

    setWorkItems((items) =>
      items.map((item) =>
        item.id === work.id
          ? {
              ...item,
              status: "Paid",
              paymentStatus: "Paid",
              missingFields: [],
              risks: [],
              history: [makeEvent("marked_paid", "Marked paid", new Date().toISOString()), ...(item.history || [])]
            }
          : item
      )
    );
    setMoneyRecords((records) =>
      records.map((record) =>
        record.label === work.client || record.id === `money-${work.id}`
          ? { ...record, status: "Paid" as const, detail: "Marked paid" }
          : record
      )
    );
    setMoney((current) => ({
      ...current,
      currentBalance: current.currentBalance + work.net,
      paid: current.paid + work.net,
      expected: work.paymentStatus === "Expected" ? Math.max(current.expected - work.gross, 0) : current.expected,
      pending: work.paymentStatus === "Pending" ? Math.max(current.pending - work.gross, 0) : current.pending,
      overdue: work.paymentStatus === "Overdue" ? Math.max(current.overdue - work.gross, 0) : current.overdue
    }));
    setMetrics((current) => ({
      ...current,
      paymentsMarkedPaid: current.paymentsMarkedPaid + 1
    }));
  }

  function markMoneyRecordPaid(record: MoneyRecord) {
    if (record.status === "Paid") {
      return;
    }

    setMoneyRecords((records) =>
      records.map((item) => (item.id === record.id ? { ...item, status: "Paid", detail: "Marked paid" } : item))
    );
    setMoney((current) => ({
      ...current,
      currentBalance: current.currentBalance + record.amount,
      paid: current.paid + record.amount,
      pending: record.status === "Pending" ? Math.max(current.pending - record.amount, 0) : current.pending,
      overdue: record.status === "Overdue" ? Math.max(current.overdue - record.amount, 0) : current.overdue,
      expected: record.status === "Expected" || record.status === "Upcoming"
        ? Math.max(current.expected - record.amount, 0)
        : current.expected
    }));
    setMetrics((current) => ({
      ...current,
      paymentsMarkedPaid: current.paymentsMarkedPaid + 1
    }));
  }

  function updateWork(updatedWork: WorkItem) {
    setWorkItems((items) => items.map((item) => (item.id === updatedWork.id ? updatedWork : item)));
    setMetrics((current) => ({
      ...current,
      cardsCorrected: current.cardsCorrected + 1
    }));
  }

  function makeEvent(kind: SituationEventKind, label: string, at: string): SituationEvent {
    return {
      id: `event-${kind}-${Date.now()}-${Math.round(Math.random() * 1000)}`,
      kind,
      label,
      at
    };
  }

  function confirmAssertion(workId: string, assertionId: string) {
    const at = new Date().toISOString();
    setWorkItems((items) =>
      items.map((item) => {
        if (item.id !== workId) {
          return item;
        }

        const target = (item.assertions || []).find((assertion) => assertion.id === assertionId);
        return {
          ...item,
          assertions: (item.assertions || []).map((assertion) =>
            assertion.id === assertionId
              ? { ...assertion, confirmed: true, retracted: false, confirmedAt: at }
              : assertion
          ),
          history: [makeEvent("assertion_confirmed", `Confirmed: ${target?.label ?? "assertion"}`, at), ...(item.history || [])]
        };
      })
    );
  }

  function retractAssertion(workId: string, assertionId: string) {
    const at = new Date().toISOString();
    setWorkItems((items) =>
      items.map((item) => {
        if (item.id !== workId) {
          return item;
        }

        const target = (item.assertions || []).find((assertion) => assertion.id === assertionId);
        return {
          ...item,
          assertions: (item.assertions || []).map((assertion) =>
            assertion.id === assertionId
              ? { ...assertion, confirmed: false, retracted: true }
              : assertion
          ),
          history: [makeEvent("assertion_retracted", `Retracted: ${target?.label ?? "assertion"}`, at), ...(item.history || [])]
        };
      })
    );
  }

  function addWatch(workId: string, input: AddWatchInput) {
    const at = new Date().toISOString();
    const dueAt = new Date(Date.now() + Math.max(input.dueInDays, 1) * 24 * 60 * 60 * 1000).toISOString();
    const watch: TodayWatch = {
      id: `watch-${Date.now()}`,
      label: input.label,
      condition: input.condition || undefined,
      dueAt,
      active: true,
      status: "active"
    };
    setWorkItems((items) =>
      items.map((item) =>
        item.id === workId
          ? {
              ...item,
              watches: [watch, ...(item.watches || [])],
              history: [makeEvent("watch_added", `Watch added: ${input.label}`, at), ...(item.history || [])]
            }
          : item
      )
    );
  }

  function approveAction(workId: string, label: string) {
    const at = new Date().toISOString();
    setWorkItems((items) =>
      items.map((item) =>
        item.id === workId
          ? { ...item, history: [makeEvent("action_approved", `Approved: ${label}`, at), ...(item.history || [])] }
          : item
      )
    );
  }

  function openPersonFromSituation(personId: string) {
    setSelectedPersonId(personId);
    setSelectedWorkId(null);
    setActiveTab("people");
    setShowAgency(false);
  }

  function deleteWork(workId: string) {
    setWorkItems((items) => items.filter((item) => item.id !== workId));
    setMoneyRecords((records) =>
      records.filter((record) => record.id !== `money-${workId}` && record.workItemId !== workId)
    );
    setSelectedWorkId(null);
  }

  function openLinkedWork(workId: string) {
    if (!workItems.some((item) => item.id === workId)) {
      return;
    }

    setSelectedWorkId(workId);
    setActiveTab("board");
    setShowAgency(false);
  }

  function deleteRawSource(workId: string) {
    setWorkItems((items) =>
      items.map((item) =>
        item.id === workId
          ? {
              ...item,
              sourceSnippet: "Raw source deleted.",
              sourceChannel: `${item.sourceChannel} · deleted`
            }
          : item
      )
    );
    setMetrics((current) => ({
      ...current,
      rawDeleted: current.rawDeleted + 1
    }));
  }

  function addWorkFollowUp(work: WorkItem) {
    addFollowUp({
      label: work.nextActions[0] || `Follow up on ${work.title}`,
      target: work.client,
      due: work.followUpDate || "Tomorrow"
    });
  }

  function addToPortfolio(work: WorkItem) {
    setPortfolioItems((items) => {
      if (items.some((item) => item.title === work.title || item.client === work.client)) {
        return items;
      }

      return [
        {
          id: `portfolio-${work.id}`,
          title: work.client,
          client: work.client,
          type: work.type,
          selected: true,
          date: "2026"
        },
        ...items
      ];
    });
  }

  function updateMoneySettings(values: { currentBalance: number; monthlyTarget: number }) {
    setMoney((current) => ({
      ...current,
      currentBalance: values.currentBalance,
      monthlyTarget: values.monthlyTarget
    }));
  }

  function resetPrototypeData() {
    const isCleanTesterMode = cleanTesterMode;
    window.localStorage.removeItem(isCleanTesterMode ? CLEAN_TEST_STORAGE_KEY : DEMO_STORAGE_KEY);
    setWorkItems(isCleanTesterMode ? [] : initialWorkItems);
    setPeople(isCleanTesterMode ? [] : initialPeople);
    setMoneyRecords(isCleanTesterMode ? [] : initialMoneyRecords);
    setMoney(isCleanTesterMode ? createCleanMoney() : initialMoney);
    setFollowUps(isCleanTesterMode ? [] : initialFollowUps);
    setPortfolioItems(isCleanTesterMode ? [] : initialPortfolioItems);
    setMetrics(defaultMetrics);
    setArtifacts([]);
    setSelectedWorkId(null);
    setSelectedPersonId(null);
    setActiveTab("today");
    setShowAgency(false);
  }

  function startMvpTest() {
    setActiveTab("today");
    setShowAgency(false);
    openCapture(
      "work",
      "Paste",
      "Shoot for Sample Studio tomorrow 11:30, 700, payment terms unclear."
    );
  }

  function pasteTesterMessage() {
    setActiveTab("today");
    setShowAgency(false);
    openCapture("work", "Paste");
  }

  if (!storageReady) {
    return <main className="min-h-[100svh] bg-paper" aria-label="Loading Oryn" />;
  }

  if (stage === "landing") {
    return (
      <LandingScreen
        onDemo={() => {
          setStage("app");
          setActiveTab("today");
          setShowAgency(false);
          openCapture("general", "Speak");
        }}
        onOpen={() => setStage("onboarding")}
      />
    );
  }

  if (stage === "onboarding") {
    return (
      <OnboardingScreen
        onContinue={continueFromOnboarding}
        onSetPrimaryMode={setPrimaryMode}
        onToggleMode={toggleMode}
        primaryMode={mode}
        selectedModes={selectedModes}
      />
    );
  }

  return (
    <AppShell
      activeTab={activeTab}
      isAgency={showAgency}
      mode={mode}
      modeSummary={buildModeSummary(selectedModes, mode)}
      onCapture={() => openCapture("general", "Speak")}
      onMode={() => setModeSwitcherOpen(true)}
      onTabChange={selectTab}
    >
      {showAgency ? (
        <AgencyPreviewScreen onBack={() => setShowAgency(false)} />
      ) : (
        <>
          {activeTab === "today" ? (
            <TodayScreen
              todaySignals={todaySignals}
              onPasteMessage={pasteTesterMessage}
              onOpenWork={(workId) => {
                setSelectedWorkId(workId);
                setActiveTab("board");
              }}
            />
          ) : null}
          {activeTab === "board" ? (
            <BoardScreen
              isCleanTesterMode={cleanTesterMode}
              mode={mode}
              moneyRecords={moneyRecords}
              onAddFollowUp={addWorkFollowUp}
              onAddToPortfolio={addToPortfolio}
              onAddWatch={addWatch}
              onAddWork={() => openCapture("work", "Paste")}
              onApproveAction={approveAction}
              onBackFromDetail={() => setSelectedWorkId(null)}
              onConfirmAssertion={confirmAssertion}
              onDeleteRawSource={deleteRawSource}
              onDeleteWork={deleteWork}
              onMarkPaid={markPaid}
              onOpenPerson={openPersonFromSituation}
              onOpenWork={setSelectedWorkId}
              onPasteMessage={pasteTesterMessage}
              onResetData={resetPrototypeData}
              onRetractAssertion={retractAssertion}
              onStartMvpTest={startMvpTest}
              onUpdateWork={updateWork}
              selectedWork={selectedWork}
              selectedWorkPerson={selectedWorkPerson}
              workItems={workItems}
            />
          ) : null}
          {activeTab === "money" ? (
            <MoneyScreen
              money={money}
              records={moneyRecords}
              onMarkRecordPaid={markMoneyRecordPaid}
              onMoneyCapture={() => openCapture("money", "Speak")}
              onOpenWork={openLinkedWork}
              onUpdateMoneySettings={updateMoneySettings}
            />
          ) : null}
          {activeTab === "people" ? (
            <PeopleScreen
              onBack={() => setSelectedPersonId(null)}
              onOpenPerson={setSelectedPersonId}
              onOpenWork={(workId) => {
                setSelectedWorkId(workId);
                setActiveTab("board");
              }}
              people={derivedPeople}
              selectedPerson={selectedPerson}
              workItems={workItems}
            />
          ) : null}
          {activeTab === "portfolio" ? <PortfolioScreen items={portfolioItems} money={money} /> : null}
        </>
      )}

      {modeSwitcherOpen ? (
        <ModeSwitcher
          onClose={() => setModeSwitcherOpen(false)}
          onSetPrimaryMode={setPrimaryMode}
          onToggleMode={toggleMode}
          primaryMode={mode}
          selectedModes={selectedModes}
        />
      ) : null}

      <CaptureSheet
        context={captureContext}
        initialText={captureSeedText}
        initialTab={captureInitialTab}
        open={captureOpen}
        onClose={() => {
          setCaptureOpen(false);
          setCaptureSeedText("");
        }}
        onConfirm={handleCaptureConfirm}
      />
    </AppShell>
  );
}
