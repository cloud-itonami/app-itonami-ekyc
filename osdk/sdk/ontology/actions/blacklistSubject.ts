import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace blacklistSubject {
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
    isBlacklisted: {
      displayName: 'IsBlacklisted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    nationalityCode: {
      displayName: 'NationalityCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    subjectName: {
      displayName: 'SubjectName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalVerificationAttempts: {
      displayName: 'TotalVerificationAttempts';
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
   * Sets isBlacklisted to true and prevents further verification sessions from being created.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBlacklisted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nationalityCode: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly subjectName: ActionParam.PrimitiveType<'string'>;

    readonly totalVerificationAttempts?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets isBlacklisted to true and prevents further verification sessions from being created.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: blacklistSubject.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<blacklistSubject.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets isBlacklisted to true and prevents further verification sessions from being created.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isBlacklisted]
 * @param {ActionParam.PrimitiveType<"string">} nationalityCode
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} subjectName
 * @param {ActionParam.PrimitiveType<"integer">} [totalVerificationAttempts]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface blacklistSubject extends ActionDefinition<blacklistSubject.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'blacklistSubject';
    description: 'Sets isBlacklisted to true and prevents further verification sessions from being created.';
    displayName: 'Blacklist Identity Subject';
    modifiedEntities: {
      IdentitySubject: {
        created: true;
        modified: false;
      };
    };
    parameters: blacklistSubject.ParamsDefinition;
    rid: 'ri.action.blacklist-subject';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'blacklist-subject';

    signatures: blacklistSubject.Signatures;
  };
  apiName: 'blacklistSubject';
  type: 'action';
  unsanitizedApiName: 'blacklist-subject';
  osdkMetadata: typeof $osdkMetadata;
}

export const blacklistSubject: blacklistSubject = {
  apiName: 'blacklistSubject',
  type: 'action',
  unsanitizedApiName: 'blacklist-subject',
  osdkMetadata: $osdkMetadata,
};
