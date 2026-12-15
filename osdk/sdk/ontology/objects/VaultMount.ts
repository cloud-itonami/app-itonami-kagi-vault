import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PaymentGate } from './PaymentGate.js';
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

export namespace VaultMount {
  export type PropertyKeys =
    | 'createdAt'
    | 'deployedAt'
    | 'dispatchNamespace'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'guestArtifactHash'
    | 'isHealthy'
    | 'mountId'
    | 'mountPath'
    | 'paymentGateId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governanceDecisions: GovernanceDecision.ObjectSet;
    readonly paymentGate: $SingleLinkAccessor<PaymentGate>;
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
     *   display name: 'DeployedAt'
     */
    readonly deployedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DispatchNamespace'
     */
    readonly dispatchNamespace: $PropType['string'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GuestArtifactHash'
     */
    readonly guestArtifactHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsHealthy'
     */
    readonly isHealthy: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MountId'
     */
    readonly mountId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MountPath'
     */
    readonly mountPath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PaymentGateId'
     */
    readonly paymentGateId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<VaultMount, VaultMount.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VaultMount.Props = keyof VaultMount.Props,
  > = $Osdk.Instance<VaultMount, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VaultMount.Props = keyof VaultMount.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface VaultMount extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'VaultMount';
  primaryKeyApiName: 'mountId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: VaultMount.ObjectSet;
    props: VaultMount.Props;
    linksType: VaultMount.Links;
    strictProps: VaultMount.StrictProps;
    requiredProps: 'mountId';
    apiName: 'VaultMount';
    description: "A deployment mount record representing the HTTP envelope that exposes the vault's key-less surface at app.itonami.cloud/kagi. Tracks deployment state and dispatch routing.";
    displayName: 'Vault Mount';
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
      paymentGate: $ObjectMetadata.Link<PaymentGate, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'mountId';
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
       *   display name: 'DeployedAt'
       */
      deployedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispatchNamespace'
       */
      dispatchNamespace: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GuestArtifactHash'
       */
      guestArtifactHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsHealthy'
       */
      isHealthy: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MountId'
       */
      mountId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MountPath'
       */
      mountPath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PaymentGateId'
       */
      paymentGateId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.VaultMount';
    status: 'ACTIVE';
    titleProperty: 'mountId';
    type: 'object';
    visibility: undefined;
  };
}

export const VaultMount = {
  type: 'object',
  apiName: 'VaultMount',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'mountId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.VaultMount',
  },
} satisfies VaultMount & { internalDoNotUseMetadata: { rid: string } } as VaultMount;
