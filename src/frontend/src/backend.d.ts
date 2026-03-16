import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SurveyResponse {
    id: bigint;
    suggestions: string;
    name?: string;
    usageFrequency: string;
    submittedAt: bigint;
    selectedFeatures: Array<string>;
    ageGroup: string;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteResponse(id: bigint): Promise<void>;
    deleteResponseWithPassword(id: bigint, username: string, password: string): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getResponseCount(): Promise<bigint>;
    getResponses(): Promise<Array<SurveyResponse>>;
    getResponsesWithPassword(username: string, password: string): Promise<Array<SurveyResponse>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitSurvey(name: string | null, ageGroup: string, selectedFeatures: Array<string>, usageFrequency: string, suggestions: string): Promise<bigint>;
    verifyAdminCredentials(username: string, password: string): Promise<boolean>;
}
