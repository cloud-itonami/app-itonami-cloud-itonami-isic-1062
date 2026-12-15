import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordInspectionResult {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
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
    granulationGrade: {
      displayName: 'GranulationGrade';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    inspectionId: {
      displayName: 'InspectionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectionTimestamp: {
      displayName: 'InspectionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    microbialLoadCfu: {
      displayName: 'MicrobialLoadCfu';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    moisturePercent: {
      displayName: 'MoisturePercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    purityPercent: {
      displayName: 'PurityPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sulfiteResiduePpm: {
      displayName: 'SulfiteResiduePpm';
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
   * Logs quality inspection metrics (moisture, purity, sulfite-residue, microbial-load, granulation) for a production batch and triggers compliance evaluation.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly granulationGrade?: ActionParam.PrimitiveType<'string'> | null;

    readonly inspectionId: ActionParam.PrimitiveType<'string'>;

    readonly inspectionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly microbialLoadCfu?: ActionParam.PrimitiveType<'integer'> | null;

    readonly moisturePercent: ActionParam.PrimitiveType<'double'>;

    readonly purityPercent: ActionParam.PrimitiveType<'double'>;

    readonly sulfiteResiduePpm: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs quality inspection metrics (moisture, purity, sulfite-residue, microbial-load, granulation) for a production batch and triggers compliance evaluation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordInspectionResult.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordInspectionResult.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs quality inspection metrics (moisture, purity, sulfite-residue, microbial-load, granulation) for a production batch and triggers compliance evaluation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [granulationGrade]
 * @param {ActionParam.PrimitiveType<"string">} inspectionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [inspectionTimestamp]
 * @param {ActionParam.PrimitiveType<"integer">} [microbialLoadCfu]
 * @param {ActionParam.PrimitiveType<"double">} moisturePercent
 * @param {ActionParam.PrimitiveType<"double">} purityPercent
 * @param {ActionParam.PrimitiveType<"double">} sulfiteResiduePpm
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordInspectionResult extends ActionDefinition<recordInspectionResult.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordInspectionResult';
    description: 'Logs quality inspection metrics (moisture, purity, sulfite-residue, microbial-load, granulation) for a production batch and triggers compliance evaluation.';
    displayName: 'Record Inspection Result';
    modifiedEntities: {
      InspectionResult: {
        created: true;
        modified: false;
      };
    };
    parameters: recordInspectionResult.ParamsDefinition;
    rid: 'ri.action.record-inspection-result';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-inspection-result';

    signatures: recordInspectionResult.Signatures;
  };
  apiName: 'recordInspectionResult';
  type: 'action';
  unsanitizedApiName: 'record-inspection-result';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordInspectionResult: recordInspectionResult = {
  apiName: 'recordInspectionResult',
  type: 'action',
  unsanitizedApiName: 'record-inspection-result',
  osdkMetadata: $osdkMetadata,
};
