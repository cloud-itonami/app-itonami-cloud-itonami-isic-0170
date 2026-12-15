import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-0170 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objHarvestRequest = defineObject({
  apiName: "HarvestRequest",
  displayName: "Harvest Request",
  pluralDisplayName: "Harvest Requests",
  description: "An incoming request for a commercial or licensed wildlife-harvest operation, initiating the coordination pipeline.",
  primaryKeyPropertyApiName: "requestId",
  titlePropertyApiName: "requestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    requestId: str(),
    speciesCode: str(),
    requestedQuantity: int(),
    targetRegion: str(),
    requestedSeason: str(),
    submittedAt: ts(),
    urgencyLevel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWildlifeSurvey = defineObject({
  apiName: "WildlifeSurvey",
  displayName: "Wildlife Population Survey",
  pluralDisplayName: "Wildlife Population Surveys",
  description: "A survey record documenting wildlife population density and habitat conditions in a target region.",
  primaryKeyPropertyApiName: "surveyId",
  titlePropertyApiName: "surveyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    surveyId: str(),
    regionCode: str(),
    populationEstimate: int(),
    habitatConditionScore: dbl(),
    conservationFlag: bool(),
    surveyedAt: ts(),
    methodology: str(),
    requestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHarvestSchedule = defineObject({
  apiName: "HarvestSchedule",
  displayName: "Harvest Schedule",
  pluralDisplayName: "Harvest Schedules",
  description: "A scheduling advisory for a proposed harvest or trapping operation, including quota allocation and season compliance.",
  primaryKeyPropertyApiName: "scheduleId",
  titlePropertyApiName: "scheduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scheduleId: str(),
    quotaAllocated: int(),
    seasonWindowStart: ts(),
    seasonWindowEnd: ts(),
    trapSetbackIntervalDays: int(),
    advisoryStatus: str(),
    generatedAt: ts(),
    surveyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldOperation = defineObject({
  apiName: "FieldOperation",
  displayName: "Field Operation",
  pluralDisplayName: "Field Operations",
  description: "A licensed hunter/trapper field operation record, tracking execution of harvest or trapping activities under coordination oversight.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    operatorLicenseId: str(),
    trapInspectionDue: bool(),
    firearmDeploymentAuthorized: bool(),
    startedAt: ts(),
    completedAt: ts(),
    operationStatus: str(),
    scheduleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHarvestRecord = defineObject({
  apiName: "HarvestRecord",
  displayName: "Harvest Record",
  pluralDisplayName: "Harvest Records",
  description: "An append-only record of a completed harvest, logged for compliance audit and traceability.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    speciesCode: str(),
    quantityHarvested: int(),
    harvestedAt: ts(),
    complianceVerified: bool(),
    auditLedgerEntry: str(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceAudit = defineObject({
  apiName: "ComplianceAudit",
  displayName: "Compliance Audit",
  pluralDisplayName: "Compliance Audits",
  description: "An audit record verifying that a harvest operation chain met all regulatory, conservation, and licensing requirements.",
  primaryKeyPropertyApiName: "auditId",
  titlePropertyApiName: "auditId",
  implementsInterfaces: interfaceMapping,
  properties: {
    auditId: str(),
    auditResult: str(),
    violationsCount: int(),
    auditedAt: ts(),
    auditorId: str(),
    remediationRequired: bool(),
    recordId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHarvestRequestInitiatesSurvey = defineLink({
  apiName: "harvestRequestInitiatesSurvey",
  one: {
    object: objHarvestRequest,
    metadata: {
      apiName: "surveys",
      displayName: "surveys",
      pluralDisplayName: "surveys",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWildlifeSurvey,
    metadata: {
      apiName: "initiatingRequest",
      displayName: "initiatingRequest",
      pluralDisplayName: "initiatingRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkSurveyInformsSchedule = defineLink({
  apiName: "surveyInformsSchedule",
  one: {
    object: objWildlifeSurvey,
    metadata: {
      apiName: "schedules",
      displayName: "schedules",
      pluralDisplayName: "schedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHarvestSchedule,
    metadata: {
      apiName: "informingSurvey",
      displayName: "informingSurvey",
      pluralDisplayName: "informingSurvey",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "surveyId",
});

export const linkScheduleAuthorizesOperation = defineLink({
  apiName: "scheduleAuthorizesOperation",
  one: {
    object: objHarvestSchedule,
    metadata: {
      apiName: "operations",
      displayName: "operations",
      pluralDisplayName: "operations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldOperation,
    metadata: {
      apiName: "authorizingSchedule",
      displayName: "authorizingSchedule",
      pluralDisplayName: "authorizingSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "scheduleId",
});

export const linkOperationProducesRecord = defineLink({
  apiName: "operationProducesRecord",
  one: {
    object: objFieldOperation,
    metadata: {
      apiName: "records",
      displayName: "records",
      pluralDisplayName: "records",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHarvestRecord,
    metadata: {
      apiName: "producingOperation",
      displayName: "producingOperation",
      pluralDisplayName: "producingOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkRecordSubjectToAudit = defineLink({
  apiName: "recordSubjectToAudit",
  one: {
    object: objHarvestRecord,
    metadata: {
      apiName: "audits",
      displayName: "audits",
      pluralDisplayName: "audits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceAudit,
    metadata: {
      apiName: "subjectRecord",
      displayName: "subjectRecord",
      pluralDisplayName: "subjectRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "recordId",
});

export const actionSubmitHarvestRequest = defineCreateObjectAction({
  objectType: objHarvestRequest,
  apiName: "submit-harvest-request",
  displayName: "Submit Harvest Request",
  description: "Creates a new harvest request record, initiating the coordination pipeline for a proposed wildlife-harvest operation.",
  status: "active",
  parameterConfiguration: {
    requestId: reqStr(),
    speciesCode: reqStr(),
    requestedQuantity: reqInt(),
    targetRegion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductWildlifeSurvey = defineCreateObjectAction({
  objectType: objWildlifeSurvey,
  apiName: "conduct-wildlife-survey",
  displayName: "Conduct Wildlife Survey",
  description: "Records a wildlife population and habitat condition survey for a target region, including conservation flag assessment.",
  status: "active",
  parameterConfiguration: {
    surveyId: reqStr(),
    regionCode: reqStr(),
    populationEstimate: reqInt(),
    habitatConditionScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateHarvestSchedule = defineCreateObjectAction({
  objectType: objHarvestSchedule,
  apiName: "generate-harvest-schedule",
  displayName: "Generate Harvest Schedule",
  description: "Produces a scheduling advisory with quota allocation, season window, and trap setback interval based on survey data.",
  status: "active",
  parameterConfiguration: {
    scheduleId: reqStr(),
    quotaAllocated: reqInt(),
    seasonWindowStart: reqTs(),
    seasonWindowEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogHarvestRecord = defineCreateObjectAction({
  objectType: objHarvestRecord,
  apiName: "log-harvest-record",
  displayName: "Log Harvest Record",
  description: "Appends a harvest record to the audit ledger, documenting species, quantity, and compliance verification status.",
  status: "active",
  parameterConfiguration: {
    recordId: reqStr(),
    speciesCode: reqStr(),
    quantityHarvested: reqInt(),
    harvestedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteComplianceAudit = defineCreateObjectAction({
  objectType: objComplianceAudit,
  apiName: "execute-compliance-audit",
  displayName: "Execute Compliance Audit",
  description: "Runs a compliance audit against a harvest record chain, checking licensing, season, quota, and conservation requirements.",
  status: "active",
  parameterConfiguration: {
    auditId: reqStr(),
    auditResult: reqStr(),
    violationsCount: reqInt(),
    auditedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateForApproval = defineCreateObjectAction({
  objectType: objHarvestSchedule,
  apiName: "escalate-for-approval",
  displayName: "Escalate for Approval",
  description: "Flags a harvest schedule for human-in-the-loop approval when the governor detects unresolved conservation flags or policy exceptions.",
  status: "active",
  parameterConfiguration: {
    scheduleId: reqStr(),
    quotaAllocated: reqInt(),
    seasonWindowStart: reqTs(),
    seasonWindowEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
