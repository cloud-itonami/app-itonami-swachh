import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RecyclingVendor } from './RecyclingVendor.js';
import type { GovernanceApproval } from './GovernanceApproval.js';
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

export namespace WasteShipment {
  export type PropertyKeys =
    | 'aiDrafted'
    | 'approvalId'
    | 'createdAt'
    | 'dispatchDate'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isApproved'
    | 'shipmentId'
    | 'updatedAt'
    | 'validationDigest'
    | 'vendorName'
    | 'wasteCategory'
    | 'weightTonnes';

  export interface Links {
    readonly shipment: $SingleLinkAccessor<GovernanceApproval>;
    readonly shipments: RecyclingVendor.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AiDrafted'
     */
    readonly aiDrafted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ApprovalId'
     */
    readonly approvalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DispatchDate'
     */
    readonly dispatchDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsApproved'
     */
    readonly isApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShipmentId'
     */
    readonly shipmentId: $PropType['string'];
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
     *   display name: 'VendorName'
     */
    readonly vendorName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WasteCategory'
     */
    readonly wasteCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WeightTonnes'
     */
    readonly weightTonnes: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WasteShipment, WasteShipment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WasteShipment.Props = keyof WasteShipment.Props,
  > = $Osdk.Instance<WasteShipment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WasteShipment.Props = keyof WasteShipment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WasteShipment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WasteShipment';
  primaryKeyApiName: 'shipmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WasteShipment.ObjectSet;
    props: WasteShipment.Props;
    linksType: WasteShipment.Links;
    strictProps: WasteShipment.StrictProps;
    requiredProps: 'shipmentId';
    apiName: 'WasteShipment';
    description: 'A shipment of sorted or unsorted waste from a collection point to a recycling vendor or processing facility.';
    displayName: 'Waste Shipment';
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
      shipment: $ObjectMetadata.Link<GovernanceApproval, false>;
      shipments: $ObjectMetadata.Link<RecyclingVendor, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'shipmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AiDrafted'
       */
      aiDrafted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ApprovalId'
       */
      approvalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispatchDate'
       */
      dispatchDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsApproved'
       */
      isApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShipmentId'
       */
      shipmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'VendorName'
       */
      vendorName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WasteCategory'
       */
      wasteCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WeightTonnes'
       */
      weightTonnes: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.WasteShipment';
    status: 'ACTIVE';
    titleProperty: 'shipmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const WasteShipment = {
  type: 'object',
  apiName: 'WasteShipment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'shipmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WasteShipment',
  },
} satisfies WasteShipment & { internalDoNotUseMetadata: { rid: string } } as WasteShipment;
