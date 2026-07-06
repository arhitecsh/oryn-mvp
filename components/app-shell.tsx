"use client";

import {
  BriefcaseBusiness,
  CalendarDays,
  CircleDollarSign,
  GalleryHorizontalEnd,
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
  { key: "people", label: "People", icon: UsersRound },
  { key: "portfolio", label: "Archive", icon: GalleryHorizontalEnd }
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
  onCapture,
  onMode,
  onTabChange
}: {
  activeTab: TabKey;
  children: ReactNode;
  isAgency?: boolean;
  mode: ModeKey;
  onAgency: () => void;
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
                {modeLabel[mode]}
              </button>
            </div>
          </div>
        </header>

        <main className="hide-scrollbar flex-1 overflow-y-auto px-4 py-4 pb-32">{children}</main>

        <CaptureButton onClick={onCapture} />
        {!isAgency ? <BottomNav activeTab={activeTab} onTabChange={onTabChange} /> : null}
      </div>
    </div>
  );
}

function CaptureButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="absolute bottom-[86px] right-4 z-30 flex h-[72px] w-[72px] items-center justify-center rounded-full bg-black shadow-[0_18px_44px_rgba(28,18,16,0.28)] active:scale-[0.97]"
      aria-label="Record"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[conic-gradient(from_120deg,#ff9b52,#ff5b62,#8f5dff,#ff9b52)] p-1">
        <span className="h-full w-full rounded-full bg-white" />
      </span>
    </button>
  );
}

function BottomNav({
  activeTab,
  onTabChange
}: {
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
}) {
  return (
    <nav className="absolute bottom-0 left-0 right-0 z-20 bg-paper/92 px-2 pb-[max(10px,env(safe-area-inset-bottom))] pt-2 backdrop-blur">
      <div className="grid grid-cols-5 gap-1">
        {navItems.map((item) => {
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
