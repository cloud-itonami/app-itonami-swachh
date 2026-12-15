import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagBacklogReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    backlogTonnes: {
      displayName: 'BacklogTonnes';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActionable: {
      displayName: 'IsActionable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reportId: {
      displayName: 'ReportId';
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
    viciousCycleScore: {
      displayName: 'ViciousCycleScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    zoneId: {
      displayName: 'ZoneId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a waste backlog report as actionable to trigger intervention workflow.
   */
  export interface Params {
    readonly backlogTonnes: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActionable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reportId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly viciousCycleScore: ActionParam.PrimitiveType<'double'>;

    readonly zoneId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a waste backlog report as actionable to trigger intervention workflow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagBacklogReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagBacklogReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a waste backlog report as actionable to trigger intervention workflow.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} backlogTonnes
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActionable]
 * @param {ActionParam.PrimitiveType<"string">} reportId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} viciousCycleScore
 * @param {ActionParam.PrimitiveType<"string">} zoneId
 */
export interface flagBacklogReport extends ActionDefinition<flagBacklogReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagBacklogReport';
    description: 'Marks a waste backlog report as actionable to trigger intervention workflow.';
    displayName: 'Flag Backlog Report';
    modifiedEntities: {
      WasteBacklogReport: {
        created: true;
        modified: false;
      };
    };
    parameters: flagBacklogReport.ParamsDefinition;
    rid: 'ri.action.flag-backlog-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-backlog-report';

    signatures: flagBacklogReport.Signatures;
  };
  apiName: 'flagBacklogReport';
  type: 'action';
  unsanitizedApiName: 'flag-backlog-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagBacklogReport: flagBacklogReport = {
  apiName: 'flagBacklogReport',
  type: 'action',
  unsanitizedApiName: 'flag-backlog-report',
  osdkMetadata: $osdkMetadata,
};
