import { supabase } from "./supabase-client";
import type { DbAssertion, DbSituation, DbArtifact, DbSituationArtifact, DbCaptureBundle } from "./supabase-types";
import { adaptV1StateToWorkItem } from "./work-item-state-adapter";
import type { V1Artifact, V1Assertion, V1Situation, V1StateBundle } from "./state-contracts";
import { STATE_SCHEMA_VERSION } from "./state-contracts";
import type { WorkItem } from "./types";

type DbResult<T> = { data: T | null; error: string | null };

function mapDbSituationToV1(row: DbSituation): V1Situation {
  return {
    schemaVersion: STATE_SCHEMA_VERSION,
    id: row.id,
    ownerId: row.owner_id,
    professionType: row.profession_type as V1Situation["professionType"],
    title: row.title,
    kind: row.kind,
    status: row.status as V1Situation["status"],
    clientName: row.client_name,
    primaryPersonId: row.primary_person_id ?? undefined,
    scheduleLabel: row.schedule_label,
    timeLabel: row.time_label,
    location: row.location,
    usage: row.usage,
    riskLabels: row.risk_labels ?? [],
    missingFields: row.missing_fields ?? [],
    nextActions: row.next_actions ?? [],
    sourceArtifactIds: [],
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapDbArtifactToV1(row: DbArtifact): V1Artifact {
  return {
    schemaVersion: STATE_SCHEMA_VERSION,
    id: row.id,
    ownerId: row.owner_id,
    kind: row.kind as V1Artifact["kind"],
    rawContent: row.raw_content,
    sourceChannel: row.source_channel,
    context: row.context as V1Artifact["context"],
    createdAt: row.created_at,
  };
}

function mapDbAssertionToV1(row: DbAssertion): V1Assertion {
  return {
    schemaVersion: STATE_SCHEMA_VERSION,
    id: row.id,
    ownerId: row.owner_id,
    situationId: row.situation_id,
    field: row.field,
    value: row.value,
    epistemicStatus: row.epistemic_status as V1Assertion["epistemicStatus"],
    lifecycleStatus: row.lifecycle_status as V1Assertion["lifecycleStatus"],
    confidence: row.confidence as V1Assertion["confidence"],
    sources: row.source_artifact_id
      ? [{ artifactId: row.source_artifact_id, quote: row.source_quote ?? undefined }]
      : [],
    createdAt: row.created_at,
    confirmedAt: row.confirmed_at ?? undefined,
  };
}

function mapV1AssertionToDb(
  a: V1Assertion,
  situationId: string,
  ownerId: string,
): Omit<DbAssertion, "id" | "created_at"> {
  return {
    owner_id: ownerId,
    situation_id: situationId,
    schema_version: STATE_SCHEMA_VERSION,
    field: a.field,
    value: a.value !== null && a.value !== undefined ? String(a.value) : null,
    epistemic_status: a.epistemicStatus,
    lifecycle_status: a.lifecycleStatus,
    confidence: a.confidence,
    source_artifact_id: a.sources?.[0]?.artifactId ?? null,
    source_quote: a.sources?.[0]?.quote ?? null,
    confirmed_at: a.confirmedAt ?? null,
  };
}

export async function saveCaptureBundle(
  ownerId: string,
  bundle: V1StateBundle,
  clientRequestId: string,
): Promise<DbResult<DbCaptureBundle>> {
  if (!supabase) return { data: null, error: "Supabase not configured" };

  const artifact = bundle.artifact;
  if (!artifact) return { data: null, error: "Artifact is required" };

  const artResult = await supabase
    .from("artifacts")
    .upsert({
      owner_id: ownerId,
      kind: artifact.kind,
      raw_content: artifact.rawContent,
      source_channel: artifact.sourceChannel,
      context: artifact.context,
      client_request_id: clientRequestId,
    }, {
      onConflict: "owner_id,client_request_id",
      ignoreDuplicates: true,
    })
    .select("*")
    .maybeSingle();

  if (artResult.error) return { data: null, error: artResult.error.message };
  if (!artResult.data) return { data: null, error: "Artifact insert failed" };
  const dbArtifact = artResult.data as DbArtifact;

  const s = bundle.situation;
  const sitResult = await supabase
    .from("situations")
    .upsert({
      owner_id: ownerId,
      title: s.title,
      kind: s.kind,
      status: s.status,
      profession_type: s.professionType,
      client_name: s.clientName,
      primary_person_id: s.primaryPersonId ?? null,
      schedule_label: s.scheduleLabel,
      time_label: s.timeLabel,
      location: s.location,
      usage: s.usage,
      risk_labels: s.riskLabels,
      missing_fields: s.missingFields,
      next_actions: s.nextActions,
      client_request_id: clientRequestId,
    }, {
      onConflict: "owner_id,client_request_id",
      ignoreDuplicates: true,
    })
    .select("*")
    .maybeSingle();

  if (sitResult.error) return { data: null, error: sitResult.error.message };
  const dbSituation = sitResult.data as DbSituation;

  const linkResult = await supabase
    .from("situation_artifacts")
    .insert({
      situation_id: dbSituation.id,
      artifact_id: dbArtifact.id,
      owner_id: ownerId,
    });

  if (linkResult.error) return { data: null, error: linkResult.error.message };

  const assertionRows = bundle.assertions.map((a) =>
    mapV1AssertionToDb(a, dbSituation.id, ownerId)
  );

  let dbAssertions: DbAssertion[] = [];
  if (assertionRows.length > 0) {
    const asResult = await supabase
      .from("assertions")
      .insert(assertionRows)
      .select("*");

    if (asResult.error) return { data: null, error: asResult.error.message };
    dbAssertions = (asResult.data ?? []) as DbAssertion[];
  }

  return {
    data: { artifact: dbArtifact, situation: dbSituation, assertions: dbAssertions },
    error: null,
  };
}

export async function loadUserWorkItems(ownerId: string): Promise<DbResult<WorkItem[]>> {
  if (!supabase) return { data: null, error: "Supabase not configured" };

  const sitResult = await supabase
    .from("situations")
    .select("*")
    .eq("owner_id", ownerId)
    .order("created_at", { ascending: false });

  if (sitResult.error) return { data: null, error: sitResult.error.message };
  const dbSituations = (sitResult.data ?? []) as DbSituation[];

  const workItems: WorkItem[] = [];

  for (const dbSit of dbSituations) {
    const sitId = dbSit.id;

    const artResult = await supabase
      .from("situation_artifacts")
      .select("artifact_id")
      .eq("situation_id", sitId)
      .maybeSingle();

    let dbArtifact: DbArtifact | null = null;
    if (artResult.data) {
      const aid = (artResult.data as DbSituationArtifact).artifact_id;
      const aResult = await supabase
        .from("artifacts")
        .select("*")
        .eq("id", aid)
        .maybeSingle();
      if (aResult.data) {
        dbArtifact = aResult.data as DbArtifact;
      }
    }

    const asResult = await supabase
      .from("assertions")
      .select("*")
      .eq("situation_id", sitId);

    const dbAssertions = (asResult.data ?? []) as DbAssertion[];

    const v1Situation = mapDbSituationToV1(dbSit);
    const v1Artifact = dbArtifact ? mapDbArtifactToV1(dbArtifact) : undefined;
    const v1Assertions = dbAssertions.map(mapDbAssertionToV1);

    const bundle: V1StateBundle = {
      artifact: v1Artifact,
      situation: v1Situation,
      assertions: v1Assertions,
      moneyRecords: [],
      tracks: [],
      events: [],
    };

    workItems.push(adaptV1StateToWorkItem(bundle));
  }

  return { data: workItems, error: null };
}
