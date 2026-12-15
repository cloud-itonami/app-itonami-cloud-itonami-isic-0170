import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductWildlifeSurvey {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    conservationFlag: {
      displayName: 'ConservationFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    habitatConditionScore: {
      displayName: 'HabitatConditionScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    methodology: {
      displayName: 'Methodology';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    populationEstimate: {
      displayName: 'PopulationEstimate';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    regionCode: {
      displayName: 'RegionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestId: {
      displayName: 'RequestId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    surveyedAt: {
      displayName: 'SurveyedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    surveyId: {
      displayName: 'SurveyId';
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
  };

  /**
   * Records a wildlife population and habitat condition survey for a target region, including conservation flag assessment.
   */
  export interface Params {
    readonly conservationFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly habitatConditionScore: ActionParam.PrimitiveType<'double'>;

    readonly methodology?: ActionParam.PrimitiveType<'string'> | null;

    readonly populationEstimate: ActionParam.PrimitiveType<'integer'>;

    readonly regionCode: ActionParam.PrimitiveType<'string'>;

    readonly requestId?: ActionParam.PrimitiveType<'string'> | null;

    readonly surveyedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly surveyId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a wildlife population and habitat condition survey for a target region, including conservation flag assessment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductWildlifeSurvey.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductWildlifeSurvey.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a wildlife population and habitat condition survey for a target region, including conservation flag assessment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [conservationFlag]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} habitatConditionScore
 * @param {ActionParam.PrimitiveType<"string">} [methodology]
 * @param {ActionParam.PrimitiveType<"integer">} populationEstimate
 * @param {ActionParam.PrimitiveType<"string">} regionCode
 * @param {ActionParam.PrimitiveType<"string">} [requestId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [surveyedAt]
 * @param {ActionParam.PrimitiveType<"string">} surveyId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductWildlifeSurvey extends ActionDefinition<conductWildlifeSurvey.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductWildlifeSurvey';
    description: 'Records a wildlife population and habitat condition survey for a target region, including conservation flag assessment.';
    displayName: 'Conduct Wildlife Survey';
    modifiedEntities: {
      WildlifeSurvey: {
        created: true;
        modified: false;
      };
    };
    parameters: conductWildlifeSurvey.ParamsDefinition;
    rid: 'ri.action.conduct-wildlife-survey';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-wildlife-survey';

    signatures: conductWildlifeSurvey.Signatures;
  };
  apiName: 'conductWildlifeSurvey';
  type: 'action';
  unsanitizedApiName: 'conduct-wildlife-survey';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductWildlifeSurvey: conductWildlifeSurvey = {
  apiName: 'conductWildlifeSurvey',
  type: 'action',
  unsanitizedApiName: 'conduct-wildlife-survey',
  osdkMetadata: $osdkMetadata,
};
