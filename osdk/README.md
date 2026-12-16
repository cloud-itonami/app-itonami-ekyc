<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-ekyc — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-ekyc-v1`
- **Display Name**: eKYC Identity Verification Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `ekycIdentityVerificationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `ekycIdentityVerificationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `IdentitySubject` (PK: `entityId`) — An individual undergoing electronic KYC identity verification.
- `IdentityDocument` (PK: `entityId`) — A government-issued or personal identity document submitted for verification.
- `VerificationSession` (PK: `entityId`) — A single identity verification attempt linking a subject and their documents.
- `ComplianceOutcome` (PK: `entityId`) — The final compliance determination resulting from a verification session.
- `McpEndpoint` (PK: `entityId`) — A Model Context Protocol endpoint used for identity verification orchestration.
