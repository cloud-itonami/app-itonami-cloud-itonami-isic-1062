import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceProductionPhase {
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
   * Transitions a production batch to the next phase (steeping → extraction → refining → drying → inspection) with Governor validation of phase-transition rules.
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
     * Transitions a production batch to the next phase (steeping → extraction → refining → drying → inspection) with Governor validation of phase-transition rules.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceProductionPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceProductionPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a production batch to the next phase (steeping → extraction → refining → drying → inspection) with Governor validation of phase-transition rules.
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
export interface advanceProductionPhase extends ActionDefinition<advanceProductionPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceProductionPhase';
    description: 'Transitions a production batch to the next phase (steeping → extraction → refining → drying → inspection) with Governor validation of phase-transition rules.';
    displayName: 'Advance Production Phase';
    modifiedEntities: {
      ProductionBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceProductionPhase.ParamsDefinition;
    rid: 'ri.action.advance-production-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-production-phase';

    signatures: advanceProductionPhase.Signatures;
  };
  apiName: 'advanceProductionPhase';
  type: 'action';
  unsanitizedApiName: 'advance-production-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceProductionPhase: advanceProductionPhase = {
  apiName: 'advanceProductionPhase',
  type: 'action',
  unsanitizedApiName: 'advance-production-phase',
  osdkMetadata: $osdkMetadata,
};
