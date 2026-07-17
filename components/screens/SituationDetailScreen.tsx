"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Bell,
  Check,
  ChevronLeft,
  Clock,
  Copy,
  Eye,
  History,
  Lightbulb,
  Plus,
  UserRoundCheck,
  X
} from "lucide-react";
import type {
  AssertionDisplayKind,
  MoneyRecord,
  PaymentStatus,
  Person,
  TodayAssertion,
  WorkItem,
  WorkStatus
} from "@/lib/types";
import {
  ActionRow,
  AIInsight,
  Card,
  formatCurrency,
  PrimaryButton,
  SecondaryButton,
  SectionHeader,
  StatLine,
  StatusLabel
} from "../ui";

const statusOrder: WorkStatus[] = ["New", "Waiting", "Option", "Confirmed", "Done", "Paid"];
const paymentStatusOptions: PaymentStatus[] = ["Expected", "Pending", "Overdue", "Paid"];

export interface AddWatchInput {
  label: string;
  condition: string;
  dueInDays: number;
}

const assertionKindMeta: Record<AssertionDisplayKind, { label: string; icon: typeof Eye }> = {
  observed: { label: "Fact", icon: Eye },
  inference: { label: "AI inference", icon: Lightbulb },
  hypothesis: { label: "Hypothesis", icon: Clock }
};

function relativeTimestamp(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return iso;
  }

  const diffMs = Date.now() - date.getTime();
  const diffMinutes = Math.round(diffMs / 60000);
  if (diffMinutes < 1) {
    return "just now";
  }
  if (diffMinutes < 60) {
    return `${diffMinutes}m ago`;
  }
  const diffHours = Math.round(diffMinutes / 60);
  if (diffHours < 24) {
    return `${diffHours}h ago`;
  }
  const diffDays = Math.round(diffHours / 24);
  return `${diffDays}d ago`;
}

function dueLabel(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return iso;
  }

  const diffDays = Math.round((date.getTime() - Date.now()) / (24 * 60 * 60 * 1000));
  if (diffDays <= 0) {
    return "Due now";
  }
  if (diffDays === 1) {
    return "Due in 1 day";
  }
  return `Due in ${diffDays} days`;
}

