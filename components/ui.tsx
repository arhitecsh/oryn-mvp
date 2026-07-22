"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { AlertCircle, ArrowRight, Check, Clock, Copy, DollarSign, UserRound } from "lucide-react";
import type { MoneyRecord, Person, PortfolioItem, WorkItem } from "@/lib/types";
import { linkedSituationId } from "@/lib/money-utils";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatCurrency(amount: number, currency = "$") {
  const symbol =
    currency === "EUR" ? "€" :
    currency === "RUB" ? "₽" :
    currency === "TL" ? "₺" :
    currency === "USD" ? "$" :
    currency;
  return `${symbol}${amount.toLocaleString("en-US")}`;
}

function getInitials(value: string) {
  return value
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function workCardTone(item: WorkItem) {
  if (item.paymentStatus === "Overdue") {
    return "bg-peach";
  }
  if (item.paymentStatus === "Paid" || item.status === "Paid" || item.status === "Done") {
    return "bg-mint";
  }
  if (item.status === "Waiting") {
    return "bg-sky";
  }
  if (item.status === "Option") {
    return "bg-lilac";
  }
  if (item.risks.length > 0 || item.missingFields.length > 0) {
    return "bg-peach";
  }
  return "bg-cream";
}

export function Card({
  children,
  className = "",
  onClick
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const Element = onClick ? "button" : "div";

  return (
    <Element
      onClick={onClick}
      className={cn(
        "w-full rounded-[26px] bg-white/72 p-4 text-left shadow-[0_14px_40px_rgba(70,48,28,0.07)] backdrop-blur transition",
        onClick && "active:scale-[0.99]",
        className
      )}
    >
      {children}
    </Element>
  );
}

export function StatusLabel({
  children,
  tone = "neutral",
  className = ""
}: {
  children: ReactNode;
  tone?: "neutral" | "risk" | "paid" | "open";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex min-h-6 items-center rounded-full px-3 text-[10px] font-semibold uppercase leading-none",
        tone === "neutral" && "bg-cream text-ink",
        tone === "risk" && "bg-peach text-ink",
        tone === "paid" && "bg-mint text-ink",
        tone === "open" && "bg-sky text-ink",
        className
      )}
    >
      {children}
    </span>
  );
}

export function SectionHeader({
  title,
  subtitle,
  action
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-3 flex items-end justify-between gap-3">
      <div>
        <h2 className="text-[15px] font-semibold text-ink">{title}</h2>
        {subtitle ? <p className="mt-1 text-xs text-muted">{subtitle}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon?: ReactNode;
};

export function PrimaryButton({ children, className = "", icon, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-paper shadow-[0_12px_28px_rgba(33,26,23,0.18)] transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40",
        className
      )}
      {...props}
    >
      {icon}
      <span>{children}</span>
    </button>
  );
}

export function SecondaryButton({ children, className = "", icon, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-mist px-5 text-sm font-medium text-ink transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40",
        className
      )}
      {...props}
    >
      {icon}
      <span>{children}</span>
    </button>
  );
}

export function ProgressBar({ value, className = "" }: { value: number; className?: string }) {
  const safeValue = Math.max(0, Math.min(100, value));

  return (
    <div className={cn("h-2.5 w-full overflow-hidden rounded-full bg-soft", className)}>
      <div
        className="h-full rounded-full bg-gradient-to-r from-mint via-sky to-lilac"
        style={{ width: `${safeValue}%` }}
      />
    </div>
  );
}

export function AIInsight({ children, title = "telltrack insight" }: { children: ReactNode; title?: string }) {
  return (
    <Card className="bg-lilac shadow-none">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/70">
          <Check size={15} strokeWidth={1.75} />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase text-ink">{title}</p>
          <p className="mt-1 text-sm leading-6 text-ink">{children}</p>
        </div>
      </div>
    </Card>
  );
}

export function MoneyStat({
  label,
  value,
  detail
}: {
  label: string;
  value: string;
  detail?: string;
}) {
  return (
    <Card className="bg-white/62 p-3 shadow-none">
      <p className="text-[11px] text-muted">{label}</p>
      <p className="mt-2 text-xl font-semibold text-ink">{value}</p>
      {detail ? <p className="mt-1 text-xs text-muted">{detail}</p> : null}
    </Card>
  );
}

export function WorkCard({ item, onClick }: { item: WorkItem; onClick?: () => void }) {
  const hasRisk = item.risks.length > 0 || item.paymentStatus === "Overdue";
  const hasMissing = item.missingFields.length > 0;

  return (
    <Card onClick={onClick} className={cn("p-4 shadow-none", workCardTone(item))}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[15px] font-semibold text-ink">{item.title}</p>
          <p className="mt-1 text-xs text-muted">
            {item.sourceChannel} · {item.client}
          </p>
        </div>
        <StatusLabel tone={hasRisk || hasMissing ? "risk" : "neutral"}>{item.status}</StatusLabel>
      </div>
      <div className="mt-4 grid grid-cols-[1fr_auto] gap-3 text-sm">
        <div>
          <p className="text-muted">
            {item.date} · {item.time}
          </p>
          <p className="mt-1 text-ink">{item.nextActions[0] || "No next action"}</p>
        </div>
        <div className="text-right">
          <p className="font-semibold text-ink">{item.gross ? formatCurrency(item.gross, item.currency) : item.rate}</p>
          {hasRisk || hasMissing ? (
            <p className="mt-1 inline-flex items-center gap-1 text-xs text-ink">
              <AlertCircle size={12} /> {hasMissing ? `${item.missingFields.length} missing` : "Risk"}
            </p>
          ) : null}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3 pt-3">
        <p className="text-xs text-muted">{item.confidence} confidence</p>
        <p className="truncate text-xs text-muted">{item.type}</p>
      </div>
    </Card>
  );
}

