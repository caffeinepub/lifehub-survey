import Map "mo:core/Map";
import Principal "mo:core/Principal";
import List "mo:core/List";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  public type SurveyResponse = {
    id : Nat;
    name : ?Text;
    ageGroup : Text;
    selectedFeatures : [Text];
    usageFrequency : Text;
    suggestions : Text;
    submittedAt : Int;
  };

  public type UserProfile = {
    name : Text;
  };

  let surveyResponses = Map.empty<Nat, SurveyResponse>();
  var nextId = 0;

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let userProfiles = Map.empty<Principal, UserProfile>();

  // Admin credentials (simple username/password)
  stable var adminUsername : Text = "admin";
  stable var adminPassword : Text = "lifehub2024";

  public query func verifyAdminCredentials(username : Text, password : Text) : async Bool {
    username == adminUsername and password == adminPassword;
  };

  // User profile management functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Survey functions - public (no auth required)
  public shared func submitSurvey(name : ?Text, ageGroup : Text, selectedFeatures : [Text], usageFrequency : Text, suggestions : Text) : async Nat {
    let id = nextId;
    let response : SurveyResponse = {
      id;
      name;
      ageGroup;
      selectedFeatures;
      usageFrequency;
      suggestions;
      submittedAt = Time.now();
    };
    surveyResponses.add(id, response);
    nextId += 1;
    id;
  };

  public query func getResponseCount() : async Nat {
    surveyResponses.size();
  };

  // Admin functions with password authentication
  public query func getResponsesWithPassword(username : Text, password : Text) : async [SurveyResponse] {
    if (username != adminUsername or password != adminPassword) {
      Runtime.trap("Unauthorized: Invalid credentials");
    };
    surveyResponses.values().toArray();
  };

  public func deleteResponseWithPassword(id : Nat, username : Text, password : Text) : async () {
    if (username != adminUsername or password != adminPassword) {
      Runtime.trap("Unauthorized: Invalid credentials");
    };
    if (not surveyResponses.containsKey(id)) {
      Runtime.trap("Survey response with id " # id.toText() # " does not exist");
    };
    surveyResponses.remove(id);
  };

  // Legacy admin-only functions (kept for compatibility)
  public query ({ caller }) func getResponses() : async [SurveyResponse] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can access all responses");
    };
    surveyResponses.values().toArray();
  };

  public shared ({ caller }) func deleteResponse(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete responses");
    };
    if (not surveyResponses.containsKey(id)) {
      Runtime.trap("Survey response with id " # id.toText() # " does not exist");
    };
    surveyResponses.remove(id);
  };
};
