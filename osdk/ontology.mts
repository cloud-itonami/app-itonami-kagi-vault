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
  description: "Common governed interface for cloud-itonami/app-itonami-kagi-vault under ADR-2608130100 and ADR-0093.",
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

export const objVaultPhaseGate = defineObject({
  apiName: "VaultPhaseGate",
  displayName: "Vault Phase Gate",
  pluralDisplayName: "Vault Phase Gates",
  description: "A staged rollout gate that determines whether a given phase of the vault is accessible. Phase gates are pure decisions computed by the WASM guest from kagi.phase facts; no unlock m",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    phaseNumber: int(),
    gateStatus: str(),
    decidedAt: ts(),
    requiresApproval: bool(),
    governorVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLedgerEntry = defineObject({
  apiName: "LedgerEntry",
  displayName: "Tamper-Evident Ledger Entry",
  pluralDisplayName: "Tamper-Evident Ledger Entrys",
  description: "An append-only entry in the vault's hash-chain audit ledger. Each entry references the prior entry's hash, forming a tamper-evident chain. Entries record governance decisions, not",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    previousHash: str(),
    entryHash: str(),
    recordedAt: ts(),
    chainValid: bool(),
    actionKind: str(),
    gateId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldTaxonomy = defineObject({
  apiName: "FieldTaxonomy",
  displayName: "Field Taxonomy",
  pluralDisplayName: "Field Taxonomys",
  description: "A classification record from kagitaba.field that defines what fields must be sealed before storage. The taxonomy is public — it describes shape, not content.",
  primaryKeyPropertyApiName: "taxonomyId",
  titlePropertyApiName: "taxonomyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taxonomyId: str(),
    fieldName: str(),
    sealRequirement: str(),
    postQuantumReady: bool(),
    taxonomyVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPaymentGate = defineObject({
  apiName: "PaymentGate",
  displayName: "Payment Gate",
  pluralDisplayName: "Payment Gates",
  description: "A payment gate record that controls access to the kagi surface via subscription or one-time payment. The gate is evaluated before any governance decision is returned.",
  primaryKeyPropertyApiName: "paymentGateId",
  titlePropertyApiName: "paymentGateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    paymentGateId: str(),
    gateType: str(),
    amountMicro: int(),
    currencyCode: str(),
    isActive: bool(),
    lastEvaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVaultMount = defineObject({
  apiName: "VaultMount",
  displayName: "Vault Mount",
  pluralDisplayName: "Vault Mounts",
  description: "A deployment mount record representing the HTTP envelope that exposes the vault's key-less surface at app.itonami.cloud/kagi. Tracks deployment state and dispatch routing.",
  primaryKeyPropertyApiName: "mountId",
  titlePropertyApiName: "mountId",
  implementsInterfaces: interfaceMapping,
  properties: {
    mountId: str(),
    mountPath: str(),
    dispatchNamespace: str(),
    guestArtifactHash: str(),
    deployedAt: ts(),
    isHealthy: bool(),
    paymentGateId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "A pure decision record computed by the WASM guest from kagi.phase, kagi.ledger, and kagitaba.field facts. Decisions are deterministic and reproducible — the same inputs always yiel",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionKind: str(),
    inputFingerprint: str(),
    outputVerdict: str(),
    computedAt: ts(),
    isDeterministic: bool(),
    taxonomyId: str(),
    mountId: str(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPhaseGateLedgerEntry = defineLink({
  apiName: "phaseGateLedgerEntry",
  one: {
    object: objVaultPhaseGate,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLedgerEntry,
    metadata: {
      apiName: "phaseGate",
      displayName: "phaseGate",
      pluralDisplayName: "phaseGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gateId",
});

export const linkFieldTaxonomyGovernanceDecision = defineLink({
  apiName: "fieldTaxonomyGovernanceDecision",
  one: {
    object: objFieldTaxonomy,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "fieldTaxonomy",
      displayName: "fieldTaxonomy",
      pluralDisplayName: "fieldTaxonomy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taxonomyId",
});

export const linkPaymentGateVaultMount = defineLink({
  apiName: "paymentGateVaultMount",
  one: {
    object: objPaymentGate,
    metadata: {
      apiName: "vaultMounts",
      displayName: "vaultMounts",
      pluralDisplayName: "vaultMounts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVaultMount,
    metadata: {
      apiName: "paymentGate",
      displayName: "paymentGate",
      pluralDisplayName: "paymentGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "paymentGateId",
});

export const linkVaultMountGovernanceDecision = defineLink({
  apiName: "vaultMountGovernanceDecision",
  one: {
    object: objVaultMount,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "vaultMount",
      displayName: "vaultMount",
      pluralDisplayName: "vaultMount",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "mountId",
});

export const linkLedgerEntryGovernanceDecision = defineLink({
  apiName: "ledgerEntryGovernanceDecision",
  one: {
    object: objLedgerEntry,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "ledgerEntry",
      displayName: "ledgerEntry",
      pluralDisplayName: "ledgerEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const actionAdvancePhaseGate = defineCreateObjectAction({
  objectType: objVaultPhaseGate,
  apiName: "advance-phase-gate",
  displayName: "Advance Phase Gate",
  description: "Advances the vault to the next rollout phase. Records a new ledger entry and updates the gate status. No unlock material is involved — this is a pure governance transition.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    phaseNumber: reqInt(),
    gateStatus: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyLedgerChain = defineCreateObjectAction({
  objectType: objLedgerEntry,
  apiName: "verify-ledger-chain",
  displayName: "Verify Ledger Chain",
  description: "Recomputes the hash chain from genesis to the specified entry and sets chainValid accordingly. Detects any tampering in the append-only ledger.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    previousHash: reqStr(),
    entryHash: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClassifyFieldShape = defineCreateObjectAction({
  objectType: objFieldTaxonomy,
  apiName: "classify-field-shape",
  displayName: "Classify Field Shape",
  description: "Classifies an item field against the kagitaba taxonomy, determining what must be sealed before storage. Returns the seal requirement without ever receiving the field's plaintext va",
  status: "active",
  parameterConfiguration: {
    taxonomyId: reqStr(),
    fieldName: reqStr(),
    sealRequirement: reqStr(),
    postQuantumReady: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluatePaymentGate = defineCreateObjectAction({
  objectType: objPaymentGate,
  apiName: "evaluate-payment-gate",
  displayName: "Evaluate Payment Gate",
  description: "Evaluates whether a request is authorized to proceed based on the current payment gate state. Updates lastEvaluatedAt and returns allow/deny.",
  status: "active",
  parameterConfiguration: {
    paymentGateId: reqStr(),
    gateType: reqStr(),
    amountMicro: reqInt(),
    currencyCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployVaultMount = defineCreateObjectAction({
  objectType: objVaultMount,
  apiName: "deploy-vault-mount",
  displayName: "Deploy Vault Mount",
  description: "Records a new deployment of the kagi worker, updating the guest artifact hash and dispatch namespace. Triggers a health check and sets isHealthy.",
  status: "active",
  parameterConfiguration: {
    mountId: reqStr(),
    mountPath: reqStr(),
    dispatchNamespace: reqStr(),
    guestArtifactHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "record-governance-decision",
  displayName: "Record Governance Decision",
  description: "Appends a new governance decision record computed by the WASM guest. Links the decision to the relevant phase gate, ledger entry, and field taxonomy inputs.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionKind: reqStr(),
    inputFingerprint: reqStr(),
    outputVerdict: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
