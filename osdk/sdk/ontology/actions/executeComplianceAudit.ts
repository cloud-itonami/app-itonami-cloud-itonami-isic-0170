import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeComplianceAudit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditedAt: {
      displayName: 'AuditedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    auditId: {
      displayName: 'AuditId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditorId: {
      displayName: 'AuditorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    auditResult: {
      displayName: 'AuditResult';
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
    recordId: {
      displayName: 'RecordId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    remediationRequired: {
      displayName: 'RemediationRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    violationsCount: {
      displayName: 'ViolationsCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Runs a compliance audit against a harvest record chain, checking licensing, season, quota, and conservation requirements.
   */
  export interface Params {
    readonly auditedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly auditId: ActionParam.PrimitiveType<'string'>;

    readonly auditorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly auditResult: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly recordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly remediationRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly violationsCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs a compliance audit against a harvest record chain, checking licensing, season, quota, and conservation requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeComplianceAudit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeComplianceAudit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs a compliance audit against a harvest record chain, checking licensing, season, quota, and conservation requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} auditedAt
 * @param {ActionParam.PrimitiveType<"string">} auditId
 * @param {ActionParam.PrimitiveType<"string">} [auditorId]
 * @param {ActionParam.PrimitiveType<"string">} auditResult
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [recordId]
 * @param {ActionParam.PrimitiveType<"boolean">} [remediationRequired]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} violationsCount
 */
export interface executeComplianceAudit extends ActionDefinition<executeComplianceAudit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeComplianceAudit';
    description: 'Runs a compliance audit against a harvest record chain, checking licensing, season, quota, and conservation requirements.';
    displayName: 'Execute Compliance Audit';
    modifiedEntities: {
      ComplianceAudit: {
        created: true;
        modified: false;
      };
    };
    parameters: executeComplianceAudit.ParamsDefinition;
    rid: 'ri.action.execute-compliance-audit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-compliance-audit';

    signatures: executeComplianceAudit.Signatures;
  };
  apiName: 'executeComplianceAudit';
  type: 'action';
  unsanitizedApiName: 'execute-compliance-audit';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeComplianceAudit: executeComplianceAudit = {
  apiName: 'executeComplianceAudit',
  type: 'action',
  unsanitizedApiName: 'execute-compliance-audit',
  osdkMetadata: $osdkMetadata,
};
