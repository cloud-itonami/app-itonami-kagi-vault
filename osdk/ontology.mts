import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVaultPhaseGate = defineObject({
  apiName: "VaultPhaseGate",
  displayName: "Vault Phase Gate",
  pluralDisplayName: "Vault Phase Gates",
  description: "A staged rollout gate that controls which phase of the vault lifecycle a given artifact may reach. Phase 0 is the public key-less surface; higher phases unlock governed operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseNumber: int(),
    gateStatus: str(),
    openedAt: ts(),
    closedAt: ts(),
    requiresPayment: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldTaxonomy = defineObject({
  apiName: "FieldTaxonomy",
  displayName: "Field Taxonomy",
  pluralDisplayName: "Field Taxonomys",
  description: "A classification record for a kagitaba field shape — the structural metadata that describes how a secret item's fields are shaped without ever exposing their values.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fieldShape: str(),
    classificationTier: str(),
    statusLabel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLedgerEntry = defineObject({
  apiName: "LedgerEntry",
  displayName: "Ledger Entry",
  pluralDisplayName: "Ledger Entrys",
  description: "An append-only, tamper-evident ledger entry recording a governance event. Each entry chains to its predecessor via a hash, forming an immutable audit trail.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sequenceNumber: int(),
    previousHash: str(),
    currentHash: str(),
    eventType: str(),
    recordedAt: ts(),
    chainValid: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPaymentGate = defineObject({
  apiName: "PaymentGate",
  displayName: "Payment Gate",
  pluralDisplayName: "Payment Gates",
  description: "A payment evaluation record that determines whether a phase gate advance or vault mount deployment is financially authorized.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateTarget: str(),
    amountRequested: dbl(),
    paymentStatus: str(),
    evaluatedAt: ts(),
    settlementConfirmed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVaultMount = defineObject({
  apiName: "VaultMount",
  displayName: "Vault Mount",
  pluralDisplayName: "Vault Mounts",
  description: "A deployment record for mounting the kagi surface at a given endpoint. Each mount binds a phase gate, a field taxonomy scope, and a ledger checkpoint.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    mountPath: str(),
    deployStatus: str(),
    guestDigest: str(),
    deployedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "An access-governor decision record — the authoritative ruling on whether a requested operation is permitted, denied, or deferred, produced by the Kotoba guest decision engine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    decisionRationale: str(),
    governorId: str(),
    decidedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPhaseGateGovernsMount = defineLink({
  apiName: "phaseGateGovernsMount",
  one: {
    object: objVaultPhaseGate,
    metadata: {
      apiName: "governedMounts",
      displayName: "governedMounts",
      pluralDisplayName: "governedMounts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVaultMount,
    metadata: {
      apiName: "governingPhaseGate",
      displayName: "governingPhaseGate",
      pluralDisplayName: "governingPhaseGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFieldTaxonomyClassifiesMount = defineLink({
  apiName: "fieldTaxonomyClassifiesMount",
  one: {
    object: objFieldTaxonomy,
    metadata: {
      apiName: "classifiedMounts",
      displayName: "classifiedMounts",
      pluralDisplayName: "classifiedMounts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVaultMount,
    metadata: {
      apiName: "applicableTaxonomy",
      displayName: "applicableTaxonomy",
      pluralDisplayName: "applicableTaxonomy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPaymentGateAuthorizesPhase = defineLink({
  apiName: "paymentGateAuthorizesPhase",
  one: {
    object: objPaymentGate,
    metadata: {
      apiName: "authorizingPayments",
      displayName: "authorizingPayments",
      pluralDisplayName: "authorizingPayments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVaultPhaseGate,
    metadata: {
      apiName: "authorizedPhaseGate",
      displayName: "authorizedPhaseGate",
      pluralDisplayName: "authorizedPhaseGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerEntryRecordsDecision = defineLink({
  apiName: "ledgerEntryRecordsDecision",
  one: {
    object: objLedgerEntry,
    metadata: {
      apiName: "recordedDecisions",
      displayName: "recordedDecisions",
      pluralDisplayName: "recordedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "sourceLedgerEntry",
      displayName: "sourceLedgerEntry",
      pluralDisplayName: "sourceLedgerEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceDecisionInfluencesPayment = defineLink({
  apiName: "governanceDecisionInfluencesPayment",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "influencedPayments",
      displayName: "influencedPayments",
      pluralDisplayName: "influencedPayments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPaymentGate,
    metadata: {
      apiName: "influencingDecision",
      displayName: "influencingDecision",
      pluralDisplayName: "influencingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kagiVaultGovernanceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kagiVaultGovernanceGovernedRecords",
      displayName: "kagiVaultGovernanceGovernedRecords",
      pluralDisplayName: "kagiVaultGovernanceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVaultPhaseGate,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kagiVaultGovernanceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kagiVaultGovernanceDomainItems",
      displayName: "kagiVaultGovernanceDomainItems",
      pluralDisplayName: "kagiVaultGovernanceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVaultPhaseGate,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionAdvancePhaseGate = defineCreateObjectAction({
  objectType: objVaultPhaseGate,
  apiName: "advance-phase-gate",
  displayName: "Advance Phase Gate",
  description: "Advance a vault phase gate to the next rollout stage. Requires the governing payment gate to be APPROVED and the current gate status to be OPEN.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseNumber: reqInt(),
    gateStatus: reqStr(),
    openedAt: reqTs(),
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
  description: "Classify a kagitaba field shape into a taxonomy tier. Computes the validation digest and sets the egress-permitted flag per ADR-2608130100.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fieldShape: reqStr(),
    classificationTier: reqStr(),
    statusLabel: reqStr(),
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
  description: "Deploy a vault mount at its designated path. Validates the guest digest, confirms the governing phase gate is OPEN, and records the deployment in the ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    mountPath: reqStr(),
    deployStatus: reqStr(),
    guestDigest: reqStr(),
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
  description: "Evaluate whether a payment gate should be APPROVED, REJECTED, or left PENDING based on the requested amount and the associated phase gate requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateTarget: reqStr(),
    amountRequested: reqDbl(),
    paymentStatus: reqStr(),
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
  description: "Record an access-governor decision produced by the Kotoba guest decision engine. Appends a corresponding entry to the tamper-evident ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    decisionRationale: reqStr(),
    governorId: reqStr(),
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
  description: "Verify the integrity of the hash chain from genesis to the specified ledger entry. Sets the chainValid flag and flags any broken links.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sequenceNumber: reqInt(),
    previousHash: reqStr(),
    currentHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
