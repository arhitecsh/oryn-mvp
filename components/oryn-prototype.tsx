"use client";

import { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { CaptureSheet } from "@/components/capture-sheet";
import {
  AgencyPreviewScreen,
  BoardScreen,
  LandingScreen,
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
  slugify
} from "@/lib/capture-parser";
import type {
  CapturePayload,
  CaptureContext,
  CaptureTab,
  FollowUp,
  ModeKey,
  MoneyRecord,
  MoneySnapshot,
  MvpMetrics,
  PortfolioItem,
  TabKey,
  WorkItem
} from "@/lib/types";

type Stage = "landing" | "onboarding" | "app";

const STORAGE_KEY = "oryn-mvp-state-v3";

const defaultMetrics: MvpMetrics = {
  captures: 0,
  cardsCreated: 0,
  cardsCorrected: 0,
  paymentsMarkedPaid: 0,
  rawDeleted: 0
};

interface StoredState {
  followUps: FollowUp[];
  money: MoneySnapshot;
  moneyRecords: MoneyRecord[];
  metrics: MvpMetrics;
  portfolioItems: PortfolioItem[];
  workItems: WorkItem[];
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

export function OrynPrototype() {
  const [stage, setStage] = useState<Stage>("landing");
  const [mode, setMode] = useState<ModeKey>("model");
  const [activeTab, setActiveTab] = useState<TabKey>("today");
  const [showAgency, setShowAgency] = useState(false);
  const [workItems, setWorkItems] = useState<WorkItem[]>(initialWorkItems);
  const [people] = useState(initialPeople);
  const [moneyRecords, setMoneyRecords] = useState<MoneyRecord[]>(initialMoneyRecords);
  const [money, setMoney] = useState<MoneySnapshot>(initialMoney);
  const [followUps, setFollowUps] = useState<FollowUp[]>(initialFollowUps);
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>(initialPortfolioItems);
  const [metrics, setMetrics] = useState<MvpMetrics>(defaultMetrics);
  const [storageReady, setStorageReady] = useState(false);
  const [captureOpen, setCaptureOpen] = useState(false);
  const [captureContext, setCaptureContext] = useState<CaptureContext>("general");
  const [captureInitialTab, setCaptureInitialTab] = useState<CaptureTab>("Speak");
  const [captureSeedText, setCaptureSeedText] = useState("");
  const [selectedWorkId, setSelectedWorkId] = useState<string | null>(null);
  const [selectedPersonId, setSelectedPersonId] = useState<string | null>(null);

  const selectedWork = useSelectedWork(workItems, selectedWorkId);
  const selectedPerson = useMemo(
    () => people.find((person) => person.id === selectedPersonId) || null,
    [people, selectedPersonId]
  );

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<StoredState>;
        if (parsed.workItems) {
          setWorkItems(parsed.workItems);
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
      followUps,
      money,
      moneyRecords,
      metrics,
      portfolioItems,
      workItems
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [followUps, money, moneyRecords, metrics, portfolioItems, storageReady, workItems]);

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

  function handleModeSelect(nextMode: ModeKey) {
    setMode(nextMode);
    setStage("app");
    setShowAgency(false);
  }

  function handleCaptureConfirm(context: CaptureContext, payload: CapturePayload) {
    const text = getCaptureText(payload);
    const client = extractKnownClient(text);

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
      return moneyUpdate.balanceAmount
        ? `Added $${moneyUpdate.balanceAmount} to balance and saved the payment loop.`
        : "Saved a payment follow-up.";
    }

    const newWork = buildWorkFromCapture(payload, context);
    const duplicate = workItems.find((item) => duplicateKeyForWork(item) === duplicateKeyForWork(newWork));
    if (duplicate) {
      setSelectedWorkId(duplicate.id);
      setActiveTab("board");
      return "This card already exists. Opened existing card.";
    }

    setWorkItems((items) => [newWork, ...items]);
    setSelectedWorkId(newWork.id);
    setActiveTab("board");
    setMetrics((current) => ({
      ...current,
      cardsCreated: current.cardsCreated + 1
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
          status: "Expected",
          detail: `${newWork.title} · ${newWork.date}`
        },
        ...records
      ]);
    }
    addFollowUp({
      label: newWork.nextActions[0] || `Check ${newWork.title}`,
      target: newWork.client,
      due: newWork.followUpDate
    });
    return `Created ${newWork.title} and added a follow-up.`;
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
        item.id === work.id ? { ...item, status: "Paid", paymentStatus: "Paid", missingFields: [], risks: [] } : item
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

  function deleteWork(workId: string) {
    setWorkItems((items) => items.filter((item) => item.id !== workId));
    setMoneyRecords((records) => records.filter((record) => record.id !== `money-${workId}`));
    setSelectedWorkId(null);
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
    window.localStorage.removeItem(STORAGE_KEY);
    setWorkItems(initialWorkItems);
    setMoneyRecords(initialMoneyRecords);
    setMoney(initialMoney);
    setFollowUps(initialFollowUps);
    setPortfolioItems(initialPortfolioItems);
    setMetrics(defaultMetrics);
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
      "Zara option tomorrow 11:30, 350 per day for two days. Location, usage and payment terms not clear."
    );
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
    return <OnboardingScreen mode={mode} onSelect={handleModeSelect} />;
  }

  return (
    <AppShell
      activeTab={activeTab}
      isAgency={showAgency}
      mode={mode}
      onAgency={() => setShowAgency(true)}
      onCapture={() => openCapture("general", "Speak")}
      onMode={() => setStage("onboarding")}
      onTabChange={selectTab}
    >
      {showAgency ? (
        <AgencyPreviewScreen onBack={() => setShowAgency(false)} />
      ) : (
        <>
          {activeTab === "today" ? (
            <TodayScreen
              followUps={followUps}
              mode={mode}
              workItems={workItems}
              onOpenWork={(workId) => {
                setSelectedWorkId(workId);
                setActiveTab("board");
              }}
              onResetData={resetPrototypeData}
              onStartMvpTest={startMvpTest}
            />
          ) : null}
          {activeTab === "board" ? (
            <BoardScreen
              mode={mode}
              onAddFollowUp={addWorkFollowUp}
              onAddToPortfolio={addToPortfolio}
              onAddWork={() => openCapture("work", "Paste")}
              onBackFromDetail={() => setSelectedWorkId(null)}
              onDeleteRawSource={deleteRawSource}
              onDeleteWork={deleteWork}
              onMarkPaid={markPaid}
              onOpenWork={setSelectedWorkId}
              onUpdateWork={updateWork}
              selectedWork={selectedWork}
              workItems={workItems}
            />
          ) : null}
          {activeTab === "money" ? (
            <MoneyScreen
              money={money}
              records={moneyRecords}
              onMarkRecordPaid={markMoneyRecordPaid}
              onMoneyCapture={() => openCapture("money", "Speak")}
              onUpdateMoneySettings={updateMoneySettings}
            />
          ) : null}
          {activeTab === "people" ? (
            <PeopleScreen
              onBack={() => setSelectedPersonId(null)}
              onOpenPerson={setSelectedPersonId}
              people={people}
              selectedPerson={selectedPerson}
            />
          ) : null}
          {activeTab === "portfolio" ? <PortfolioScreen items={portfolioItems} money={money} /> : null}
        </>
      )}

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
