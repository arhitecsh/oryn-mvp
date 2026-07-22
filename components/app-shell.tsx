"use client";

import {
  BriefcaseBusiness,
  CalendarDays,
  CircleDollarSign,
  Settings2,
  UsersRound
} from "lucide-react";
import type { ReactNode } from "react";
import type { ModeKey, TabKey } from "@/lib/types";
import { cn } from "./ui";

const navItems: { key: TabKey; label: string; icon: typeof CalendarDays }[] = [
  { key: "today", label: "Today", icon: CalendarDays },
  { key: "board", label: "Work", icon: BriefcaseBusiness },
  { key: "money", label: "Money", icon: CircleDollarSign },
  { key: "people", label: "People", icon: UsersRound }
];

const modeLabel: Record<ModeKey, string> = {
  general: "Work context",
  model: "Model",
  creator: "Creator",
  photographer: "Photo",
  stylist: "Stylist",
  agent: "Agent",
  freelancer: "Freelance",
  team: "Team"
};

export function AppShell({
  activeTab,
  children,
  isAgency,
  mode,
  modeSummary,
  onCapture,
  onMode,
  onTabChange
}: {
  activeTab: TabKey;
  children: ReactNode;
  isAgency?: boolean;
  mode: ModeKey;
  modeSummary: string;
  onCapture: () => void;
  onMode: () => void;
  onTabChange: (tab: TabKey) => void;
}) {
  return (
    <div className="min-h-[100svh] bg-paper text-ink md:flex md:items-center md:justify-center md:bg-[#f8f0e7] md:p-4">
      <div className="relative flex h-[100svh] w-full flex-col overflow-hidden bg-paper md:h-[860px] md:max-h-[calc(100vh-32px)] md:max-w-[430px] md:rounded-[42px] md:shadow-[0_30px_90px_rgba(94,66,38,0.12)]">
        <header className="shrink-0 bg-paper/90 px-4 pb-3 pt-[max(14px,env(safe-area-inset-top))] backdrop-blur">
          <div className="flex items-center justify-between gap-3">
            <button
              onClick={() => onTabChange("today")}
              className="rounded-full px-2 py-1 text-left active:bg-mist"
              aria-label="Go to Today"
            >
              <p className="font-serif text-2xl leading-none text-ink">telltrack</p>
            </button>
            <div className="flex items-center gap-2">
              <span className="hidden rounded-full bg-mint px-3 py-2 text-xs font-medium text-muted sm:inline-flex">
                Work-only
              </span>
              <button
                onClick={onMode}
                className="inline-flex h-9 items-center gap-2 rounded-full bg-mist px-3 text-xs font-medium text-ink active:scale-[0.98]"
              >
                <Settings2 size={14} strokeWidth={1.75} />
                {modeSummary || modeLabel[mode]}
              </button>
            </div>
          </div>
        </header>

        <main className="hide-scrollbar flex-1 overflow-y-auto px-4 py-4 pb-28">{children}</main>

        {!isAgency ? <BottomNav activeTab={activeTab} onCapture={onCapture} onTabChange={onTabChange} /> : null}
      </div>
    </div>
  );
}

function CaptureNavButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="absolute left-1/2 top-[-32px] z-10 flex w-24 -translate-x-1/2 flex-col items-center text-[10px] font-medium text-ink transition active:translate-y-px active:scale-[0.96]"
      aria-label="Open Capture"
    >
      <span className="pointer-events-none absolute top-[-5px] h-[84px] w-[84px] rounded-full bg-[conic-gradient(from_145deg,rgba(255,93,72,0.28),rgba(139,92,246,0.24),rgba(255,160,72,0.3),rgba(255,93,72,0.28))] opacity-80 blur-md" />
      <span className="relative flex aspect-square h-[74px] w-[74px] shrink-0 items-center justify-center rounded-full bg-[conic-gradient(from_150deg,rgba(255,95,77,0.88),rgba(122,83,245,0.82),rgba(255,168,76,0.9),rgba(255,95,77,0.88))] p-[2px] shadow-[0_14px_30px_rgba(28,18,16,0.34),0_0_18px_rgba(255,151,83,0.18)]">
        <span className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#050303] shadow-[inset_0_2px_10px_rgba(255,255,255,0.12),inset_0_-12px_22px_rgba(0,0,0,0.72)]">
          <span className="absolute inset-[7px] rounded-full bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.16),rgba(255,255,255,0.05)_24%,rgba(0,0,0,0)_58%)]" />
          <span className="absolute inset-[13px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0)_42%,rgba(255,112,80,0.16)_58%,rgba(136,91,246,0.12)_72%,rgba(0,0,0,0)_100%)]" />
          <span className="relative h-4 w-4 rounded-full bg-white shadow-[0_0_16px_rgba(255,255,255,0.92),0_0_30px_rgba(255,238,216,0.55)]" />
        </span>
      </span>
    </button>
  );
}

function BottomNav({
  activeTab,
  onCapture,
  onTabChange
}: {
  activeTab: TabKey;
  onCapture: () => void;
  onTabChange: (tab: TabKey) => void;
}) {
  const orderedItems = [
    navItems[0],
    navItems[1],
    "capture" as const,
    navItems[2],
    navItems[3]
  ];

  return (
    <nav className="absolute bottom-0 left-0 right-0 z-20 overflow-visible bg-paper/90 px-2 pb-[max(6px,env(safe-area-inset-bottom))] pt-1 backdrop-blur">
      <span className="pointer-events-none absolute left-1/2 top-[-12px] h-12 w-20 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,239,216,0.42),rgba(255,157,88,0.12)_45%,rgba(255,255,255,0)_74%)] blur-md" />
      <CaptureNavButton onClick={onCapture} />
      <div className="relative grid grid-cols-5 items-end gap-1">
        {orderedItems.map((item) => {
          if (item === "capture") {
            return <div key="capture" className="h-12" aria-hidden />;
          }

          const Icon = item.icon;
          const active = activeTab === item.key;

          return (
            <button
              key={item.key}
              onClick={() => onTabChange(item.key)}
              className={cn(
                "flex h-12 flex-col items-center justify-center gap-1 rounded-[18px] text-[11px] font-medium transition active:scale-[0.98]",
                active ? "bg-cream text-ink" : "text-muted"
              )}
              aria-current={active ? "page" : undefined}
            >
              <Icon size={18} strokeWidth={active ? 2 : 1.55} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
