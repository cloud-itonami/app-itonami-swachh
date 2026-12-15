import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WasteShipment } from './WasteShipment.js';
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

export namespace RecyclingVendor {
  export type PropertyKeys =
    | 'certificationLevel'
    | 'contractExpiry'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'processingCapacityTonnes'
    | 'shipmentId'
    | 'updatedAt'
    | 'validationDigest'
    | 'vendorId'
    | 'vendorName';

  export interface Links {
    readonly vendor: $SingleLinkAccessor<WasteShipment>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CertificationLevel'
     */
    readonly certificationLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContractExpiry'
     */
    readonly contractExpiry: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProcessingCapacityTonnes'
     */
    readonly processingCapacityTonnes: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShipmentId'
     */
    readonly shipmentId: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VendorId'
     */
    readonly vendorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'VendorName'
     */
    readonly vendorName: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RecyclingVendor, RecyclingVendor.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RecyclingVendor.Props = keyof RecyclingVendor.Props,
  > = $Osdk.Instance<RecyclingVendor, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RecyclingVendor.Props = keyof RecyclingVendor.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RecyclingVendor extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RecyclingVendor';
  primaryKeyApiName: 'vendorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RecyclingVendor.ObjectSet;
    props: RecyclingVendor.Props;
    linksType: RecyclingVendor.Links;
    strictProps: RecyclingVendor.StrictProps;
    requiredProps: 'vendorId';
    apiName: 'RecyclingVendor';
    description: 'An external recycling or waste-processing vendor that receives shipments from municipal collection operations.';
    displayName: 'Recycling Vendor';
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
      vendor: $ObjectMetadata.Link<WasteShipment, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'vendorId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CertificationLevel'
       */
      certificationLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContractExpiry'
       */
      contractExpiry: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcessingCapacityTonnes'
       */
      processingCapacityTonnes: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShipmentId'
       */
      shipmentId: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VendorId'
       */
      vendorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VendorName'
       */
      vendorName: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RecyclingVendor';
    status: 'ACTIVE';
    titleProperty: 'vendorId';
    type: 'object';
    visibility: undefined;
  };
}

export const RecyclingVendor = {
  type: 'object',
  apiName: 'RecyclingVendor',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'vendorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RecyclingVendor',
  },
} satisfies RecyclingVendor & { internalDoNotUseMetadata: { rid: string } } as RecyclingVendor;