export function PersonCard({
  person,
  onClick,
  situationCount
}: {
  person: Person;
  onClick?: () => void;
  situationCount?: number;
}) {
  const status = person.status.toLowerCase();
  const tone = status.includes("overdue")
    ? "risk"
    : status.includes("waiting") || status.includes("option")
      ? "open"
      : status.includes("done")
        ? "paid"
        : "neutral";

  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-[26px] bg-transparent p-2 text-left transition active:bg-mist"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-peach via-rose to-lilac text-sm font-semibold text-ink">
        {getInitials(person.name) || <UserRound size={18} strokeWidth={1.75} />}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[15px] font-semibold text-ink">{person.name}</p>
            <p className="mt-1 truncate text-xs text-muted">
              {person.role} · {person.company}
            </p>
          </div>
          <StatusLabel tone={tone}>{person.status}</StatusLabel>
        </div>
        <p className="mt-1 text-sm text-ink">{person.openLoops}</p>
        <p className="mt-1 text-xs text-muted">
          {typeof situationCount === "number" ? `${situationCount} situation${situationCount === 1 ? "" : "s"} · ` : ""}
          {person.lastInteraction} · {person.moneyConnected}
        </p>
      </div>
    </button>
  );
}

export function PortfolioCard({ item }: { item: PortfolioItem }) {
  return (
    <Card className="bg-mist p-4 shadow-none">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[15px] font-semibold text-ink">{item.title}</p>
          <p className="mt-1 text-xs text-muted">
            {item.type} · {item.date}
          </p>
        </div>
        <StatusLabel tone={item.selected ? "paid" : "open"}>{item.selected ? "Selected" : "Private"}</StatusLabel>
      </div>
    </Card>
  );
}

export function MoneyRecordRow({
  onMarkPaid,
  onOpenWork,
  record
}: {
  onMarkPaid?: (record: MoneyRecord) => void;
  onOpenWork?: (workId: string) => void;
  record: MoneyRecord;
}) {
  const isRisk = record.status === "Overdue";
  const targetId = linkedSituationId(record);
  const linked = Boolean(targetId && onOpenWork);
  const Element = linked ? "button" : "div";

  return (
    <Element
      onClick={() => {
        if (targetId) {
          onOpenWork?.(targetId);
        }
      }}
      className="mb-2 flex w-full items-center justify-between gap-3 rounded-[20px] bg-white/58 px-4 py-3 text-left last:mb-0 active:scale-[0.99]"
    >
      <div>
        <p className="text-sm font-medium text-ink">{record.label}</p>
        <p className="mt-1 text-xs text-muted">{linked ? `${record.detail} · Open work` : record.detail}</p>
      </div>
      <div className="text-right">
        <p className="text-sm font-semibold text-ink">{formatCurrency(record.amount, record.currency)}</p>
        <StatusLabel tone={isRisk ? "risk" : "neutral"}>{record.status}</StatusLabel>
        {onMarkPaid && record.status !== "Paid" ? (
          <button
            onClick={(event) => {
              event.stopPropagation();
              onMarkPaid(record);
            }}
            className="mt-2 rounded-full bg-mint px-2 py-1 text-[11px] font-medium text-ink active:scale-[0.98]"
          >
            Mark paid
          </button>
        ) : null}
      </div>
    </Element>
  );
}

export function StatLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-[18px] px-3 py-3 odd:bg-white/48">
      <span className="text-sm text-muted">{label}</span>
      <span className="text-right text-sm font-medium text-ink">{value}</span>
    </div>
  );
}

export function ActionRow({ label, detail }: { label: string; detail: string }) {
  return (
    <div className="mb-2 flex items-start gap-3 rounded-[20px] bg-white/58 px-3 py-3 last:mb-0">
      <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky">
        <Clock size={13} strokeWidth={1.75} />
      </div>
      <div>
        <p className="text-sm font-medium text-ink">{label}</p>
        <p className="mt-1 text-xs text-muted">{detail}</p>
      </div>
    </div>
  );
}

export function MiniCommand({
  label,
  value,
  icon
}: {
  label: string;
  value: string;
  icon?: "copy" | "money" | "arrow";
}) {
  const Icon = icon === "copy" ? Copy : icon === "money" ? DollarSign : ArrowRight;

  return (
    <div className="flex items-center justify-between gap-3 rounded-[20px] bg-white/58 px-3 py-3">
      <div>
        <p className="text-xs text-muted">{label}</p>
        <p className="mt-1 text-sm font-medium text-ink">{value}</p>
      </div>
      <Icon size={16} strokeWidth={1.75} />
    </div>
  );
}
