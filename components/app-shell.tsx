"use client";

import {
  Bell,
  BriefcaseBusiness,
  CalendarDays,
  CircleDollarSign,
  UsersRound
} from "lucide-react";
import { useState, type ReactNode } from "react";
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
  hideNav,
  isAgency,
  mode,
  modeSummary,
  onCapture,
  onMode,
  onTabChange
}: {
  activeTab: TabKey;
  children: ReactNode;
  hideNav?: boolean;
  isAgency?: boolean;
  mode: ModeKey;
  modeSummary: string;
  onCapture: () => void;
  onMode: () => void;
  onTabChange: (tab: TabKey) => void;
}) {
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setHeaderScrolled(e.currentTarget.scrollTop > 8);
  };

  return (
    <div className="min-h-[100svh] bg-[#dfe1df] text-ink md:flex md:items-center md:justify-center md:p-4">
      <div className="glass-shell relative isolate flex h-[100svh] w-full flex-col overflow-hidden md:h-[860px] md:max-h-[calc(100vh-32px)] md:max-w-[430px] md:rounded-[46px] md:border md:border-white/80 md:shadow-[0_34px_100px_rgba(27,34,38,0.18)]">
        <div className={cn("top-header-backdrop", headerScrolled && "top-header-backdrop--scrolled")} aria-hidden />
        <header className="sticky top-0 z-20 shrink-0 px-6 pb-5 pt-[max(36px,env(safe-area-inset-top))]">
          <div className="flex items-center justify-between gap-3">
            <button
              onClick={() => onTabChange("today")}
              className="group inline-flex min-h-11 items-center gap-2.5 rounded-full pr-3 text-left active:opacity-70"
              aria-label="Go to Today"
            >
              <span className="relative h-6 w-[58px]" aria-hidden>
                <span className="absolute left-0 top-[7px] h-[13px] w-[14px] rounded-tl-[11px] border-l-[1.5px] border-t-[1.5px] border-[#183547]" />
                <span className="absolute left-[13px] top-[7px] h-[1.5px] w-[37px] rounded-full bg-[#183547]" />
                <span className="absolute right-0 top-[2.75px] h-2.5 w-2.5 rounded-full bg-[#183547] shadow-[0_0_0_3px_rgba(255,255,255,0.48)]" />
              </span>
              <p className="text-[27px] font-semibold leading-none text-ink">telltrack</p>
            </button>
            <button
              onClick={onMode}
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-ink transition hover:animate-wobble active:scale-[0.94]"
              aria-label={`Open work modes: ${modeSummary || modeLabel[mode]}`}
            >
              <Bell size={19} strokeWidth={1.55} />
              <span className="absolute right-[7px] top-[6px] h-1.5 w-1.5 rounded-full bg-[#785ce4] ring-2 ring-paper" />
            </button>
          </div>
        </header>

        <main onScroll={handleScroll} className="hide-scrollbar relative z-10 min-h-0 flex-1 overflow-y-auto px-6 pb-40 pt-1">{children}</main>

        {!isAgency && !hideNav ? <div className="bottom-dock-backdrop" aria-hidden /> : null}
        {!isAgency && !hideNav ? <BottomNav activeTab={activeTab} onCapture={onCapture} onTabChange={onTabChange} /> : null}
        <div className="screen-edge-blur" aria-hidden />
      </div>
    </div>
  );
}

function CaptureNavButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="relative z-10 mx-auto flex h-[72px] w-[72px] items-center justify-center rounded-full transition active:translate-y-px active:scale-[0.96]"
      aria-label="Open Capture"
    >
      <span className="pointer-events-none absolute inset-[-15px] animate-pulse-btn rounded-full blur-[9px]" />
      <span className="relative flex h-[70px] w-[70px] items-center justify-center overflow-hidden rounded-full border border-white/45 bg-[radial-gradient(circle_at_45%_34%,#34363c_0%,#111217_27%,#030306_68%,#000_100%)] shadow-[0_14px_28px_rgba(17,19,24,0.3),inset_0_2px_8px_rgba(255,255,255,0.15),inset_0_-14px_22px_rgba(0,0,0,0.82)]">
        <span className="absolute left-[20%] top-[12%] h-[20%] w-[42%] rotate-[-20deg] rounded-full bg-white/14 blur-md" />
        <span className="relative h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,1),0_0_24px_rgba(255,255,255,0.72)]" />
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
  return (
    <nav className="absolute bottom-[max(16px,env(safe-area-inset-bottom))] left-0 right-0 z-20 h-[72px] px-5">
      <div className="grid h-[72px] grid-cols-[minmax(0,1fr)_72px_minmax(0,1fr)] items-center">
        <NavGroup align="start" items={navItems.slice(0, 2)} activeTab={activeTab} onTabChange={onTabChange} />
        <CaptureNavButton onClick={onCapture} />
        <NavGroup align="end" items={navItems.slice(2)} activeTab={activeTab} onTabChange={onTabChange} />
      </div>
    </nav>
  );
}

function NavGroup({
  activeTab,
  align,
  items,
  onTabChange
}: {
  activeTab: TabKey;
  align: "start" | "end";
  items: typeof navItems;
  onTabChange: (tab: TabKey) => void;
}) {
  return (
    <div
      className={cn(
        "glass-pill flex h-[55px] w-[85%] min-w-0 items-center justify-around rounded-[25px] px-1",
        align === "start" ? "justify-self-start" : "justify-self-end"
      )}
    >
      {items.map((item) => {
        const Icon = item.icon;
        const active = activeTab === item.key;

        return (
          <button
            key={item.key}
            onClick={() => onTabChange(item.key)}
            className={cn(
              "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition focus-visible:outline-none active:scale-[0.94]",
              active ? "bg-white/72 shadow-[0_2px_8px_rgba(17,24,32,0.06)] text-ink" : "text-muted"
            )}
            aria-label={item.label}
            aria-current={active ? "page" : undefined}
          >
            <Icon size={19} strokeWidth={active ? 2 : 1.55} />
            {active ? <span className="absolute bottom-0.5 h-1 w-1 rounded-full bg-[#5cae72]" /> : null}
          </button>
        );
      })}
    </div>
  );
}
