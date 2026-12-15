import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logRawMaterialIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentPhase: {
      displayName: 'CurrentPhase';
      multiplicity: false;
      nullable: true;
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
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maintenanceId: {
      displayName: 'MaintenanceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    rawMaterialType: {
      displayName: 'RawMaterialType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetOutputMassKg: {
      displayName: 'TargetOutputMassKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Creates a new production batch record when raw material (corn, potato, cassava, or wheat) is received at the plant and initiates the steeping phase.
   */
  export interface Params {
    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentPhase?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly isCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maintenanceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly rawMaterialType: ActionParam.PrimitiveType<'string'>;

    readonly targetOutputMassKg: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new production batch record when raw material (corn, potato, cassava, or wheat) is received at the plant and initiates the steeping phase.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logRawMaterialIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logRawMaterialIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new production batch record when raw material (corn, potato, cassava, or wheat) is received at the plant and initiates the steeping phase.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [currentPhase]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} intakeTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompliant]
 * @param {ActionParam.PrimitiveType<"string">} [maintenanceId]
 * @param {ActionParam.PrimitiveType<"string">} rawMaterialType
 * @param {ActionParam.PrimitiveType<"double">} targetOutputMassKg
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logRawMaterialIntake extends ActionDefinition<logRawMaterialIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logRawMaterialIntake';
    description: 'Creates a new production batch record when raw material (corn, potato, cassava, or wheat) is received at the plant and initiates the steeping phase.';
    displayName: 'Log Raw Material Intake';
    modifiedEntities: {
      ProductionBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: logRawMaterialIntake.ParamsDefinition;
    rid: 'ri.action.log-raw-material-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-raw-material-intake';

    signatures: logRawMaterialIntake.Signatures;
  };
  apiName: 'logRawMaterialIntake';
  type: 'action';
  unsanitizedApiName: 'log-raw-material-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const logRawMaterialIntake: logRawMaterialIntake = {
  apiName: 'logRawMaterialIntake',
  type: 'action',
  unsanitizedApiName: 'log-raw-material-intake',
  osdkMetadata: $osdkMetadata,
};
