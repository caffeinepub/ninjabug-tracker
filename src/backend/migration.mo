import List "mo:core/List";
import NewBugTypes "types/bugs";
import NewProjectTypes "types/projects";

module {
  // ── Old types (inline copies from .old/src/backend/types/) ──────────────────

  type Timestamp = Int;
  type ProjectId = Nat;
  type BugId = Nat;

  type CustomField = { columnName : Text; value : Text };

  type OldBug = {
    id : BugId;
    projectId : ProjectId;
    title : Text;
    description : Text;
    status : Text;
    priority : Text;
    severity : Text;
    imageUrl : ?Text;
    customFields : [CustomField];
    createdAt : Timestamp;
    updatedAt : Timestamp;
    createdBy : Text;
    // NOTE: no assignedTo field in the old version
  };

  type OldProject = {
    id : ProjectId;
    name : Text;
    assignees : [Text];
    createdAt : Timestamp;
    updatedAt : Timestamp;
    // NOTE: no createdBy field in the old version
  };

  // ── State shapes ─────────────────────────────────────────────────────────────

  type OldBugState = {
    bugs : List.List<OldBug>;
    var nextId : Nat;
  };

  type OldProjectState = {
    projects : List.List<OldProject>;
    var nextId : Nat;
  };

  type OldActor = {
    bugState : OldBugState;
    projectState : OldProjectState;
  };

  type NewBugState = {
    bugs : List.List<NewBugTypes.Bug>;
    var nextId : Nat;
  };

  type NewProjectState = {
    projects : List.List<NewProjectTypes.Project>;
    var nextId : Nat;
  };

  type NewActor = {
    bugState : NewBugState;
    projectState : NewProjectState;
  };

  // ── Migration function ────────────────────────────────────────────────────────

  public func run(old : OldActor) : NewActor {
    let newBugs = old.bugState.bugs.map<OldBug, NewBugTypes.Bug>(
      func(b) { { b with assignedTo = "" } }
    );

    let newProjects = old.projectState.projects.map<OldProject, NewProjectTypes.Project>(
      func(p) { { p with createdBy = "" } }
    );

    {
      bugState = { bugs = newBugs; var nextId = old.bugState.nextId };
      projectState = { projects = newProjects; var nextId = old.projectState.nextId };
    };
  };
};
