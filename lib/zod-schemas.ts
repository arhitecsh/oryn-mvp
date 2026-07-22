import { z } from 'zod';

export {
  ApiErrorSchema,
  CaptureRequestSchema,
  CaptureResponseSchema,
  SituationUpsertRequestSchema,
  TrackMutationRequestSchema,
  UserExportSchema,
  V1ArtifactSchema,
  V1AssertionSchema,
  V1EventSchema,
  V1MoneyRecordSchema,
  V1PersonSchema,
  V1SituationSchema,
  V1StateBundleSchema,
  V1TrackSchema
} from "./state-contract-schemas";

// Define Zod schemas for AI output validation
export const DraftFieldSchema = z.object({
  id: z.enum(['client', 'type', 'date', 'time', 'money']),
  label: z.string(),
  value: z.string(),
  kind: z.enum(['observed', 'inference', 'user_confirmed']),
  missing: z.boolean()
});

export const WorkItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  type: z.string(),
  segment: z.string(),
  client: z.string(),
  personId: z.string(),
  status: z.enum(['New', 'Waiting', 'Option', 'Confirmed', 'Done', 'Paid']),
  date: z.string(),
  time: z.string(),
  startTime: z.string().optional(),
  endTime: z.string().optional(),
  rate: z.string(),
  rateUnit: z.enum(['hour', 'day', 'flat']).optional(),
  gross: z.number(),
  net: z.number(),
  currency: z.string(),
  location: z.string(),
  usage: z.string(),
  risks: z.array(z.string()),
  missingFields: z.array(z.string()),
  nextActions: z.array(z.string()),
  paymentStatus: z.enum(['Expected', 'Pending', 'Overdue', 'Paid']),
  followUpDate: z.string(),
  confidence: z.enum(['High', 'Medium', 'Low']),
  sourceChannel: z.string(),
  sourceSnippet: z.string(),
  notes: z.string(),
  artifactId: z.string().optional(),
  assertions: z.array(z.object({
    id: z.string(),
    label: z.string(),
    confirmed: z.boolean().optional(),
    confirmedAt: z.string().optional()
  })).optional(),
  proposedAction: z.union([z.string(), z.object({
    id: z.string().optional(),
    label: z.string(),
    message: z.string().optional()
  })]).optional(),
  todayStatus: z.literal('needs_decision').optional(),
  watches: z.array(z.object({
    id: z.string(),
    label: z.string(),
    condition: z.string().optional(),
    dueAt: z.string(),
    active: z.boolean().optional(),
    status: z.enum(['active', 'done']).optional()
  })).optional()
});

export const DraftSituationSchema = z.object({
  work: WorkItemSchema,
  fields: z.array(DraftFieldSchema),
  confidence: z.enum(['High', 'Medium', 'Low']),
  missingFields: z.array(z.string()),
  rawText: z.string(),
  sourceTab: z.enum(['Speak', 'Paste', 'Screenshot', 'Ask']),
  edited: z.boolean()
});

// Schema for AI response (structured output)
export const AIResponseSchema = z.object({
  work: WorkItemSchema,
  fields: z.array(DraftFieldSchema),
  confidence: z.enum(['High', 'Medium', 'Low']),
  missingFields: z.array(z.string()),
  rawText: z.string(),
  sourceTab: z.enum(['Speak', 'Paste', 'Screenshot', 'Ask']),
  edited: z.boolean()
});

export const validateAIResponse = (data: unknown) => {
  try {
    const validated = AIResponseSchema.parse(data);
    return { success: true, data: validated };
  } catch (error: unknown) {
    return { success: false, error: error instanceof Error ? error.message : "Invalid AI response" };
  }
};
