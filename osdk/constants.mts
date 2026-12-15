export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0170" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-017-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.huntingtrappingcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0170" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hunting & Trapping Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for autonomous, compliant coordination of commercial/licensed wildlife-harvest operations from request intake through survey, scheduling, field operation, harvest logging, and compliance audi" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hunting-trapping-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HarvestRequest": "requestId",
  "WildlifeSurvey": "surveyId",
  "HarvestSchedule": "scheduleId",
  "FieldOperation": "operationId",
  "HarvestRecord": "recordId",
  "ComplianceAudit": "auditId"
} as const;
export const ACTION_BINDINGS = {
  "submit-harvest-request": {
    "objectType": "HarvestRequest",
    "primaryKey": "requestId"
  },
  "conduct-wildlife-survey": {
    "objectType": "WildlifeSurvey",
    "primaryKey": "surveyId"
  },
  "generate-harvest-schedule": {
    "objectType": "HarvestSchedule",
    "primaryKey": "scheduleId"
  },
  "log-harvest-record": {
    "objectType": "HarvestRecord",
    "primaryKey": "recordId"
  },
  "execute-compliance-audit": {
    "objectType": "ComplianceAudit",
    "primaryKey": "auditId"
  },
  "escalate-for-approval": {
    "objectType": "HarvestSchedule",
    "primaryKey": "scheduleId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
