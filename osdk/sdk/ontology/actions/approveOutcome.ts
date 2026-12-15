import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveOutcome {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    outcomeCode: {
      displayName: 'OutcomeCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    processingDurationMs: {
      displayName: 'ProcessingDurationMs';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    regulatoryBasis: {
      displayName: 'RegulatoryBasis';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresEscalation: {
      displayName: 'RequiresEscalation';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reviewedAt: {
      displayName: 'ReviewedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Marks a compliance outcome as approved and records the reviewer timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly outcomeCode: ActionParam.PrimitiveType<'string'>;

    readonly processingDurationMs?: ActionParam.PrimitiveType<'integer'> | null;

    readonly regulatoryBasis: ActionParam.PrimitiveType<'string'>;

    readonly requiresEscalation?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reviewedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a compliance outcome as approved and records the reviewer timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveOutcome.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveOutcome.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a compliance outcome as approved and records the reviewer timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} outcomeCode
 * @param {ActionParam.PrimitiveType<"integer">} [processingDurationMs]
 * @param {ActionParam.PrimitiveType<"string">} regulatoryBasis
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresEscalation]
 * @param {ActionParam.PrimitiveType<"timestamp">} reviewedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveOutcome extends ActionDefinition<approveOutcome.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveOutcome';
    description: 'Marks a compliance outcome as approved and records the reviewer timestamp.';
    displayName: 'Approve Compliance Outcome';
    modifiedEntities: {
      ComplianceOutcome: {
        created: true;
        modified: false;
      };
    };
    parameters: approveOutcome.ParamsDefinition;
    rid: 'ri.action.approve-outcome';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-outcome';

    signatures: approveOutcome.Signatures;
  };
  apiName: 'approveOutcome';
  type: 'action';
  unsanitizedApiName: 'approve-outcome';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveOutcome: approveOutcome = {
  apiName: 'approveOutcome',
  type: 'action',
  unsanitizedApiName: 'approve-outcome',
  osdkMetadata: $osdkMetadata,
};
