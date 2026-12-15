import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { HarvestRequest } from './HarvestRequest.js';
import type { HarvestSchedule } from './HarvestSchedule.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace WildlifeSurvey {
  export type PropertyKeys =
    | 'conservationFlag'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'habitatConditionScore'
    | 'methodology'
    | 'populationEstimate'
    | 'regionCode'
    | 'requestId'
    | 'surveyedAt'
    | 'surveyId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly initiatingRequest: $SingleLinkAccessor<HarvestRequest>;
    readonly schedules: HarvestSchedule.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConservationFlag'
     */
    readonly conservationFlag: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HabitatConditionScore'
     */
    readonly habitatConditionScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Methodology'
     */
    readonly methodology: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PopulationEstimate'
     */
    readonly populationEstimate: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegionCode'
     */
    readonly regionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestId'
     */
    readonly requestId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SurveyedAt'
     */
    readonly surveyedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SurveyId'
     */
    readonly surveyId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WildlifeSurvey, WildlifeSurvey.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WildlifeSurvey.Props = keyof WildlifeSurvey.Props,
  > = $Osdk.Instance<WildlifeSurvey, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WildlifeSurvey.Props = keyof WildlifeSurvey.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WildlifeSurvey extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WildlifeSurvey';
  primaryKeyApiName: 'surveyId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WildlifeSurvey.ObjectSet;
    props: WildlifeSurvey.Props;
    linksType: WildlifeSurvey.Links;
    strictProps: WildlifeSurvey.StrictProps;
    requiredProps: 'surveyId';
    apiName: 'WildlifeSurvey';
    description: 'A survey record documenting wildlife population density and habitat conditions in a target region.';
    displayName: 'Wildlife Population Survey';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      initiatingRequest: $ObjectMetadata.Link<HarvestRequest, false>;
      schedules: $ObjectMetadata.Link<HarvestSchedule, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'surveyId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConservationFlag'
       */
      conservationFlag: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HabitatConditionScore'
       */
      habitatConditionScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Methodology'
       */
      methodology: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PopulationEstimate'
       */
      populationEstimate: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegionCode'
       */
      regionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestId'
       */
      requestId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SurveyedAt'
       */
      surveyedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SurveyId'
       */
      surveyId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.WildlifeSurvey';
    status: 'ACTIVE';
    titleProperty: 'surveyId';
    type: 'object';
    visibility: undefined;
  };
}

export const WildlifeSurvey = {
  type: 'object',
  apiName: 'WildlifeSurvey',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'surveyId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WildlifeSurvey',
  },
} satisfies WildlifeSurvey & { internalDoNotUseMetadata: { rid: string } } as WildlifeSurvey;
