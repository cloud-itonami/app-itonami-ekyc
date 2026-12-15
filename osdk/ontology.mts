import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-ekyc under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIdentityDocument = defineObject({
  apiName: "IdentityDocument",
  displayName: "Identity Document",
  pluralDisplayName: "Identity Documents",
  description: "A government-issued identity document submitted during eKYC verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentType: str(),
    issuingAuthority: str(),
    documentNumber: str(),
    expiryDate: ts(),
    isExpired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerificationSession = defineObject({
  apiName: "VerificationSession",
  displayName: "Verification Session",
  pluralDisplayName: "Verification Sessions",
  description: "A single eKYC verification attempt initiated by a user or system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionStatus: str(),
    startedAt: ts(),
    completedAt: ts(),
    confidenceScore: dbl(),
    retryCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceOutcome = defineObject({
  apiName: "ComplianceOutcome",
  displayName: "Compliance Outcome",
  pluralDisplayName: "Compliance Outcomes",
  description: "The regulatory determination resulting from a completed verification session.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    outcomeCode: str(),
    regulatoryBasis: str(),
    reviewedAt: ts(),
    requiresEscalation: bool(),
    processingDurationMs: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMcpEndpoint = defineObject({
  apiName: "McpEndpoint",
  displayName: "MCP Endpoint",
  pluralDisplayName: "MCP Endpoints",
  description: "A Model Context Protocol endpoint that exposes eKYC capabilities as JSON-RPC services.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    endpointUri: str(),
    protocolVersion: str(),
    isOperational: bool(),
    lastHealthCheck: ts(),
    requestCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentitySubject = defineObject({
  apiName: "IdentitySubject",
  displayName: "Identity Subject",
  pluralDisplayName: "Identity Subjects",
  description: "The natural person or entity undergoing identity verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subjectName: str(),
    nationalityCode: str(),
    registrationDate: ts(),
    isBlacklisted: bool(),
    totalVerificationAttempts: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSubjectDocument = defineLink({
  apiName: "subjectDocument",
  one: {
    object: objIdentitySubject,
    metadata: {
      apiName: "submittedDocuments",
      displayName: "submittedDocuments",
      pluralDisplayName: "submittedDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentityDocument,
    metadata: {
      apiName: "subject",
      displayName: "subject",
      pluralDisplayName: "subject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionDocument = defineLink({
  apiName: "sessionDocument",
  one: {
    object: objVerificationSession,
    metadata: {
      apiName: "verifiedDocuments",
      displayName: "verifiedDocuments",
      pluralDisplayName: "verifiedDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentityDocument,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionOutcome = defineLink({
  apiName: "sessionOutcome",
  one: {
    object: objVerificationSession,
    metadata: {
      apiName: "outcome",
      displayName: "outcome",
      pluralDisplayName: "outcome",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceOutcome,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSubjectSession = defineLink({
  apiName: "subjectSession",
  one: {
    object: objIdentitySubject,
    metadata: {
      apiName: "verificationSessions",
      displayName: "verificationSessions",
      pluralDisplayName: "verificationSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVerificationSession,
    metadata: {
      apiName: "subject",
      displayName: "subject",
      pluralDisplayName: "subject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEndpointSession = defineLink({
  apiName: "endpointSession",
  one: {
    object: objMcpEndpoint,
    metadata: {
      apiName: "servedSessions",
      displayName: "servedSessions",
      pluralDisplayName: "servedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVerificationSession,
    metadata: {
      apiName: "endpoint",
      displayName: "endpoint",
      pluralDisplayName: "endpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiateVerification = defineCreateObjectAction({
  objectType: objVerificationSession,
  apiName: "initiate-verification",
  displayName: "Initiate Verification",
  description: "Creates a new verification session for an identity subject and sets status to initiated.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionStatus: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveOutcome = defineCreateObjectAction({
  objectType: objComplianceOutcome,
  apiName: "approve-outcome",
  displayName: "Approve Compliance Outcome",
  description: "Marks a compliance outcome as approved and records the reviewer timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    outcomeCode: reqStr(),
    regulatoryBasis: reqStr(),
    reviewedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagDocumentExpired = defineCreateObjectAction({
  objectType: objIdentityDocument,
  apiName: "flag-document-expired",
  displayName: "Flag Document Expired",
  description: "Sets the isExpired flag to true and logs the expiry detection event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentType: reqStr(),
    issuingAuthority: reqStr(),
    documentNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateMcpEndpoint = defineCreateObjectAction({
  objectType: objMcpEndpoint,
  apiName: "deactivate-mcp-endpoint",
  displayName: "Deactivate MCP Endpoint",
  description: "Sets isOperational to false, halting all incoming JSON-RPC requests to the endpoint.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    endpointUri: reqStr(),
    protocolVersion: reqStr(),
    isOperational: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionBlacklistSubject = defineCreateObjectAction({
  objectType: objIdentitySubject,
  apiName: "blacklist-subject",
  displayName: "Blacklist Identity Subject",
  description: "Sets isBlacklisted to true and prevents further verification sessions from being created.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subjectName: reqStr(),
    nationalityCode: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
