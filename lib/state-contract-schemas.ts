import { z } from "zod";
import { STATE_SCHEMA_VERSION } from "./state-contracts";

const confidenceSchema = z.enum(["High", "Medium", "Low"]);
const sourceReferenceSchema = z.object({
  artifactId: z.string().min(1),
  quote: z.string().optional(),
  start: z.number().int().nonnegative().optional(),
  end: z.number().int().nonnegative().optional()
});

export const V1ArtifactSchema = z.object({
  schemaVersion: z.literal(STATE_SCHEMA_VERSION),
  id: z.string().min(1),
  ownerId: z.string().min(1),
  kind: z.enum(["text", "screenshot", "voice", "file"]),
  rawContent: z.string(),
  sourceChannel: z.string().min(1),
  context: z.enum(["general", "money", "work"]),
  createdAt: z.string().datetime()
});

export const V1AssertionSchema = z.object({
  schemaVersion: z.literal(STATE_SCHEMA_VERSION),
  id: z.string().min(1),
  ownerId: z.string().min(1),
  situationId: z.string().min(1),
  field: z.string().min(1),
  value: z.union([z.string(), z.number(), z.boolean(), z.null()]),
  epistemicStatus: z.enum(["observed", "inferred", "user_confirmed"]),
  lifecycleStatus: z.enum(["active", "retracted", "superseded"]),
  confidence: confidenceSchema,
  sources: z.array(sourceReferenceSchema),
  createdAt: z.string().datetime(),
  confirmedAt: z.string().datetime().optional()
});

export const V1SituationSchema = z.object({
  schemaVersion: z.literal(STATE_SCHEMA_VERSION),
  id: z.string().min(1),
  ownerId: z.string().min(1),
  professionType: z.enum(["unknown", "model", "photographer", "creator", "stylist", "agent_manager", "freelancer"]),
  professionPackId: z.string().min(1).optional(),
  title: z.string().min(1),
  kind: z.string().min(1),
  status: z.enum(["new", "waiting", "option", "confirmed", "done", "paid", "archived"]),
  clientName: z.string(),
  primaryPersonId: z.string().min(1).optional(),
  scheduleLabel: z.string(),
  timeLabel: z.string(),
  location: z.string(),
  usage: z.string(),
  riskLabels: z.array(z.string()),
  missingFields: z.array(z.string()),
  nextActions: z.array(z.string()),
  sourceArtifactIds: z.array(z.string().min(1)),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime()
});

export const V1PersonSchema = z.object({
  schemaVersion: z.literal(STATE_SCHEMA_VERSION),
  id: z.string().min(1),
  ownerId: z.string().min(1),
  name: z.string().min(1),
  role: z.string(),
  organization: z.string(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime()
});

export const V1MoneyRecordSchema = z.object({
  schemaVersion: z.literal(STATE_SCHEMA_VERSION),
  id: z.string().min(1),
  ownerId: z.string().min(1),
  situationId: z.string().min(1),
  label: z.string(),
  amount: z.number().nonnegative(),
  currency: z.string().min(3),
  kind: z.enum(["expected", "invoiced", "received", "overdue", "expense"]),
  status: z.enum(["expected", "pending", "overdue", "paid", "upcoming"]),
  detail: z.string(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime()
});

export const V1TrackSchema = z.object({
  schemaVersion: z.literal(STATE_SCHEMA_VERSION),
  id: z.string().min(1),
  ownerId: z.string().min(1),
  situationId: z.string().min(1),
  label: z.string().min(1),
  condition: z.string().min(1),
  dueAt: z.string().datetime(),
  status: z.enum(["draft", "active", "paused", "resolved", "cancelled"]),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  resolvedAt: z.string().datetime().optional()
});

export const V1EventSchema = z.object({
  schemaVersion: z.literal(STATE_SCHEMA_VERSION),
  id: z.string().min(1),
  ownerId: z.string().min(1),
  situationId: z.string().min(1),
  kind: z.enum(["created", "assertion_confirmed", "assertion_retracted", "track_added", "action_approved", "marked_paid"]),
  label: z.string(),
  occurredAt: z.string().datetime()
});

export const V1StateBundleSchema = z.object({
  artifact: V1ArtifactSchema.optional(),
  situation: V1SituationSchema,
  assertions: z.array(V1AssertionSchema),
  moneyRecords: z.array(V1MoneyRecordSchema),
  tracks: z.array(V1TrackSchema),
  events: z.array(V1EventSchema)
});

export const CaptureRequestSchema = z.object({
  text: z.string().trim().min(3),
  tab: z.enum(["Speak", "Paste", "Screenshot", "Ask"]),
  context: z.enum(["general", "money", "work"]),
  professionType: V1SituationSchema.shape.professionType.default("unknown"),
  clientRequestId: z.string().min(1)
});

export const CaptureResponseSchema = z.object({
  clientRequestId: z.string().min(1),
  bundle: V1StateBundleSchema,
  warnings: z.array(z.string()).default([])
});

export const SituationUpsertRequestSchema = z.object({
  clientRequestId: z.string().min(1),
  situation: V1SituationSchema,
  assertions: z.array(V1AssertionSchema),
  expectedUpdatedAt: z.string().datetime().optional()
});

export const TrackMutationRequestSchema = z.object({
  clientRequestId: z.string().min(1),
  track: V1TrackSchema,
  expectedUpdatedAt: z.string().datetime().optional()
});

export const ApiErrorSchema = z.object({
  code: z.enum(["UNAUTHORIZED", "FORBIDDEN", "NOT_FOUND", "CONFLICT", "VALIDATION_ERROR", "PROVIDER_ERROR", "INTERNAL_ERROR"]),
  message: z.string().min(1),
  retryable: z.boolean(),
  requestId: z.string().min(1),
  fieldErrors: z.record(z.array(z.string())).optional()
});

export const UserExportSchema = z.object({
  schemaVersion: z.literal(STATE_SCHEMA_VERSION),
  exportedAt: z.string().datetime(),
  ownerId: z.string().min(1),
  artifacts: z.array(V1ArtifactSchema),
  assertions: z.array(V1AssertionSchema),
  situations: z.array(V1SituationSchema),
  people: z.array(V1PersonSchema),
  moneyRecords: z.array(V1MoneyRecordSchema),
  tracks: z.array(V1TrackSchema),
  events: z.array(V1EventSchema)
});

export function validateV1StateBundle(input: unknown) {
  return V1StateBundleSchema.safeParse(input);
}
