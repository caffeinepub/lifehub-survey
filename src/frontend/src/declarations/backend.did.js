/* eslint-disable */
// @ts-nocheck
import { IDL } from '@icp-sdk/core/candid';

export const UserRole = IDL.Variant({ 'admin': IDL.Null, 'user': IDL.Null, 'guest': IDL.Null });
export const UserProfile = IDL.Record({ 'name': IDL.Text });
export const SurveyResponse = IDL.Record({
  'id': IDL.Nat,
  'suggestions': IDL.Text,
  'name': IDL.Opt(IDL.Text),
  'usageFrequency': IDL.Text,
  'submittedAt': IDL.Int,
  'selectedFeatures': IDL.Vec(IDL.Text),
  'ageGroup': IDL.Text,
});

export const idlService = IDL.Service({
  '_initializeAccessControlWithSecret': IDL.Func([IDL.Text], [], []),
  'assignCallerUserRole': IDL.Func([IDL.Principal, UserRole], [], []),
  'deleteResponse': IDL.Func([IDL.Nat], [], []),
  'deleteResponseWithPassword': IDL.Func([IDL.Nat, IDL.Text, IDL.Text], [], []),
  'getCallerUserProfile': IDL.Func([], [IDL.Opt(UserProfile)], ['query']),
  'getCallerUserRole': IDL.Func([], [UserRole], ['query']),
  'getResponseCount': IDL.Func([], [IDL.Nat], ['query']),
  'getResponses': IDL.Func([], [IDL.Vec(SurveyResponse)], ['query']),
  'getResponsesWithPassword': IDL.Func([IDL.Text, IDL.Text], [IDL.Vec(SurveyResponse)], ['query']),
  'getUserProfile': IDL.Func([IDL.Principal], [IDL.Opt(UserProfile)], ['query']),
  'isCallerAdmin': IDL.Func([], [IDL.Bool], ['query']),
  'saveCallerUserProfile': IDL.Func([UserProfile], [], []),
  'submitSurvey': IDL.Func([IDL.Opt(IDL.Text), IDL.Text, IDL.Vec(IDL.Text), IDL.Text, IDL.Text], [IDL.Nat], []),
  'verifyAdminCredentials': IDL.Func([IDL.Text, IDL.Text], [IDL.Bool], ['query']),
});

export const idlInitArgs = [];

export const idlFactory = ({ IDL }) => {
  const UserRole = IDL.Variant({ 'admin': IDL.Null, 'user': IDL.Null, 'guest': IDL.Null });
  const UserProfile = IDL.Record({ 'name': IDL.Text });
  const SurveyResponse = IDL.Record({
    'id': IDL.Nat,
    'suggestions': IDL.Text,
    'name': IDL.Opt(IDL.Text),
    'usageFrequency': IDL.Text,
    'submittedAt': IDL.Int,
    'selectedFeatures': IDL.Vec(IDL.Text),
    'ageGroup': IDL.Text,
  });
  return IDL.Service({
    '_initializeAccessControlWithSecret': IDL.Func([IDL.Text], [], []),
    'assignCallerUserRole': IDL.Func([IDL.Principal, UserRole], [], []),
    'deleteResponse': IDL.Func([IDL.Nat], [], []),
    'deleteResponseWithPassword': IDL.Func([IDL.Nat, IDL.Text, IDL.Text], [], []),
    'getCallerUserProfile': IDL.Func([], [IDL.Opt(UserProfile)], ['query']),
    'getCallerUserRole': IDL.Func([], [UserRole], ['query']),
    'getResponseCount': IDL.Func([], [IDL.Nat], ['query']),
    'getResponses': IDL.Func([], [IDL.Vec(SurveyResponse)], ['query']),
    'getResponsesWithPassword': IDL.Func([IDL.Text, IDL.Text], [IDL.Vec(SurveyResponse)], ['query']),
    'getUserProfile': IDL.Func([IDL.Principal], [IDL.Opt(UserProfile)], ['query']),
    'isCallerAdmin': IDL.Func([], [IDL.Bool], ['query']),
    'saveCallerUserProfile': IDL.Func([UserProfile], [], []),
    'submitSurvey': IDL.Func([IDL.Opt(IDL.Text), IDL.Text, IDL.Vec(IDL.Text), IDL.Text, IDL.Text], [IDL.Nat], []),
    'verifyAdminCredentials': IDL.Func([IDL.Text, IDL.Text], [IDL.Bool], ['query']),
  });
};

export const init = ({ IDL }) => { return []; };
