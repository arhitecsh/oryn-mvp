import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(repoRoot, ".tmp", `telltrack-state-contract-${Date.now()}`);

execFileSync(
  path.join(repoRoot, "node_modules", ".bin", "tsc"),
  [
    "lib/state-contracts.ts",
    "lib/state-contract-schemas.ts",
    "lib/work-item-state-adapter.ts",
    "lib/duplicate-detection.ts",
    "lib/track-transitions.ts",
    "lib/types.ts",
    "--target",
    "ES2020",
    "--module",
    "commonjs",
    "--moduleResolution",
    "node",
    "--outDir",
    outDir,
    "--skipLibCheck",
    "--esModuleInterop"
  ],
  { cwd: repoRoot, stdio: "inherit" }
);

const require = createRequire(import.meta.url);
const { adaptWorkItemToV1State, modeToProfessionType } = require(
  path.join(outDir, "work-item-state-adapter.js")
);
const { V1StateBundleSchema, CaptureRequestSchema } = require(path.join(outDir, "state-contract-schemas.js"));
const { findDuplicateSituation } = require(path.join(outDir, "duplicate-detection.js"));
const { transitionTrack } = require(path.join(outDir, "track-transitions.js"));

const now = "2026-07-22T12:00:00.000Z";
const artifact = {
  id: "artifact-1",
  kind: "text",
  rawContent: "Shoot for Nike tomorrow, fee EUR 2000. Contract pending.",
  sourceChannel: "Paste",
  context: "work",
  ingestedAt: now
};
const work = {
  id: "situation-1",
  title: "Nike Shoot",
  type: "Shoot",
  segment: "Creative / Commercial",
  client: "Nike",
  personId: "nike-contact",
  status: "Confirmed",
  date: "Tomorrow",
  time: "Time TBC",
  rate: "EUR 2,000",
  gross: 2000,
  net: 1600,
  currency: "EUR",
  location: "TBC",
  usage: "Needs confirmation",
  risks: ["Contract pending"],
  missingFields: ["Time"],
  nextActions: ["Ask for contract"],
  paymentStatus: "Expected",
  followUpDate: "Tomorrow",
  confidence: "High",
  sourceChannel: "Pasted message",
  sourceSnippet: artifact.rawContent,
  notes: "",
  artifactId: artifact.id,
  watches: [{ id: "track-1", label: "Contract", condition: "If contract is not received", dueAt: "2026-07-24T12:00:00.000Z", status: "active" }]
};
const moneyRecords = [{
  id: "money-situation-1",
  label: "Nike",
  amount: 2000,
  currency: "EUR",
  status: "Expected",
  detail: "Nike Shoot",
  situationId: work.id
}];

const bundle = adaptWorkItemToV1State(work, {
  artifact,
  moneyRecords,
  mode: "general",
  now,
  ownerId: "user-1"
});

assert.equal(bundle.situation.professionType, "unknown", "neutral context remains neutral");
assert.equal(modeToProfessionType("agent"), "agent_manager");
assert.equal(bundle.artifact.rawContent, artifact.rawContent, "raw source is preserved");
assert.deepEqual(bundle.situation.sourceArtifactIds, [artifact.id]);
assert.ok(bundle.assertions.some((assertion) => assertion.field === "gross" && assertion.value === 2000));
assert.ok(bundle.assertions.every((assertion) => assertion.sources[0]?.artifactId === artifact.id));
assert.equal(bundle.moneyRecords[0].situationId, work.id);
assert.equal(bundle.tracks[0].status, "active");
assert.equal(bundle.tracks[0].condition, "If contract is not received");
assert.equal(V1StateBundleSchema.safeParse(bundle).success, true, "canonical bundle passes its Zod boundary");
assert.equal(
  CaptureRequestSchema.parse({ text: "Shoot tomorrow", tab: "Paste", context: "work", clientRequestId: "request-1" }).professionType,
  "unknown",
  "Capture request defaults to neutral profession context"
);
assert.equal(findDuplicateSituation([work], { ...work, id: "other" }).id, work.id);

const pausedTrack = transitionTrack(bundle.tracks[0], "paused", "2026-07-22T13:00:00.000Z");
assert.equal(pausedTrack.status, "paused");
const resumedTrack = transitionTrack(pausedTrack, "active", "2026-07-22T14:00:00.000Z");
assert.equal(resumedTrack.status, "active");
const resolvedTrack = transitionTrack(resumedTrack, "resolved", "2026-07-22T15:00:00.000Z");
assert.equal(resolvedTrack.resolvedAt, "2026-07-22T15:00:00.000Z");
assert.throws(() => transitionTrack(resolvedTrack, "active", "2026-07-22T16:00:00.000Z"));

rmSync(outDir, { recursive: true, force: true });
console.log("State contract smoke tests passed.");
