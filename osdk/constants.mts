export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-1062" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-106-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.starchesstarchproductscoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic1062" as const;
export const ONTOLOGY_DISPLAY_NAME = "Starches & Starch Products Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for autonomous, compliant coordination of starches-and-starch-products manufacturing plant operations across ISIC Rev. 5 1062, covering raw-material intake through finished-product logistics" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/starches-starch-products-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "batchId",
  "EquipmentMaintenanceRecord": "maintenanceId",
  "FoodSafetyConcern": "concernId",
  "InspectionResult": "inspectionId",
  "AuditLedgerEntry": "ledgerEntryId",
  "FinishedProductLogistics": "logisticsId"
} as const;
export const ACTION_BINDINGS = {
  "log-raw-material-intake": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "advance-production-phase": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "escalate-food-safety-concern": {
    "objectType": "FoodSafetyConcern",
    "primaryKey": "concernId"
  },
  "schedule-equipment-maintenance": {
    "objectType": "EquipmentMaintenanceRecord",
    "primaryKey": "maintenanceId"
  },
  "record-inspection-result": {
    "objectType": "InspectionResult",
    "primaryKey": "inspectionId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