export function SituationDetailScreen({
  work,
  person,
  moneyRecords,
  onAddFollowUp,
  onAddToPortfolio,
  onAddWatch,
  onApproveAction,
  onBack,
  onConfirmAssertion,
  onDeleteRawSource,
  onDeleteWork,
  onMarkPaid,
  onOpenPerson,
  onRetractAssertion,
  onUpdateWork
}: {
  work: WorkItem;
  person: Person | null;
  moneyRecords: MoneyRecord[];
  onAddFollowUp: (work: WorkItem) => void;
  onAddToPortfolio: (work: WorkItem) => void;
  onAddWatch: (workId: string, input: AddWatchInput) => void;
  onApproveAction: (workId: string, label: string) => void;
  onBack: () => void;
  onConfirmAssertion: (workId: string, assertionId: string) => void;
  onDeleteRawSource: (workId: string) => void;
  onDeleteWork: (workId: string) => void;
  onMarkPaid: (work: WorkItem) => void;
  onOpenPerson: (personId: string) => void;
  onRetractAssertion: (workId: string, assertionId: string) => void;
  onUpdateWork: (work: WorkItem) => void;
}) {
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState("");
  const [editing, setEditing] = useState(false);
  const [addingWatch, setAddingWatch] = useState(false);

  const reply = work.missingFields.length
    ? `Hey, just to confirm — can you please send ${work.missingFields
        .map((field) => field.toLowerCase())
        .join(", ")} for ${work.title} when available?`
    : `Thanks, I have the key details for ${work.title}.`;

  const linkedMoney = useMemo(
    () =>
      moneyRecords.filter(
        (record) =>
          record.situationId === work.id ||
          record.workItemId === work.id ||
          record.id === `money-${work.id}` ||
          (record.label && record.label === work.client)
      ),
    [moneyRecords, work.client, work.id]
  );

  const moneyBuckets = useMemo(() => {
    const buckets: { key: string; label: string; tone: "open" | "risk" | "paid"; records: MoneyRecord[] }[] = [
      { key: "expected", label: "Expected", tone: "open", records: [] },
      { key: "invoiced", label: "Invoiced", tone: "open", records: [] },
      { key: "received", label: "Received", tone: "paid", records: [] },
      { key: "overdue", label: "Overdue", tone: "risk", records: [] }
    ];
    const byKey = Object.fromEntries(buckets.map((bucket) => [bucket.key, bucket]));

    for (const record of linkedMoney) {
      if (record.status === "Paid") {
        byKey.received.records.push(record);
      } else if (record.status === "Overdue") {
        byKey.overdue.records.push(record);
      } else if (record.status === "Pending") {
        byKey.invoiced.records.push(record);
      } else {
        byKey.expected.records.push(record);
      }
    }

    return buckets.filter((bucket) => bucket.records.length > 0);
  }, [linkedMoney]);

  const timeline = useMemo(() => {
    const events = [...(work.history || [])].sort(
      (a, b) => new Date(b.at).getTime() - new Date(a.at).getTime()
    );
    return events;
  }, [work.history]);

  const activeWatches = (work.watches || []).filter((watch) => watch.status !== "done");
  const proposedAction =
    typeof work.proposedAction === "string"
      ? work.proposedAction
        ? { label: work.proposedAction }
        : null
      : work.proposedAction || null;

  function showNotice(message: string) {
    setNotice(message);
    setTimeout(() => setNotice(""), 2200);
  }

  async function copyReply() {
    try {
      await navigator.clipboard.writeText(reply);
    } catch {
      // Clipboard can be blocked in the prototype; the visual state still matters.
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  function saveEdit(updatedWork: WorkItem) {
    onUpdateWork(updatedWork);
    setEditing(false);
    showNotice("Situation corrected and saved.");
  }

  return (
    <div className="space-y-5">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-[18px] bg-mist px-3 py-2 text-sm font-medium active:scale-[0.98]"
      >
        <ChevronLeft size={16} strokeWidth={1.75} />
        Situations
      </button>

      <section>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-muted">
              {work.sourceChannel} · {work.segment}
            </p>
            <h1 className="mt-2 font-serif text-4xl leading-tight">{work.title}</h1>
            {work.outcome ? <p className="mt-2 text-sm leading-6 text-muted">{work.outcome}</p> : null}
          </div>
          <StatusLabel>{work.status}</StatusLabel>
        </div>
      </section>

      {notice ? <div className="rounded-[22px] bg-mint p-3 text-sm font-medium text-ink">{notice}</div> : null}

      <Card className="bg-aqua shadow-none">
        <div className="flex flex-wrap gap-2">
          <StatusLabel>{work.confidence} confidence</StatusLabel>
          <StatusLabel tone={work.missingFields.length ? "risk" : "paid"}>
            {work.missingFields.length ? `${work.missingFields.length} missing` : "Ready"}
          </StatusLabel>
          <StatusLabel tone={work.paymentStatus === "Paid" ? "paid" : "open"}>{work.paymentStatus}</StatusLabel>
        </div>
        <p className="mt-4 text-sm leading-6 text-ink">{work.sourceSnippet}</p>
      </Card>

      <section>
        <SectionHeader title="Assertions" subtitle="What Oryn believes, with source and confidence." />
        <div className="space-y-2">
          {(work.assertions || []).map((assertion) => (
            <AssertionRow
              key={assertion.id}
              assertion={assertion}
              fallbackSource={work.sourceSnippet}
              fallbackConfidence={work.confidence}
              onConfirm={() => {
                onConfirmAssertion(work.id, assertion.id);
                showNotice("Assertion confirmed.");
              }}
              onRetract={() => {
                onRetractAssertion(work.id, assertion.id);
                showNotice("Assertion retracted.");
              }}
            />
          ))}
          {!(work.assertions || []).length ? (
            <Card className="bg-mist text-center shadow-none">
              <p className="text-sm text-muted">No assertions extracted yet.</p>
            </Card>
          ) : null}
        </div>
      </section>

      <section>
        <SectionHeader title="People" />
        {person ? (
          <button
            onClick={() => onOpenPerson(person.id)}
            className="flex w-full items-center justify-between gap-3 rounded-[22px] bg-white/62 px-4 py-3 text-left active:scale-[0.99]"
          >
            <div>
              <p className="text-sm font-semibold text-ink">{person.name}</p>
              <p className="mt-1 text-xs text-muted">
                {person.role}
                {person.company ? ` · ${person.company}` : ""}
              </p>
              <p className="mt-1 text-xs text-muted">Last: {person.lastInteraction}</p>
              {person.openLoops ? <p className="mt-1 text-xs text-muted">Open: {person.openLoops}</p> : null}
            </div>
            <ArrowRight size={16} strokeWidth={1.75} className="text-muted" />
          </button>
        ) : (
          <Card className="bg-mist text-center shadow-none">
            <p className="text-sm text-muted">Related contact: {work.client}</p>
          </Card>
        )}
      </section>

      <section>
        <SectionHeader title="Money" />
        {moneyBuckets.length ? (
          <div className="space-y-3">
            {moneyBuckets.map((bucket) => {
              const total = bucket.records.reduce((sum, record) => sum + record.amount, 0);
              const currency = bucket.records[0]?.currency || work.currency;
              return (
                <Card key={bucket.key} className="bg-white/62 shadow-none">
                  <div className="flex items-center justify-between">
                    <StatusLabel tone={bucket.tone}>{bucket.label}</StatusLabel>
                    <p className="text-sm font-semibold text-ink">{formatCurrency(total, currency)}</p>
                  </div>
                  <div className="mt-2 space-y-1">
                    {bucket.records.map((record) => (
                      <p key={record.id} className="text-xs text-muted">
                        {record.label} · {record.detail}
                      </p>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>
        ) : (
          <Card className="bg-white/62 p-0 shadow-none">
            <StatLine label="Gross" value={formatCurrency(work.gross, work.currency)} />
            <StatLine label="Net estimate" value={formatCurrency(work.net, work.currency)} />
            <StatLine label="Payment status" value={work.paymentStatus} />
          </Card>
        )}
        {work.paymentStatus !== "Paid" ? (
          <SecondaryButton
            onClick={() => {
              onMarkPaid(work);
              showNotice("Marked paid.");
            }}
            className="mt-3 w-full"
          >
            Mark paid
          </SecondaryButton>
        ) : null}
      </section>

      <section>
        <SectionHeader
          title="Watches"
          action={
            <SecondaryButton
              onClick={() => setAddingWatch((value) => !value)}
              icon={<Bell size={15} strokeWidth={1.75} />}
              className="h-9 min-h-9 px-3"
            >
              {addingWatch ? "Close" : "Add watch"}
            </SecondaryButton>
          }
        />
        {addingWatch ? (
          <AddWatchForm
            defaultLabel={`Watch ${work.title}`}
            onCancel={() => setAddingWatch(false)}
            onSubmit={(input) => {
              onAddWatch(work.id, input);
              setAddingWatch(false);
              showNotice("Watch added. It now shows in Today.");
            }}
          />
        ) : null}
        <div className="mt-2 space-y-2">
          {activeWatches.map((watch) => (
            <Card key={watch.id} className="bg-white/62 shadow-none">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-ink">{watch.label}</p>
                <StatusLabel tone="open">{dueLabel(watch.dueAt)}</StatusLabel>
              </div>
              {watch.condition ? <p className="mt-1 text-xs text-muted">{watch.condition}</p> : null}
            </Card>
          ))}
          {!activeWatches.length && !addingWatch ? (
            <Card className="bg-mist text-center shadow-none">
              <p className="text-sm text-muted">Nothing being watched yet.</p>
            </Card>
          ) : null}
        </div>
      </section>

      <section>
        <SectionHeader title="Actions" />
        {proposedAction ? (
          <Card className="bg-lilac shadow-none">
            <p className="text-sm font-semibold text-ink">{proposedAction.label}</p>
            {proposedAction.message ? <p className="mt-1 text-xs text-muted">{proposedAction.message}</p> : null}
            <PrimaryButton
              onClick={() => {
                onApproveAction(work.id, proposedAction.label);
                showNotice("Action approved.");
              }}
              className="mt-3 w-full"
            >
              Approve action
            </PrimaryButton>
          </Card>
        ) : null}
        {work.nextActions.length ? (
          <Card className="mt-2 p-0">
            {work.nextActions.map((action) => (
              <ActionRow key={action} label={action} detail={work.followUpDate} />
            ))}
          </Card>
        ) : null}
      </section>

      <AIInsight title="Suggested reply">{reply}</AIInsight>

      <div className="grid grid-cols-2 gap-2">
        <SecondaryButton onClick={copyReply} icon={<Copy size={15} strokeWidth={1.75} />} className="px-2">
          {copied ? "Copied" : "Copy reply"}
        </SecondaryButton>
        <SecondaryButton onClick={() => setEditing((value) => !value)} className="px-2">
          {editing ? "Close edit" : "Edit"}
        </SecondaryButton>
        <SecondaryButton
          onClick={() => {
            onAddFollowUp(work);
            showNotice("Follow-up added.");
          }}
          className="px-2"
        >
          Add follow-up
        </SecondaryButton>
        <PrimaryButton
          onClick={() => {
            onAddToPortfolio(work);
            showNotice("Saved to archive.");
          }}
          className="px-2"
        >
          Save
        </PrimaryButton>
      </div>

      <section>
        <SectionHeader title="History" />
        <Card className="bg-white/62 shadow-none">
          <ol className="space-y-3">
            {timeline.map((event) => (
              <li key={event.id} className="flex items-start gap-3">
                <History size={15} strokeWidth={1.75} className="mt-0.5 text-muted" />
                <div>
                  <p className="text-sm text-ink">{event.label}</p>
                  <p className="text-xs text-muted">{relativeTimestamp(event.at)}</p>
                </div>
              </li>
            ))}
            <li className="flex items-start gap-3">
              <History size={15} strokeWidth={1.75} className="mt-0.5 text-muted" />
              <div>
                <p className="text-sm text-ink">Captured from {work.sourceChannel}</p>
                <p className="text-xs text-muted">Origin</p>
              </div>
            </li>
          </ol>
        </Card>
      </section>

      {editing ? (
        <WorkEditPanel
          onCancel={() => setEditing(false)}
          onDelete={() => onDeleteWork(work.id)}
          onDeleteRaw={() => {
            onDeleteRawSource(work.id);
            showNotice("Raw source deleted.");
          }}
          onSave={saveEdit}
          work={work}
        />
      ) : null}
    </div>
  );
}

function AssertionRow({
  assertion,
  fallbackConfidence,
  fallbackSource,
  onConfirm,
  onRetract
}: {
  assertion: TodayAssertion;
  fallbackConfidence: WorkItem["confidence"];
  fallbackSource: string;
  onConfirm: () => void;
  onRetract: () => void;
}) {
  const kind = assertion.kind || "observed";
  const meta = assertionKindMeta[kind];
  const KindIcon = meta.icon;
  const source = assertion.source || fallbackSource;
  const confidence = assertion.confidence || fallbackConfidence;

  return (
    <Card className="bg-white/62 shadow-none">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2">
          <KindIcon size={16} strokeWidth={1.75} className="mt-0.5 text-muted" />
          <div>
            <p className={assertion.retracted ? "text-sm text-muted line-through" : "text-sm font-medium text-ink"}>
              {assertion.label}
            </p>
            <p className="mt-1 text-xs text-muted">
              {meta.label} · {confidence} · {source}
            </p>
          </div>
        </div>
        {assertion.confirmed ? (
          <StatusLabel tone="paid">Confirmed</StatusLabel>
        ) : assertion.retracted ? (
          <StatusLabel tone="risk">Retracted</StatusLabel>
        ) : null}
      </div>
      {!assertion.confirmed && !assertion.retracted ? (
        <div className="mt-3 grid grid-cols-2 gap-2">
          <SecondaryButton onClick={onConfirm} icon={<Check size={15} strokeWidth={1.75} />} className="h-9 min-h-9 px-2">
            Confirm
          </SecondaryButton>
          <SecondaryButton onClick={onRetract} icon={<X size={15} strokeWidth={1.75} />} className="h-9 min-h-9 px-2">
            Retract
          </SecondaryButton>
        </div>
      ) : null}
    </Card>
  );
}

function AddWatchForm({
  defaultLabel,
  onCancel,
  onSubmit
}: {
  defaultLabel: string;
  onCancel: () => void;
  onSubmit: (input: AddWatchInput) => void;
}) {
  const [label, setLabel] = useState(defaultLabel);
  const [condition, setCondition] = useState("");
  const [dueInDays, setDueInDays] = useState("2");

  function submit() {
    const days = Number(dueInDays.replace(/[^\d]/g, "")) || 1;
    onSubmit({
      label: label.trim() || defaultLabel,
      condition: condition.trim(),
      dueInDays: days
    });
  }

  return (
    <Card className="bg-lilac shadow-none">
      <div className="space-y-3">
        <label className="block">
          <span className="text-xs text-muted">Watch</span>
          <input
            value={label}
            onChange={(event) => setLabel(event.target.value)}
            className="mt-2 h-11 w-full rounded-[18px] bg-white/62 px-3 text-sm text-ink outline-none focus:bg-white"
          />
        </label>
        <label className="block">
          <span className="text-xs text-muted">Condition</span>
          <input
            value={condition}
            onChange={(event) => setCondition(event.target.value)}
            placeholder="If no reply before the due date"
            className="mt-2 h-11 w-full rounded-[18px] bg-white/62 px-3 text-sm text-ink outline-none focus:bg-white"
          />
        </label>
        <label className="block">
          <span className="text-xs text-muted">Due in (days)</span>
          <input
            inputMode="numeric"
            value={dueInDays}
            onChange={(event) => setDueInDays(event.target.value)}
            className="mt-2 h-11 w-full rounded-[18px] bg-white/62 px-3 text-sm text-ink outline-none focus:bg-white"
          />
        </label>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <PrimaryButton onClick={submit} icon={<Plus size={15} strokeWidth={1.75} />} className="px-2">
          Add watch
        </PrimaryButton>
        <SecondaryButton onClick={onCancel} className="px-2">
          Cancel
        </SecondaryButton>
      </div>
    </Card>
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
      <SectionHeader title="Correct situation" subtitle="Fix AI fields before you trust the reminder." />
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
          Delete situation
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
