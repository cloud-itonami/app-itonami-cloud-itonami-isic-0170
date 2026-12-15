import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateHarvestSchedule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    advisoryStatus: {
      displayName: 'AdvisoryStatus';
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
    quotaAllocated: {
      displayName: 'QuotaAllocated';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    scheduleId: {
      displayName: 'ScheduleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    seasonWindowEnd: {
      displayName: 'SeasonWindowEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    seasonWindowStart: {
      displayName: 'SeasonWindowStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    surveyId: {
      displayName: 'SurveyId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    trapSetbackIntervalDays: {
      displayName: 'TrapSetbackIntervalDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Produces a scheduling advisory with quota allocation, season window, and trap setback interval based on survey data.
   */
  export interface Params {
    readonly advisoryStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly quotaAllocated: ActionParam.PrimitiveType<'integer'>;

    readonly scheduleId: ActionParam.PrimitiveType<'string'>;

    readonly seasonWindowEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly seasonWindowStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly surveyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly trapSetbackIntervalDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produces a scheduling advisory with quota allocation, season window, and trap setback interval based on survey data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateHarvestSchedule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateHarvestSchedule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produces a scheduling advisory with quota allocation, season window, and trap setback interval based on survey data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [advisoryStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} quotaAllocated
 * @param {ActionParam.PrimitiveType<"string">} scheduleId
 * @param {ActionParam.PrimitiveType<"timestamp">} seasonWindowEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} seasonWindowStart
 * @param {ActionParam.PrimitiveType<"string">} [surveyId]
 * @param {ActionParam.PrimitiveType<"integer">} [trapSetbackIntervalDays]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateHarvestSchedule extends ActionDefinition<generateHarvestSchedule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateHarvestSchedule';
    description: 'Produces a scheduling advisory with quota allocation, season window, and trap setback interval based on survey data.';
    displayName: 'Generate Harvest Schedule';
    modifiedEntities: {
      HarvestSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: generateHarvestSchedule.ParamsDefinition;
    rid: 'ri.action.generate-harvest-schedule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-harvest-schedule';

    signatures: generateHarvestSchedule.Signatures;
  };
  apiName: 'generateHarvestSchedule';
  type: 'action';
  unsanitizedApiName: 'generate-harvest-schedule';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateHarvestSchedule: generateHarvestSchedule = {
  apiName: 'generateHarvestSchedule',
  type: 'action',
  unsanitizedApiName: 'generate-harvest-schedule',
  osdkMetadata: $osdkMetadata,
};
