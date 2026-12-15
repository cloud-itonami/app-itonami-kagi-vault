import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GovernanceDecision } from './GovernanceDecision.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace FieldTaxonomy {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'fieldName'
    | 'governanceStatus'
    | 'postQuantumReady'
    | 'sealRequirement'
    | 'taxonomyId'
    | 'taxonomyVersion'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governanceDecisions: GovernanceDecision.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FieldName'
     */
    readonly fieldName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PostQuantumReady'
     */
    readonly postQuantumReady: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SealRequirement'
     */
    readonly sealRequirement: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaxonomyId'
     */
    readonly taxonomyId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TaxonomyVersion'
     */
    readonly taxonomyVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FieldTaxonomy, FieldTaxonomy.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FieldTaxonomy.Props = keyof FieldTaxonomy.Props,
  > = $Osdk.Instance<FieldTaxonomy, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FieldTaxonomy.Props = keyof FieldTaxonomy.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FieldTaxonomy extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FieldTaxonomy';
  primaryKeyApiName: 'taxonomyId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FieldTaxonomy.ObjectSet;
    props: FieldTaxonomy.Props;
    linksType: FieldTaxonomy.Links;
    strictProps: FieldTaxonomy.StrictProps;
    requiredProps: 'taxonomyId';
    apiName: 'FieldTaxonomy';
    description: 'A classification record from kagitaba.field that defines what fields must be sealed before storage. The taxonomy is public — it describes shape, not content.';
    displayName: 'Field Taxonomy';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      governanceDecisions: $ObjectMetadata.Link<GovernanceDecision, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'taxonomyId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FieldName'
       */
      fieldName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PostQuantumReady'
       */
      postQuantumReady: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SealRequirement'
       */
      sealRequirement: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaxonomyId'
       */
      taxonomyId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaxonomyVersion'
       */
      taxonomyVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FieldTaxonomy';
    status: 'ACTIVE';
    titleProperty: 'taxonomyId';
    type: 'object';
    visibility: undefined;
  };
}

export const FieldTaxonomy = {
  type: 'object',
  apiName: 'FieldTaxonomy',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'taxonomyId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FieldTaxonomy',
  },
} satisfies FieldTaxonomy & { internalDoNotUseMetadata: { rid: string } } as FieldTaxonomy;
