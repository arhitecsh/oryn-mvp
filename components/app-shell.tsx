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
  { key: "today", label: "Radar", icon: CalendarDays },
  { key: "board", label: "Cards", icon: BriefcaseBusiness },
  { key: "money", label: "Money", icon: CircleDollarSign },
  { key: "people", label: "People", icon: UsersRound }
];

const modeLabel: Record<ModeKey, string> = {
  model: "Model",
  creator: "Creator",
  photographer: "Photo",
  stylist: "Stylist",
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
              <p className="font-serif text-2xl leading-none text-ink">Oryn</p>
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

        <main className="hide-scrollbar flex-1 overflow-y-auto px-4 py-4 pb-32">{children}</main>

        {!isAgency ? <BottomNav activeTab={activeTab} onCapture={onCapture} onTabChange={onTabChange} /> : null}
      </div>
    </div>
  );
}

function CaptureNavButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="group relative flex h-16 flex-col items-center justify-center gap-1 rounded-[22px] text-[10px] font-medium text-ink transition active:scale-[0.96]"
      aria-label="Open Capture"
    >
      <span className="absolute inset-x-1 top-1 h-14 rounded-full bg-[conic-gradient(from_140deg,rgba(255,155,82,0.42),rgba(143,93,255,0.34),rgba(122,216,202,0.38),rgba(255,155,82,0.42))] opacity-80 blur-md" />
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-black shadow-[0_16px_34px_rgba(28,18,16,0.32),0_0_30px_rgba(255,239,216,0.42)]">
        <span className="absolute inset-1 rounded-full bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.12),rgba(0,0,0,0)_45%)]" />
        <span className="h-3 w-3 rounded-full bg-white shadow-[0_0_18px_rgba(255,255,255,0.8)]" />
      </span>
      <span className="relative leading-none">Capture</span>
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
    <nav className="absolute bottom-0 left-0 right-0 z-20 bg-paper/94 px-2 pb-[max(10px,env(safe-area-inset-bottom))] pt-2 backdrop-blur">
      <div className="grid grid-cols-5 items-end gap-1">
        {orderedItems.map((item) => {
          if (item === "capture") {
            return <CaptureNavButton key="capture" onClick={onCapture} />;
          }

          const Icon = item.icon;
          const active = activeTab === item.key;

          return (
            <button
              key={item.key}
              onClick={() => onTabChange(item.key)}
              className={cn(
                "flex h-14 flex-col items-center justify-center gap-1 rounded-[20px] text-[11px] font-medium transition active:scale-[0.98]",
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
