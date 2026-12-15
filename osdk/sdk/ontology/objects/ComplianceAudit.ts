import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { HarvestRecord } from './HarvestRecord.js';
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

export namespace ComplianceAudit {
  export type PropertyKeys =
    | 'auditedAt'
    | 'auditId'
    | 'auditorId'
    | 'auditResult'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'recordId'
    | 'remediationRequired'
    | 'updatedAt'
    | 'validationDigest'
    | 'violationsCount';

  export interface Links {
    readonly subjectRecord: $SingleLinkAccessor<HarvestRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuditedAt'
     */
    readonly auditedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AuditId'
     */
    readonly auditId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AuditorId'
     */
    readonly auditorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AuditResult'
     */
    readonly auditResult: $PropType['string'] | undefined;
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
     *   display name: 'RecordId'
     */
    readonly recordId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RemediationRequired'
     */
    readonly remediationRequired: $PropType['boolean'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'ViolationsCount'
     */
    readonly violationsCount: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ComplianceAudit, ComplianceAudit.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceAudit.Props = keyof ComplianceAudit.Props,
  > = $Osdk.Instance<ComplianceAudit, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceAudit.Props = keyof ComplianceAudit.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ComplianceAudit extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ComplianceAudit';
  primaryKeyApiName: 'auditId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ComplianceAudit.ObjectSet;
    props: ComplianceAudit.Props;
    linksType: ComplianceAudit.Links;
    strictProps: ComplianceAudit.StrictProps;
    requiredProps: 'auditId';
    apiName: 'ComplianceAudit';
    description: 'An audit record verifying that a harvest operation chain met all regulatory, conservation, and licensing requirements.';
    displayName: 'Compliance Audit';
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
      subjectRecord: $ObjectMetadata.Link<HarvestRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'auditId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuditedAt'
       */
      auditedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuditId'
       */
      auditId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuditorId'
       */
      auditorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuditResult'
       */
      auditResult: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'RecordId'
       */
      recordId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RemediationRequired'
       */
      remediationRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'ViolationsCount'
       */
      violationsCount: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.ComplianceAudit';
    status: 'ACTIVE';
    titleProperty: 'auditId';
    type: 'object';
    visibility: undefined;
  };
}

export const ComplianceAudit = {
  type: 'object',
  apiName: 'ComplianceAudit',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'auditId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ComplianceAudit',
  },
} satisfies ComplianceAudit & { internalDoNotUseMetadata: { rid: string } } as ComplianceAudit;
