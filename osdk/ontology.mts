import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A single starch production batch tracking raw-material intake through extraction, refining, drying, and inspection stages.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    rawMaterialType: str(),
    intakeTimestamp: ts(),
    targetOutputMassKg: dbl(),
    currentPhase: str(),
    isCompliant: bool(),
    maintenanceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentMaintenanceRecord = defineObject({
  apiName: "EquipmentMaintenanceRecord",
  displayName: "Equipment Maintenance Record",
  pluralDisplayName: "Equipment Maintenance Records",
  description: "Scheduled or completed maintenance record for plant equipment such as steeping tanks, centrifuges, hydrocyclones, dryers, and magnets.",
  primaryKeyPropertyApiName: "maintenanceId",
  titlePropertyApiName: "maintenanceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    maintenanceId: str(),
    equipmentType: str(),
    scheduledDate: ts(),
    completedDate: ts(),
    isOverdue: bool(),
    technicianId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFoodSafetyConcern = defineObject({
  apiName: "FoodSafetyConcern",
  displayName: "Food Safety Concern",
  pluralDisplayName: "Food Safety Concerns",
  description: "An escalated food-safety concern such as sulfite-residue contamination, microbial load exceedance, or allergen labeling discrepancy.",
  primaryKeyPropertyApiName: "concernId",
  titlePropertyApiName: "concernId",
  implementsInterfaces: interfaceMapping,
  properties: {
    concernId: str(),
    concernType: str(),
    severityLevel: int(),
    detectedTimestamp: ts(),
    resolvedTimestamp: ts(),
    isResolved: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInspectionResult = defineObject({
  apiName: "InspectionResult",
  displayName: "Inspection Result",
  pluralDisplayName: "Inspection Results",
  description: "Quality inspection result for a production batch covering moisture, purity, sulfite-residue, microbial-load, and granulation metrics.",
  primaryKeyPropertyApiName: "inspectionId",
  titlePropertyApiName: "inspectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    inspectionId: str(),
    moisturePercent: dbl(),
    purityPercent: dbl(),
    sulfiteResiduePpm: dbl(),
    microbialLoadCfu: int(),
    granulationGrade: str(),
    inspectionTimestamp: ts(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only entry in the audit ledger recording governance decisions, phase transitions, and compliance events.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventType: str(),
    actorId: str(),
    eventTimestamp: ts(),
    payloadHash: str(),
    isImmutable: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFinishedProductLogistics = defineObject({
  apiName: "FinishedProductLogistics",
  displayName: "Finished Product Logistics",
  pluralDisplayName: "Finished Product Logisticses",
  description: "Logistics record for a finished starch product batch including allergen labeling, packaging, and dispatch tracking.",
  primaryKeyPropertyApiName: "logisticsId",
  titlePropertyApiName: "logisticsId",
  implementsInterfaces: interfaceMapping,
  properties: {
    logisticsId: str(),
    productGrade: str(),
    allergenLabelVerified: bool(),
    dispatchTimestamp: ts(),
    shipmentMassKg: dbl(),
    destinationRegion: str(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchHasInspection = defineLink({
  apiName: "batchHasInspection",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "inspectionResults",
      displayName: "inspectionResults",
      pluralDisplayName: "inspectionResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInspectionResult,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchTriggersConcern = defineLink({
  apiName: "batchTriggersConcern",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "safetyConcerns",
      displayName: "safetyConcerns",
      pluralDisplayName: "safetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFoodSafetyConcern,
    metadata: {
      apiName: "sourceBatch",
      displayName: "sourceBatch",
      pluralDisplayName: "sourceBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkEquipmentSupportsBatch = defineLink({
  apiName: "equipmentSupportsBatch",
  one: {
    object: objEquipmentMaintenanceRecord,
    metadata: {
      apiName: "supportedBatches",
      displayName: "supportedBatches",
      pluralDisplayName: "supportedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "maintenanceRecord",
      displayName: "maintenanceRecord",
      pluralDisplayName: "maintenanceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "maintenanceId",
});

export const linkBatchGeneratesLedgerEntry = defineLink({
  apiName: "batchGeneratesLedgerEntry",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceBatch",
      displayName: "sourceBatch",
      pluralDisplayName: "sourceBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchDispatchesLogistics = defineLink({
  apiName: "batchDispatchesLogistics",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "logisticsRecords",
      displayName: "logisticsRecords",
      pluralDisplayName: "logisticsRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinishedProductLogistics,
    metadata: {
      apiName: "sourceBatch",
      displayName: "sourceBatch",
      pluralDisplayName: "sourceBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const actionLogRawMaterialIntake = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "log-raw-material-intake",
  displayName: "Log Raw Material Intake",
  description: "Creates a new production batch record when raw material (corn, potato, cassava, or wheat) is received at the plant and initiates the steeping phase.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    rawMaterialType: reqStr(),
    intakeTimestamp: reqTs(),
    targetOutputMassKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceProductionPhase = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "advance-production-phase",
  displayName: "Advance Production Phase",
  description: "Transitions a production batch to the next phase (steeping → extraction → refining → drying → inspection) with Governor validation of phase-transition rules.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    rawMaterialType: reqStr(),
    intakeTimestamp: reqTs(),
    targetOutputMassKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateFoodSafetyConcern = defineCreateObjectAction({
  objectType: objFoodSafetyConcern,
  apiName: "escalate-food-safety-concern",
  displayName: "Escalate Food Safety Concern",
  description: "Creates and escalates a food-safety concern (sulfite-residue contamination, microbial load exceedance, or allergen labeling discrepancy) to licensed staff and regulators.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    concernType: reqStr(),
    severityLevel: reqInt(),
    detectedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleEquipmentMaintenance = defineCreateObjectAction({
  objectType: objEquipmentMaintenanceRecord,
  apiName: "schedule-equipment-maintenance",
  displayName: "Schedule Equipment Maintenance",
  description: "Creates a maintenance schedule entry for plant equipment (steeping tanks, centrifuges, hydrocyclones, dryers, magnets) with overdue detection.",
  status: "active",
  parameterConfiguration: {
    maintenanceId: reqStr(),
    equipmentType: reqStr(),
    scheduledDate: reqTs(),
    completedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordInspectionResult = defineCreateObjectAction({
  objectType: objInspectionResult,
  apiName: "record-inspection-result",
  displayName: "Record Inspection Result",
  description: "Logs quality inspection metrics (moisture, purity, sulfite-residue, microbial-load, granulation) for a production batch and triggers compliance evaluation.",
  status: "active",
  parameterConfiguration: {
    inspectionId: reqStr(),
    moisturePercent: reqDbl(),
    purityPercent: reqDbl(),
    sulfiteResiduePpm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Seals an audit ledger entry with a cryptographic hash to ensure immutability and tamper detection in the append-only ledger.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    eventTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
