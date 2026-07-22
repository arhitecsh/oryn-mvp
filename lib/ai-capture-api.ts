import { parseCaptureToDraftSituation } from "./capture-adapter";
import type { CaptureContext, CaptureTab, DraftSituation } from "./types";

export interface CaptureDraftInput {
  context: CaptureContext;
  tab: CaptureTab;
  text: string;
}

/**
 * Transitional extraction boundary. A model provider can replace this function
 * without changing the Capture UI or the canonical persistence contract.
 */
export function processCaptureDraft(input: CaptureDraftInput): DraftSituation {
  return parseCaptureToDraftSituation(
    {
      tab: input.tab,
      text: input.text
    },
    input.context
  );
}
