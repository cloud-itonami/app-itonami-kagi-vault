export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kagi-vault" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kagi-vault-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kagivaultgovernance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKagiVault" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kagi Vault Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "A Palantir Foundry ontology modelling the key-less governance surface of the itonami sovereign secrets vault — phase gates, tamper-evident ledger entries, field taxonomies, and payment gates — without" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kagi-vault-governance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VaultPhaseGate": "gateId",
  "LedgerEntry": "entryId",
  "FieldTaxonomy": "taxonomyId",
  "PaymentGate": "paymentGateId",
  "VaultMount": "mountId",
  "GovernanceDecision": "decisionId"
} as const;
export const ACTION_BINDINGS = {
  "advance-phase-gate": {
    "objectType": "VaultPhaseGate",
    "primaryKey": "gateId"
  },
  "verify-ledger-chain": {
    "objectType": "LedgerEntry",
    "primaryKey": "entryId"
  },
  "classify-field-shape": {
    "objectType": "FieldTaxonomy",
    "primaryKey": "taxonomyId"
  },
  "evaluate-payment-gate": {
    "objectType": "PaymentGate",
    "primaryKey": "paymentGateId"
  },
  "deploy-vault-mount": {
    "objectType": "VaultMount",
    "primaryKey": "mountId"
  },
  "record-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
