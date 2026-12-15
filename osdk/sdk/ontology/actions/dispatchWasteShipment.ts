import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchWasteShipment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    aiDrafted: {
      displayName: 'AiDrafted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    approvalId: {
      displayName: 'ApprovalId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchDate: {
      displayName: 'DispatchDate';
      multiplicity: false;
      nullable: true;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    shipmentId: {
      displayName: 'ShipmentId';
      multiplicity: false;
      nullable: false;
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
    vendorName: {
      displayName: 'VendorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    wasteCategory: {
      displayName: 'WasteCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    weightTonnes: {
      displayName: 'WeightTonnes';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Creates or updates a waste shipment record for transport to a recycling vendor. AI-drafted shipments require human approval before dispatch.
   */
  export interface Params {
    readonly aiDrafted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly approvalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly shipmentId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vendorName: ActionParam.PrimitiveType<'string'>;

    readonly wasteCategory: ActionParam.PrimitiveType<'string'>;

    readonly weightTonnes: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a waste shipment record for transport to a recycling vendor. AI-drafted shipments require human approval before dispatch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchWasteShipment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchWasteShipment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a waste shipment record for transport to a recycling vendor. AI-drafted shipments require human approval before dispatch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [aiDrafted]
 * @param {ActionParam.PrimitiveType<"string">} [approvalId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} shipmentId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vendorName
 * @param {ActionParam.PrimitiveType<"string">} wasteCategory
 * @param {ActionParam.PrimitiveType<"double">} weightTonnes
 */
export interface dispatchWasteShipment extends ActionDefinition<dispatchWasteShipment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchWasteShipment';
    description: 'Creates or updates a waste shipment record for transport to a recycling vendor. AI-drafted shipments require human approval before dispatch.';
    displayName: 'Dispatch Waste Shipment';
    modifiedEntities: {
      WasteShipment: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchWasteShipment.ParamsDefinition;
    rid: 'ri.action.dispatch-waste-shipment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-waste-shipment';

    signatures: dispatchWasteShipment.Signatures;
  };
  apiName: 'dispatchWasteShipment';
  type: 'action';
  unsanitizedApiName: 'dispatch-waste-shipment';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchWasteShipment: dispatchWasteShipment = {
  apiName: 'dispatchWasteShipment',
  type: 'action',
  unsanitizedApiName: 'dispatch-waste-shipment',
  osdkMetadata: $osdkMetadata,
};
