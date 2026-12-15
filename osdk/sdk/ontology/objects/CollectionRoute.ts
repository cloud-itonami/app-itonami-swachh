import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CollectionZone } from './CollectionZone.js';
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

export namespace CollectionRoute {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'estimatedDurationMin'
    | 'executionMode'
    | 'frequencyPerDay'
    | 'governanceStatus'
    | 'isActive'
    | 'priorityLevel'
    | 'routeId'
    | 'routeName'
    | 'updatedAt'
    | 'validationDigest'
    | 'vehicleCapacityTonnes'
    | 'zoneId';

  export interface Links {
    readonly zone: $SingleLinkAccessor<CollectionZone>;
    readonly zones: CollectionZone.ObjectSet;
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
     *   display name: 'EstimatedDurationMin'
     */
    readonly estimatedDurationMin: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FrequencyPerDay'
     */
    readonly frequencyPerDay: $PropType['integer'] | undefined;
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
     *   display name: 'PriorityLevel'
     */
    readonly priorityLevel: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RouteId'
     */
    readonly routeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RouteName'
     */
    readonly routeName: $PropType['string'] | undefined;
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
     *   display name: 'VehicleCapacityTonnes'
     */
    readonly vehicleCapacityTonnes: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ZoneId'
     */
    readonly zoneId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CollectionRoute, CollectionRoute.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CollectionRoute.Props = keyof CollectionRoute.Props,
  > = $Osdk.Instance<CollectionRoute, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CollectionRoute.Props = keyof CollectionRoute.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CollectionRoute extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CollectionRoute';
  primaryKeyApiName: 'routeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CollectionRoute.ObjectSet;
    props: CollectionRoute.Props;
    linksType: CollectionRoute.Links;
    strictProps: CollectionRoute.StrictProps;
    requiredProps: 'routeId';
    apiName: 'CollectionRoute';
    description: 'A planned route for waste-collection vehicles within a zone, with priority and frequency scheduling.';
    displayName: 'Collection Route';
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
      zone: $ObjectMetadata.Link<CollectionZone, false>;
      zones: $ObjectMetadata.Link<CollectionZone, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'routeId';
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
       *   display name: 'EstimatedDurationMin'
       */
      estimatedDurationMin: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FrequencyPerDay'
       */
      frequencyPerDay: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'PriorityLevel'
       */
      priorityLevel: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RouteId'
       */
      routeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RouteName'
       */
      routeName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'VehicleCapacityTonnes'
       */
      vehicleCapacityTonnes: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ZoneId'
       */
      zoneId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CollectionRoute';
    status: 'ACTIVE';
    titleProperty: 'routeId';
    type: 'object';
    visibility: undefined;
  };
}

export const CollectionRoute = {
  type: 'object',
  apiName: 'CollectionRoute',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'routeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CollectionRoute',
  },
} satisfies CollectionRoute & { internalDoNotUseMetadata: { rid: string } } as CollectionRoute;
