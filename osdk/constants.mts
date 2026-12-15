export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ekyc" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ekyc-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ekycshinsu" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiEkyc" as const;
export const ONTOLOGY_DISPLAY_NAME = "eKYC Identity Verification Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for electronic Know Your Customer identity verification workflows covering identity documents, verification sessions, and compliance outcomes." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ekyc-shinsu-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IdentityDocument": "entityId",
  "VerificationSession": "entityId",
  "ComplianceOutcome": "entityId",
  "McpEndpoint": "entityId",
  "IdentitySubject": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-verification": {
    "objectType": "VerificationSession",
    "primaryKey": "entityId"
  },
  "approve-outcome": {
    "objectType": "ComplianceOutcome",
    "primaryKey": "entityId"
  },
  "flag-document-expired": {
    "objectType": "IdentityDocument",
    "primaryKey": "entityId"
  },
  "deactivate-mcp-endpoint": {
    "objectType": "McpEndpoint",
    "primaryKey": "entityId"
  },
  "blacklist-subject": {
    "objectType": "IdentitySubject",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
