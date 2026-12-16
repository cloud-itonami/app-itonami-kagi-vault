<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kagi-vault — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kagi-vault-v1`
- **Display Name**: Kagi Vault Governance Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kagiVaultGovernanceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kagiVaultGovernanceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `VaultPhaseGate` (PK: `entityId`) — A staged rollout gate that controls which phase of the vault lifecycle a given artifact may reach. Phase 0 is the public key-less surface; higher phases unlock governed operations.
- `FieldTaxonomy` (PK: `entityId`) — A classification record for a kagitaba field shape — the structural metadata that describes how a secret item's fields are shaped without ever exposing their values.
- `LedgerEntry` (PK: `entityId`) — An append-only, tamper-evident ledger entry recording a governance event. Each entry chains to its predecessor via a hash, forming an immutable audit trail.
- `PaymentGate` (PK: `entityId`) — A payment evaluation record that determines whether a phase gate advance or vault mount deployment is financially authorized.
- `VaultMount` (PK: `entityId`) — A deployment record for mounting the kagi surface at a given endpoint. Each mount binds a phase gate, a field taxonomy scope, and a ledger checkpoint.
- `GovernanceDecision` (PK: `entityId`) — An access-governor decision record — the authoritative ruling on whether a requested operation is permitted, denied, or deferred, produced by the Kotoba guest decision engine.
