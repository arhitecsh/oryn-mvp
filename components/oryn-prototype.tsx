"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { CaptureSheet } from "@/components/capture-sheet";
import { AuthScreen } from "@/components/auth-screen";
import { useAuth } from "@/lib/auth-context";
import { isSupabaseConfigured } from "@/lib/supabase-client";
import { saveCaptureBundle, loadUserWorkItems } from "@/lib/supabase-persistence";
import { adaptWorkItemToV1State, adaptV1StateToWorkItem } from "@/lib/work-item-state-adapter";
import {
  AgencyPreviewScreen,
  BoardScreen,
  LandingScreen,
  ModeSwitcher,
  MoneyScreen,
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
import {
  isSituationPaidAfterRecord,
  markMoneyRecordsPaidForSituation,
  markWorkItemPaid,
  unpaidAmountForSituation
} from "@/lib/payment-sync";
import { linkedSituationId } from "@/lib/money-utils";
import { findDuplicateSituation } from "@/lib/duplicate-detection";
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

type Stage = "landing" | "app";

const DEMO_STORAGE_KEY = "telltrack-mvp-state-v4";
const CLEAN_TEST_STORAGE_KEY = "telltrack-mvp-clean-test-state-v1";
const LEGACY_DEMO_STORAGE_KEY = "oryn-mvp-state-v4";

let clientRequestCounter = 0;

function nextClientRequestId(): string {
  clientRequestCounter += 1;
  return `capture-${Date.now()}-${clientRequestCounter}`;
}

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

const modeLabel: Record<ModeKey, string> = {
  general: "Work",
  model: "Model",
  creator: "Creator",
  photographer: "Photo",
  stylist: "Stylist",
  agent: "Agent",
  freelancer: "Freelance",
  team: "Team"
};

const validModes: ModeKey[] = ["general", "model", "creator", "photographer", "stylist", "agent", "freelancer", "team"];

function normalizeStoredModes(value?: ModeKey[]): ModeKey[] {
  const modes = (value || [])
    .filter((item): item is ModeKey => validModes.includes(item))
    .map((item) => (item === "freelancer" || item === "team" ? "general" : item));
  return modes.length ? Array.from(new Set(modes)) : ["general"];
}

function buildModeSummary(selectedModes: ModeKey[], primaryMode: ModeKey) {
  const modes = selectedModes.length ? selectedModes : [primaryMode];
  const ordered = [primaryMode, ...modes.filter((item) => item !== primaryMode)];
  if (ordered.length === 1) {
    return modeLabel[ordered[0] || primaryMode];
  }
  const first = ordered[0] || primaryMode;
  const second = ordered[1];
  return ordered.length === 2
    ? `${modeLabel[first]} + ${second ? modeLabel[second] : "Work"}`
    : `${modeLabel[first]} + ${ordered.length - 1}`;
}

export function TelltrackPrototype() {
  const { user } = useAuth();
  const supabaseAvailable = isSupabaseConfigured();
  const [stage, setStage] = useState<Stage>("landing");
  const [mode, setMode] = useState<ModeKey>("general");
  const [selectedModes, setSelectedModes] = useState<ModeKey[]>(["general"]);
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
        setWorkItems(initialWorkItems);
        setPeople(initialPeople);
        setMoneyRecords(initialMoneyRecords);
        setMoney(initialMoney);
        setFollowUps(initialFollowUps);
        setPortfolioItems(initialPortfolioItems);
        setMetrics(defaultMetrics);
        setArtifacts([]);
      }

      const stored =
        window.localStorage.getItem(storageKey) ||
        (!isCleanTesterMode ? window.localStorage.getItem(LEGACY_DEMO_STORAGE_KEY) : null);
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<StoredState>;
        const hasCleanTesterContent = !isCleanTesterMode || Boolean(parsed.workItems?.length);

        if (!hasCleanTesterContent) {
          window.localStorage.removeItem(storageKey);
          return;
        }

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
    if (!storageReady || !user || !supabaseAvailable) return;

    let cancelled = false;

    loadUserWorkItems(user.id).then((result) => {
      if (cancelled) return;
      if (result.data && result.data.length > 0) {
        setWorkItems(result.data);
        setStage("app");
      }
    });

    return () => { cancelled = true; };
  }, [storageReady, user, supabaseAvailable]);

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

  function toggleMode(nextMode: ModeKey) {
    if (nextMode === "general") {
      setMode("general");
      setSelectedModes(["general"]);
      return;
    }

    setSelectedModes((current) => {
      const concreteModes = current.filter((item) => item !== "general");
      if (concreteModes.includes(nextMode)) {
        const nextModes = concreteModes.filter((item) => item !== nextMode);
        if (!nextModes.length) {
          setMode("general");
          return ["general"];
        }
        if (mode === nextMode) {
          setMode(nextModes[0]);
        }
        return nextModes;
      }

      setMode((currentMode) => (currentMode === "general" ? nextMode : currentMode));
      return [...concreteModes, nextMode];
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
    const duplicate = findDuplicateSituation(workItems, newWork);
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

    if (user && supabaseAvailable) {
      const clientRequestId = nextClientRequestId();
      const bundle = adaptWorkItemToV1State(newWork, { artifact, mode });
      saveCaptureBundle(user.id, bundle, clientRequestId).then((result) => {
        if (result.error) {
          console.warn("Supabase save failed:", result.error);
        }
      });
    }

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

    const paidAt = new Date().toISOString();
    const eventId = `event-marked_paid-${Date.now()}-${Math.round(Math.random() * 1000)}`;
    const paidAmount = unpaidAmountForSituation(moneyRecords, work.id);

    setWorkItems((items) =>
      items.map((item) =>
        item.id === work.id
          ? markWorkItemPaid(item, paidAt, eventId)
          : item
      )
    );
    setMoneyRecords((records) => markMoneyRecordsPaidForSituation(records, work.id));
    setMoney((current) => ({
      ...current,
      currentBalance: current.currentBalance + paidAmount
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

    const situationId = linkedSituationId(record);
    const paidAt = new Date().toISOString();
    const eventId = `event-marked_paid-${Date.now()}-${Math.round(Math.random() * 1000)}`;

    setMoneyRecords((records) =>
      records.map((item) => (item.id === record.id ? { ...item, status: "Paid", detail: "Marked paid" } : item))
    );
    if (situationId && isSituationPaidAfterRecord(moneyRecords, situationId, record.id)) {
      setWorkItems((items) =>
        items.map((item) => (item.id === situationId ? markWorkItemPaid(item, paidAt, eventId) : item))
      );
    }
    setMoney((current) => ({
      ...current,
      currentBalance: current.currentBalance + record.amount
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
    window.localStorage.removeItem(cleanTesterMode ? CLEAN_TEST_STORAGE_KEY : DEMO_STORAGE_KEY);
    setWorkItems(initialWorkItems);
    setPeople(initialPeople);
    setMoneyRecords(initialMoneyRecords);
    setMoney(initialMoney);
    setFollowUps(initialFollowUps);
    setPortfolioItems(initialPortfolioItems);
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
    return <main className="min-h-[100svh] bg-paper" aria-label="Loading telltrack" />;
  }

  if (supabaseAvailable && !user) {
    return <AuthScreen />;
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
        onOpen={() => {
          setStage("app");
          setActiveTab("today");
          setShowAgency(false);
          openCapture("work", "Paste");
        }}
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
              workItems={workItems}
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
