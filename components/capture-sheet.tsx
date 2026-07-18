"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Clipboard, ImageUp, MessageCircleQuestion, Mic, X } from "lucide-react";
import type { CaptureContext, CapturePayload, CaptureResult, CaptureTab, DraftFieldId, DraftSituation } from "@/lib/types";
import { parseCaptureToDraftSituation } from "@/lib/capture-adapter";
import { cn, PrimaryButton, SecondaryButton } from "./ui";

const tabs: { label: CaptureTab; displayLabel: string; icon: typeof Mic }[] = [
  { label: "Speak", displayLabel: "Speak", icon: Mic },
  { label: "Paste", displayLabel: "Text", icon: Clipboard },
  { label: "Screenshot", displayLabel: "Screenshot", icon: ImageUp },
  { label: "Ask", displayLabel: "Ask", icon: MessageCircleQuestion }
];

function captureSourceLabel(tab: CaptureTab) {
  return tab === "Paste" ? "Text" : tab;
}

export function CaptureSheet({
  context,
  initialText,
  initialTab,
  open,
  onClose,
  onConfirm
}: {
  context: CaptureContext;
  initialText?: string;
  initialTab: CaptureTab;
  open: boolean;
  onClose: () => void;
  onConfirm: (context: CaptureContext, payload: CapturePayload, draft?: DraftSituation) => CaptureResult;
}) {
  const [activeTab, setActiveTab] = useState<CaptureTab>(initialTab);
  const [input, setInput] = useState("");
  const [processed, setProcessed] = useState(false);
  const [result, setResult] = useState<CaptureResult | null>(null);
  const [draft, setDraft] = useState<DraftSituation | null>(null);
  const [aiProcessing, setAiProcessing] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const submittingRef = useRef(false);

  useEffect(() => {
    if (open) {
      setActiveTab(initialTab);
      setProcessed(false);
      setResult(null);
      setDraft(null);
      submittingRef.current = false;
      setInput(
        initialText ||
          (context === "money"
          ? "Add 500 dollars cash and remind me Studio Loop owes 840."
          : context === "work"
            ? "Brand asks for one Reel next week. Budget around 500, usage and posting date not clear."
            : "")
      );
    }
  }, [context, initialTab, initialText, open]);

  if (!open) {
    return null;
  }

  const previewText =
    input.trim() ||
    (activeTab === "Speak"
      ? "Northline confirmed three days, 420 per day, call time still missing, remind me to ask usage tomorrow."
      : activeTab === "Screenshot"
        ? "Screenshot from client. Oryn will create a draft card from the visible work details."
        : "New work message captured.");

  const previewLines =
    context === "money"
      ? [
          "Save money movement from this input.",
          "Create or update a payment row.",
          "Add payment follow-up when money is owed."
        ]
      : [
          `Source: ${captureSourceLabel(activeTab)}.`,
          "Create editable job card.",
          "Mark missing fields for manual check.",
          "Add next action and follow-up."
        ];

  const draftEnabled = context !== "money" && activeTab !== "Ask";

  async function startPreview() {
    if (draftEnabled) {
      // Try AI processing first
      if (context !== "money" && activeTab !== "Ask") {
        setAiProcessing(true);
        setAiError(null);
        
        try {
          const response = await fetch('/api/ai-capture', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              text: previewText,
              context,
              tab: activeTab
            })
          });
          
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          
          const aiResult = await response.json();
          
          // Create draft from AI result
          setDraft({
            ...aiResult,
            edited: false
          });
        } catch (error) {
          console.error('AI processing error:', error);
          setAiError('AI processing failed. Using local parser.');
          // Fallback to local parser
          setDraft(parseCaptureToDraftSituation({ tab: activeTab, text: previewText }, context));
        } finally {
          setAiProcessing(false);
        }
      } else {
        setDraft(parseCaptureToDraftSituation({ tab: activeTab, text: previewText }, context));
      }
    }
    setProcessed(true);
  }

  function updateDraftField(id: DraftFieldId, value: string) {
    setDraft((current) => {
      if (!current) {
        return current;
      }

      return {
        ...current,
        edited: true,
        fields: current.fields.map((field) =>
          field.id === id ? { ...field, value, kind: "user_confirmed", missing: !value.trim() } : field
        )
      };
    });
  }

  function handleConfirm() {
    if (submittingRef.current) {
      return;
    }

    submittingRef.current = true;
    const nextResult = onConfirm(
      context,
      {
        tab: activeTab,
        text: previewText
      },
      draft || undefined
    );
    setResult(nextResult);

    if (nextResult.close) {
      onClose();
      return;
    }

    submittingRef.current = false;
    setProcessed(false);
  }

  return (
    <div className="absolute inset-0 z-50 flex items-end bg-ink/20 backdrop-blur-sm">
      <button className="absolute inset-0 cursor-default" onClick={onClose} aria-label="Close capture" />
      <section className="relative max-h-[88%] w-full overflow-hidden rounded-t-[36px] bg-paper shadow-[0_-24px_70px_rgba(70,48,28,0.16)]">
        <div className="flex items-center justify-between px-4 py-4">
          <div>
            <p className="text-xs font-semibold uppercase text-muted">Capture</p>
            <h2 className="mt-1 text-xl font-semibold text-ink">Turn one message into a job card.</h2>
          </div>
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-mist active:scale-[0.98]"
            aria-label="Close"
          >
            <X size={18} strokeWidth={1.75} />
          </button>
        </div>

        <div className="hide-scrollbar max-h-[calc(88svh-88px)] overflow-y-auto p-4 pb-6">
          <div className="grid grid-cols-4 gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.label;

              return (
                <button
                  key={tab.label}
                  onClick={() => {
                    setActiveTab(tab.label);
                    setProcessed(false);
                    setResult(null);
                    setDraft(null);
                  }}
                  className={cn(
                    "flex min-h-16 flex-col items-center justify-center gap-1 rounded-[22px] text-xs font-medium transition active:scale-[0.98]",
                    active ? "bg-cream text-ink shadow-[0_8px_18px_rgba(70,48,28,0.07)]" : "bg-mist text-muted"
                  )}
                >
                  <Icon size={18} strokeWidth={1.75} />
                  {tab.displayLabel}
                </button>
              );
            })}
          </div>

          <div className="mt-4 rounded-[26px] bg-white/68 p-4">
            {activeTab === "Speak" ? (
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-mist px-3 py-1.5 text-xs font-medium uppercase text-ink">
                  <span className="h-2 w-2 rounded-full bg-ink" />
                  Recording simulated
                </div>
                <p className="mt-4 text-sm leading-6 text-ink">
                  “Northline confirmed three days, 420 per day, call time still missing, remind me to
                  ask usage tomorrow.”
                </p>
                <p className="mt-4 rounded-[20px] bg-aqua p-3 text-xs leading-5 text-muted">
                  Oryn does not need full inbox access. Start with one work-only message.
                </p>
              </div>
            ) : null}

            {activeTab === "Paste" ? (
              <label className="block">
                <span className="text-xs font-medium text-muted">Paste or type a work message</span>
                <textarea
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Paste or type a work message"
                  className="mt-2 min-h-32 w-full resize-none rounded-[22px] bg-mist p-3 text-sm leading-6 text-ink outline-none focus:bg-white"
                />
              </label>
            ) : null}

            {activeTab === "Screenshot" ? (
              <div className="rounded-[24px] bg-sky p-4">
                <div className="flex min-h-32 flex-col items-center justify-center text-center">
                  <ImageUp size={24} strokeWidth={1.5} />
                  <p className="mt-3 text-sm font-medium text-ink">Fake upload area</p>
                  <p className="mt-1 text-xs leading-5 text-muted">
                    Drop a screenshot from WhatsApp, Instagram, email or notes. Oryn will parse
                    only the work details you choose to share.
                  </p>
                </div>
                <textarea
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Describe what is visible in the screenshot for this MVP."
                  className="mt-3 min-h-24 w-full resize-none rounded-[22px] bg-white/68 p-3 text-sm leading-6 text-ink outline-none focus:bg-white"
                />
              </div>
            ) : null}

            {activeTab === "Ask" ? (
              <label className="block">
                <span className="text-xs font-medium text-muted">Ask Oryn</span>
                <input
                  value={input || "What is my main risk today?"}
                  onChange={(event) => setInput(event.target.value)}
                  className="mt-2 h-12 w-full rounded-full bg-mist px-4 text-sm text-ink outline-none focus:bg-white"
                />
              </label>
            ) : null}

            {aiProcessing && (
              <div className="mt-4 rounded-[24px] bg-lilac p-4">
                <p className="text-sm font-semibold text-ink">AI Processing...</p>
                <p className="mt-2 text-sm text-muted">Analyzing your message with AI...</p>
              </div>
            )}

            {aiError && (
              <div className="mt-4 rounded-[24px] bg-peach p-4">
                <p className="text-sm font-semibold text-ink">AI Error</p>
                <p className="mt-2 text-sm text-muted">{aiError}</p>
                <p className="mt-1 text-xs text-muted">Using fallback parser instead.</p>
              </div>
            )}
          </div>

          {processed && draft ? (
            <div className="mt-4 rounded-[24px] bg-lilac p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-ink">Oryn understood:</p>
                <span
                  className={cn(
                    "rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase",
                    draft.confidence === "High" ? "bg-mint text-ink" : draft.confidence === "Medium" ? "bg-cream text-ink" : "bg-peach text-ink"
                  )}
                >
                  {draft.confidence} confidence
                </span>
              </div>

              <div className="mt-3 space-y-2">
                {draft.fields.map((field) => (
                  <label key={field.id} className="flex items-center gap-2">
                    <span className="w-14 shrink-0 text-xs font-medium text-muted">{field.label}</span>
                    <input
                      value={field.value}
                      onChange={(event) => updateDraftField(field.id, event.target.value)}
                      placeholder={field.missing ? `${field.label} missing` : field.label}
                      className={cn(
                        "h-9 w-full rounded-full px-3 text-sm text-ink outline-none focus:bg-white",
                        field.missing ? "bg-peach/60 placeholder:text-ink/50" : "bg-white/68"
                      )}
                    />
                    <span className="w-20 shrink-0 text-right text-[10px] font-medium uppercase text-muted">
                      {field.kind === "user_confirmed" ? "Corrected" : field.kind === "observed" ? "From message" : "Guess"}
                    </span>
                  </label>
                ))}
              </div>

              <p className="mt-3 rounded-[18px] bg-white/55 p-3 text-xs leading-5 text-muted">
                Source ({captureSourceLabel(draft.sourceTab)}): “{draft.rawText.length > 140 ? `${draft.rawText.slice(0, 140)}…` : draft.rawText}”
              </p>
            </div>
          ) : null}

          {processed && !draft ? (
            <div className="mt-4 rounded-[24px] bg-lilac p-4">
              <p className="text-sm font-semibold text-ink">Oryn understood:</p>
              <ol className="mt-3 space-y-2">
                {previewLines.map((line, index) => (
                  <li key={line} className="flex gap-3 text-sm leading-6 text-ink">
                    <span className="text-muted">{index + 1}.</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}

          {result ? (
            <div className={cn("mt-4 flex items-start gap-3 rounded-[24px] p-4", result.tone === "error" ? "bg-peach" : "bg-mint")}>
              <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/72">
                <Check size={14} strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">{result.tone === "error" ? "Check input" : "Updated"}</p>
                <p className="mt-1 text-sm leading-6 text-muted">{result.message}</p>
              </div>
            </div>
          ) : null}

          <div className="mt-5 grid grid-cols-3 gap-2">
            {processed ? (
              <>
                <PrimaryButton onClick={handleConfirm} className="col-span-1 px-2">
                  Confirm
                </PrimaryButton>
                <SecondaryButton
                  onClick={() => {
                    setProcessed(false);
                    setDraft(null);
                  }}
                  className="col-span-1 px-2"
                >
                  Edit text
                </SecondaryButton>
                <SecondaryButton onClick={onClose} className="col-span-1 px-2">
                  Cancel
                </SecondaryButton>
              </>
            ) : (
              <>
                <PrimaryButton onClick={startPreview} className="col-span-2">
                  Create job card
                </PrimaryButton>
                <SecondaryButton onClick={onClose}>Close</SecondaryButton>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
