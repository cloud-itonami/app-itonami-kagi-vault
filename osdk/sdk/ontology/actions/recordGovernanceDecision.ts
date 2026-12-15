import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordGovernanceDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    computedAt: {
      displayName: 'ComputedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionKind: {
      displayName: 'DecisionKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inputFingerprint: {
      displayName: 'InputFingerprint';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isDeterministic: {
      displayName: 'IsDeterministic';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    mountId: {
      displayName: 'MountId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    outputVerdict: {
      displayName: 'OutputVerdict';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taxonomyId: {
      displayName: 'TaxonomyId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Appends a new governance decision record computed by the WASM guest. Links the decision to the relevant phase gate, ledger entry, and field taxonomy inputs.
   */
  export interface Params {
    readonly computedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId: ActionParam.PrimitiveType<'string'>;

    readonly decisionKind: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inputFingerprint: ActionParam.PrimitiveType<'string'>;

    readonly isDeterministic?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly mountId?: ActionParam.PrimitiveType<'string'> | null;

    readonly outputVerdict: ActionParam.PrimitiveType<'string'>;

    readonly taxonomyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a new governance decision record computed by the WASM guest. Links the decision to the relevant phase gate, ledger entry, and field taxonomy inputs.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordGovernanceDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordGovernanceDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a new governance decision record computed by the WASM guest. Links the decision to the relevant phase gate, ledger entry, and field taxonomy inputs.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [computedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionId
 * @param {ActionParam.PrimitiveType<"string">} decisionKind
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} inputFingerprint
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeterministic]
 * @param {ActionParam.PrimitiveType<"string">} [mountId]
 * @param {ActionParam.PrimitiveType<"string">} outputVerdict
 * @param {ActionParam.PrimitiveType<"string">} [taxonomyId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordGovernanceDecision extends ActionDefinition<recordGovernanceDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordGovernanceDecision';
    description: 'Appends a new governance decision record computed by the WASM guest. Links the decision to the relevant phase gate, ledger entry, and field taxonomy inputs.';
    displayName: 'Record Governance Decision';
    modifiedEntities: {
      GovernanceDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: recordGovernanceDecision.ParamsDefinition;
    rid: 'ri.action.record-governance-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-governance-decision';

    signatures: recordGovernanceDecision.Signatures;
  };
  apiName: 'recordGovernanceDecision';
  type: 'action';
  unsanitizedApiName: 'record-governance-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordGovernanceDecision: recordGovernanceDecision = {
  apiName: 'recordGovernanceDecision',
  type: 'action',
  unsanitizedApiName: 'record-governance-decision',
  osdkMetadata: $osdkMetadata,
};
