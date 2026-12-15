import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logHarvestRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditLedgerEntry: {
      displayName: 'AuditLedgerEntry';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    complianceVerified: {
      displayName: 'ComplianceVerified';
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
    harvestedAt: {
      displayName: 'HarvestedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    quantityHarvested: {
      displayName: 'QuantityHarvested';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    recordId: {
      displayName: 'RecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    speciesCode: {
      displayName: 'SpeciesCode';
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
   * Appends a harvest record to the audit ledger, documenting species, quantity, and compliance verification status.
   */
  export interface Params {
    readonly auditLedgerEntry?: ActionParam.PrimitiveType<'string'> | null;

    readonly complianceVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly harvestedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly operationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly quantityHarvested: ActionParam.PrimitiveType<'integer'>;

    readonly recordId: ActionParam.PrimitiveType<'string'>;

    readonly speciesCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a harvest record to the audit ledger, documenting species, quantity, and compliance verification status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logHarvestRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logHarvestRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a harvest record to the audit ledger, documenting species, quantity, and compliance verification status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [auditLedgerEntry]
 * @param {ActionParam.PrimitiveType<"boolean">} [complianceVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} harvestedAt
 * @param {ActionParam.PrimitiveType<"string">} [operationId]
 * @param {ActionParam.PrimitiveType<"integer">} quantityHarvested
 * @param {ActionParam.PrimitiveType<"string">} recordId
 * @param {ActionParam.PrimitiveType<"string">} speciesCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logHarvestRecord extends ActionDefinition<logHarvestRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logHarvestRecord';
    description: 'Appends a harvest record to the audit ledger, documenting species, quantity, and compliance verification status.';
    displayName: 'Log Harvest Record';
    modifiedEntities: {
      HarvestRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logHarvestRecord.ParamsDefinition;
    rid: 'ri.action.log-harvest-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-harvest-record';

    signatures: logHarvestRecord.Signatures;
  };
  apiName: 'logHarvestRecord';
  type: 'action';
  unsanitizedApiName: 'log-harvest-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const logHarvestRecord: logHarvestRecord = {
  apiName: 'logHarvestRecord',
  type: 'action',
  unsanitizedApiName: 'log-harvest-record',
  osdkMetadata: $osdkMetadata,
};
