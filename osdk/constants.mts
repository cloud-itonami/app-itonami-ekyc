export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ekyc" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ekyc-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ekycidentityverification" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiEkyc" as const;
export const ONTOLOGY_DISPLAY_NAME = "eKYC Identity Verification Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for electronic Know Your Customer identity verification workflows covering subjects, documents, verification sessions, compliance outcomes, and MCP endpoint governance." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "ekycIdentityVerificationToRepositoryAnchor",
    "fromObject": "IdentitySubject",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "ekycIdentityVerificationToCanonicalParent",
    "fromObject": "IdentitySubject",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 6 as const;
export const SDK_PACKAGE_NAME = "@itonami/ekyc-identity-verification-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IdentitySubject": "entityId",
  "IdentityDocument": "entityId",
  "VerificationSession": "entityId",
  "ComplianceOutcome": "entityId",
  "McpEndpoint": "entityId"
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
  "blacklist-subject": {
    "objectType": "IdentitySubject",
    "primaryKey": "entityId"
  },
  "flag-document-expired": {
    "objectType": "IdentityDocument",
    "primaryKey": "entityId"
  },
  "deactivate-mcp-endpoint": {
    "objectType": "McpEndpoint",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
