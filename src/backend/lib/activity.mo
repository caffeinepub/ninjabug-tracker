import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/activity";
import CommonTypes "../types/common";

module {
  public type State = {
    entries : List.List<Types.ActivityEntry>;
    var nextId : Nat;
  };

  public func newState() : State {
    { entries = List.empty<Types.ActivityEntry>(); var nextId = 1 };
  };

  public func logEntry(
    state : State,
    projectId : CommonTypes.ProjectId,
    bugId : ?CommonTypes.BugId,
    actionType : Types.ActionType,
    fieldName : ?Text,
    oldValue : ?Text,
    newValue : ?Text,
    changedBy : Text,
  ) : Types.ActivityEntry {
    let entry : Types.ActivityEntry = {
      id = state.nextId;
      projectId;
      bugId;
      actionType;
      fieldName;
      oldValue;
      newValue;
      changedBy;
      timestamp = Time.now();
    };
    state.entries.add(entry);
    state.nextId += 1;
    entry;
  };

  public func listAll(state : State) : [Types.ActivityEntry] {
    state.entries.toArray();
  };

  public func listByProject(state : State, projectId : CommonTypes.ProjectId) : [Types.ActivityEntry] {
    state.entries.filter(func(e) { e.projectId == projectId }).toArray();
  };

  public func listByProjectAndDateRange(
    state : State,
    projectId : CommonTypes.ProjectId,
    fromTs : CommonTypes.Timestamp,
    toTs : CommonTypes.Timestamp,
  ) : [Types.ActivityEntry] {
    state.entries.filter(func(e) {
      e.projectId == projectId and e.timestamp >= fromTs and e.timestamp <= toTs
    }).toArray();
  };

  public func recentByProject(state : State, projectId : CommonTypes.ProjectId, limit : Nat) : [Types.ActivityEntry] {
    let all = state.entries.filter(func(e) { e.projectId == projectId }).toArray();
    let size = all.size();
    if (size <= limit) { all } else {
      // Return the last `limit` entries (most recent)
      all.sliceToArray(size - limit : Int, size);
    };
  };
};
