import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployVaultMount {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deployedAt: {
      displayName: 'DeployedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    dispatchNamespace: {
      displayName: 'DispatchNamespace';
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
    guestArtifactHash: {
      displayName: 'GuestArtifactHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isHealthy: {
      displayName: 'IsHealthy';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    mountId: {
      displayName: 'MountId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    mountPath: {
      displayName: 'MountPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    paymentGateId: {
      displayName: 'PaymentGateId';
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
   * Records a new deployment of the kagi worker, updating the guest artifact hash and dispatch namespace. Triggers a health check and sets isHealthy.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deployedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly dispatchNamespace: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly guestArtifactHash: ActionParam.PrimitiveType<'string'>;

    readonly isHealthy?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly mountId: ActionParam.PrimitiveType<'string'>;

    readonly mountPath: ActionParam.PrimitiveType<'string'>;

    readonly paymentGateId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new deployment of the kagi worker, updating the guest artifact hash and dispatch namespace. Triggers a health check and sets isHealthy.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployVaultMount.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployVaultMount.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new deployment of the kagi worker, updating the guest artifact hash and dispatch namespace. Triggers a health check and sets isHealthy.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deployedAt]
 * @param {ActionParam.PrimitiveType<"string">} dispatchNamespace
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} guestArtifactHash
 * @param {ActionParam.PrimitiveType<"boolean">} [isHealthy]
 * @param {ActionParam.PrimitiveType<"string">} mountId
 * @param {ActionParam.PrimitiveType<"string">} mountPath
 * @param {ActionParam.PrimitiveType<"string">} [paymentGateId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deployVaultMount extends ActionDefinition<deployVaultMount.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployVaultMount';
    description: 'Records a new deployment of the kagi worker, updating the guest artifact hash and dispatch namespace. Triggers a health check and sets isHealthy.';
    displayName: 'Deploy Vault Mount';
    modifiedEntities: {
      VaultMount: {
        created: true;
        modified: false;
      };
    };
    parameters: deployVaultMount.ParamsDefinition;
    rid: 'ri.action.deploy-vault-mount';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-vault-mount';

    signatures: deployVaultMount.Signatures;
  };
  apiName: 'deployVaultMount';
  type: 'action';
  unsanitizedApiName: 'deploy-vault-mount';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployVaultMount: deployVaultMount = {
  apiName: 'deployVaultMount',
  type: 'action',
  unsanitizedApiName: 'deploy-vault-mount',
  osdkMetadata: $osdkMetadata,
};
