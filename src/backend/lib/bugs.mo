import List "mo:core/List";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import Types "../types/bugs";
import CommonTypes "../types/common";

module {
  public type State = {
    bugs : List.List<Types.Bug>;
    var nextId : Nat;
  };

  public func newState() : State {
    { bugs = List.empty<Types.Bug>(); var nextId = 1 };
  };

  public func createBug(
    state : State,
    projectId : CommonTypes.ProjectId,
    title : Text,
    description : Text,
    status : Text,
    priority : Text,
    severity : Text,
    imageUrl : ?Text,
    caller : Text,
    assignedTo : Text,
  ) : Types.Bug {
    let now = Time.now();
    let bug : Types.Bug = {
      id = state.nextId;
      projectId;
      title;
      description;
      status;
      priority;
      severity;
      imageUrl;
      customFields = [];
      createdAt = now;
      updatedAt = now;
      createdBy = caller;
      assignedTo;
    };
    state.bugs.add(bug);
    state.nextId += 1;
    bug;
  };

  public func getBug(state : State, id : CommonTypes.BugId) : ?Types.Bug {
    state.bugs.find(func(b) { b.id == id });
  };

  public func listBugs(state : State) : [Types.Bug] {
    state.bugs.toArray();
  };

  public func listBugsByProject(state : State, projectId : CommonTypes.ProjectId) : [Types.Bug] {
    state.bugs.filter(func(b) { b.projectId == projectId }).toArray();
  };

  public func searchBugs(state : State, term : Text) : [Types.Bug] {
    let lower = term.toLower();
    // try numeric ID match first
    switch (Nat.fromText(term)) {
      case (?numId) {
        state.bugs.filter(func(b) {
          b.id == numId or b.title.toLower().contains(#text lower)
        }).toArray();
      };
      case null {
        state.bugs.filter(func(b) {
          b.title.toLower().contains(#text lower)
        }).toArray();
      };
    };
  };

  public func filterBugs(
    state : State,
    projectId : ?CommonTypes.ProjectId,
    status : ?Text,
    priority : ?Text,
    severity : ?Text,
  ) : [Types.Bug] {
    state.bugs.filter(func(b) {
      let matchProject = switch (projectId) {
        case (?pid) { b.projectId == pid };
        case null { true };
      };
      let matchStatus = switch (status) {
        case (?s) { b.status == s };
        case null { true };
      };
      let matchPriority = switch (priority) {
        case (?p) { b.priority == p };
        case null { true };
      };
      let matchSeverity = switch (severity) {
        case (?sv) { b.severity == sv };
        case null { true };
      };
      matchProject and matchStatus and matchPriority and matchSeverity;
    }).toArray();
  };

  public func updateBug(
    state : State,
    id : CommonTypes.BugId,
    title : Text,
    description : Text,
    status : Text,
    priority : Text,
    severity : Text,
    imageUrl : ?Text,
    customFields : [Types.CustomField],
    assignedTo : Text,
  ) : ?Types.Bug {
    var updated : ?Types.Bug = null;
    state.bugs.mapInPlace(func(b) {
      if (b.id == id) {
        let u = {
          b with
          title;
          description;
          status;
          priority;
          severity;
          imageUrl;
          customFields;
          assignedTo;
          updatedAt = Time.now();
        };
        updated := ?u;
        u;
      } else { b };
    });
    updated;
  };

  public func setCustomField(
    state : State,
    id : CommonTypes.BugId,
    columnName : Text,
    value : Text,
  ) : ?Types.Bug {
    var updated : ?Types.Bug = null;
    state.bugs.mapInPlace(func(b) {
      if (b.id == id) {
        // Replace existing field with same name, or append new one
        let existing = List.fromArray<Types.CustomField>(b.customFields);
        let colName = columnName;
        let filtered = existing.filter(func(cf : Types.CustomField) : Bool { cf.columnName != colName });
        filtered.add({ columnName; value });
        let u = { b with customFields = filtered.toArray(); updatedAt = Time.now() };
        updated := ?u;
        u;
      } else { b };
    });
    updated;
  };

  public func deleteBug(state : State, id : CommonTypes.BugId) : Bool {
    let sizeBefore = state.bugs.size();
    let filtered = state.bugs.filter(func(b) { b.id != id });
    state.bugs.clear();
    state.bugs.append(filtered);
    state.bugs.size() < sizeBefore;
  };
};
