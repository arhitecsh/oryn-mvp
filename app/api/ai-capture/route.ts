import { NextResponse } from "next/server";
import { processCaptureDraft } from "@/lib/ai-capture-api";
import { CaptureRequestSchema } from "@/lib/state-contract-schemas";
import { validateAIResponse } from "@/lib/zod-schemas";

function validationError(requestId: string, message: string, status = 400) {
  return NextResponse.json(
    {
      code: "VALIDATION_ERROR",
      message,
      retryable: false,
      requestId
    },
    { status }
  );
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return validationError("capture-invalid-json", "Request body must be valid JSON.");
  }

  const parsed = CaptureRequestSchema.safeParse(body);
  if (!parsed.success) {
    const requestId = typeof body === "object" && body && "clientRequestId" in body
      ? String(body.clientRequestId)
      : "capture-invalid-request";
    return validationError(requestId, "Capture request is invalid.");
  }

  const draft = processCaptureDraft(parsed.data);
  const validated = validateAIResponse(draft);
  if (!validated.success) {
    return NextResponse.json(
      {
        code: "INTERNAL_ERROR",
        message: "Capture result failed schema validation.",
        retryable: true,
        requestId: parsed.data.clientRequestId
      },
      { status: 500 }
    );
  }

  return NextResponse.json(validated.data, {
    headers: {
      "X-Client-Request-Id": parsed.data.clientRequestId,
      "X-Extraction-Mode": "deterministic-fallback"
    }
  });
}
