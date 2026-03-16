/* eslint-disable */
// @ts-nocheck
import type { ActorMethod } from '@icp-sdk/core/agent';
import type { IDL } from '@icp-sdk/core/candid';
import type { Principal } from '@icp-sdk/core/principal';

export interface SurveyResponse {
  'id' : bigint,
  'suggestions' : string,
  'name' : [] | [string],
  'usageFrequency' : string,
  'submittedAt' : bigint,
  'selectedFeatures' : Array<string>,
  'ageGroup' : string,
}
export interface UserProfile { 'name' : string }
export type UserRole = { 'admin' : null } | { 'user' : null } | { 'guest' : null };
export interface _SERVICE {
  '_initializeAccessControlWithSecret' : ActorMethod<[string], undefined>,
  'assignCallerUserRole' : ActorMethod<[Principal, UserRole], undefined>,
  'deleteResponse' : ActorMethod<[bigint], undefined>,
  'deleteResponseWithPassword' : ActorMethod<[bigint, string, string], undefined>,
  'getCallerUserProfile' : ActorMethod<[], [] | [UserProfile]>,
  'getCallerUserRole' : ActorMethod<[], UserRole>,
  'getResponseCount' : ActorMethod<[], bigint>,
  'getResponses' : ActorMethod<[], Array<SurveyResponse>>,
  'getResponsesWithPassword' : ActorMethod<[string, string], Array<SurveyResponse>>,
  'getUserProfile' : ActorMethod<[Principal], [] | [UserProfile]>,
  'isCallerAdmin' : ActorMethod<[], boolean>,
  'saveCallerUserProfile' : ActorMethod<[UserProfile], undefined>,
  'submitSurvey' : ActorMethod<[[] | [string], string, Array<string>, string, string], bigint>,
  'verifyAdminCredentials' : ActorMethod<[string, string], boolean>,
}
export declare const idlService: IDL.ServiceClass;
export declare const idlInitArgs: IDL.Type[];
export declare const idlFactory: IDL.InterfaceFactory;
export declare const init: (args: { IDL: typeof IDL }) => IDL.Type[];
