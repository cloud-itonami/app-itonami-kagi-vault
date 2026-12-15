import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyLedgerChain {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionKind: {
      displayName: 'ActionKind';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    chainValid: {
      displayName: 'ChainValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entryHash: {
      displayName: 'EntryHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateId: {
      displayName: 'GateId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    previousHash: {
      displayName: 'PreviousHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Recomputes the hash chain from genesis to the specified entry and sets chainValid accordingly. Detects any tampering in the append-only ledger.
   */
  export interface Params {
    readonly actionKind?: ActionParam.PrimitiveType<'string'> | null;

    readonly chainValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryHash: ActionParam.PrimitiveType<'string'>;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly previousHash: ActionParam.PrimitiveType<'string'>;

    readonly recordedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recomputes the hash chain from genesis to the specified entry and sets chainValid accordingly. Detects any tampering in the append-only ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyLedgerChain.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyLedgerChain.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recomputes the hash chain from genesis to the specified entry and sets chainValid accordingly. Detects any tampering in the append-only ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [actionKind]
 * @param {ActionParam.PrimitiveType<"boolean">} [chainValid]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entryHash
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [gateId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} previousHash
 * @param {ActionParam.PrimitiveType<"timestamp">} recordedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyLedgerChain extends ActionDefinition<verifyLedgerChain.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyLedgerChain';
    description: 'Recomputes the hash chain from genesis to the specified entry and sets chainValid accordingly. Detects any tampering in the append-only ledger.';
    displayName: 'Verify Ledger Chain';
    modifiedEntities: {
      LedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyLedgerChain.ParamsDefinition;
    rid: 'ri.action.verify-ledger-chain';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-ledger-chain';

    signatures: verifyLedgerChain.Signatures;
  };
  apiName: 'verifyLedgerChain';
  type: 'action';
  unsanitizedApiName: 'verify-ledger-chain';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyLedgerChain: verifyLedgerChain = {
  apiName: 'verifyLedgerChain',
  type: 'action',
  unsanitizedApiName: 'verify-ledger-chain',
  osdkMetadata: $osdkMetadata,
};
