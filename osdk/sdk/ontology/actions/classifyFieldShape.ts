import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace classifyFieldShape {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fieldName: {
      displayName: 'FieldName';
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
    postQuantumReady: {
      displayName: 'PostQuantumReady';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    sealRequirement: {
      displayName: 'SealRequirement';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taxonomyId: {
      displayName: 'TaxonomyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taxonomyVersion: {
      displayName: 'TaxonomyVersion';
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
   * Classifies an item field against the kagitaba taxonomy, determining what must be sealed before storage. Returns the seal requirement without ever receiving the field's plaintext va
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fieldName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly postQuantumReady: ActionParam.PrimitiveType<'boolean'>;

    readonly sealRequirement: ActionParam.PrimitiveType<'string'>;

    readonly taxonomyId: ActionParam.PrimitiveType<'string'>;

    readonly taxonomyVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Classifies an item field against the kagitaba taxonomy, determining what must be sealed before storage. Returns the seal requirement without ever receiving the field's plaintext va
     */
    applyAction<OP extends ApplyActionOptions>(
      args: classifyFieldShape.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<classifyFieldShape.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Classifies an item field against the kagitaba taxonomy, determining what must be sealed before storage. Returns the seal requirement without ever receiving the field's plaintext va
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fieldName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} postQuantumReady
 * @param {ActionParam.PrimitiveType<"string">} sealRequirement
 * @param {ActionParam.PrimitiveType<"string">} taxonomyId
 * @param {ActionParam.PrimitiveType<"string">} [taxonomyVersion]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface classifyFieldShape extends ActionDefinition<classifyFieldShape.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'classifyFieldShape';
    description: "Classifies an item field against the kagitaba taxonomy, determining what must be sealed before storage. Returns the seal requirement without ever receiving the field's plaintext va";
    displayName: 'Classify Field Shape';
    modifiedEntities: {
      FieldTaxonomy: {
        created: true;
        modified: false;
      };
    };
    parameters: classifyFieldShape.ParamsDefinition;
    rid: 'ri.action.classify-field-shape';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'classify-field-shape';

    signatures: classifyFieldShape.Signatures;
  };
  apiName: 'classifyFieldShape';
  type: 'action';
  unsanitizedApiName: 'classify-field-shape';
  osdkMetadata: typeof $osdkMetadata;
}

export const classifyFieldShape: classifyFieldShape = {
  apiName: 'classifyFieldShape',
  type: 'action',
  unsanitizedApiName: 'classify-field-shape',
  osdkMetadata: $osdkMetadata,
};
