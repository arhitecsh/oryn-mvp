export interface DbProfile {
  id: string;
  owner_id: string;
  schema_version: number;
  display_name: string | null;
  role: string | null;
  profession_type: string;
  created_at: string;
  updated_at: string;
}

export interface DbArtifact {
  id: string;
  owner_id: string;
  schema_version: number;
  kind: string;
  raw_content: string;
  source_channel: string;
  context: string;
  client_request_id: string;
  created_at: string;
}

export interface DbSituation {
  id: string;
  owner_id: string;
  schema_version: number;
  title: string;
  kind: string;
  status: string;
  profession_type: string;
  client_name: string;
  primary_person_id: string | null;
  schedule_label: string;
  time_label: string;
  location: string;
  usage: string;
  risk_labels: string[];
  missing_fields: string[];
  next_actions: string[];
  client_request_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface DbSituationArtifact {
  situation_id: string;
  artifact_id: string;
  owner_id: string;
  created_at: string;
}

export interface DbAssertion {
  id: string;
  owner_id: string;
  situation_id: string;
  schema_version: number;
  field: string;
  value: string | null;
  epistemic_status: string;
  lifecycle_status: string;
  confidence: string;
  source_artifact_id: string | null;
  source_quote: string | null;
  created_at: string;
  confirmed_at: string | null;
}

export interface DbCaptureBundle {
  artifact: DbArtifact;
  situation: DbSituation;
  assertions: DbAssertion[];
}
