import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/projects";
import CommonTypes "../types/common";

module {
  public type State = {
    projects : List.List<Types.Project>;
    var nextId : Nat;
  };

  public func newState() : State {
    { projects = List.empty<Types.Project>(); var nextId = 1 };
  };

  public func createProject(
    state : State,
    name : Text,
    assignees : [Text],
    _caller : Text,
  ) : Types.Project {
    let now = Time.now();
    let project : Types.Project = {
      id = state.nextId;
      name;
      assignees;
      createdAt = now;
      updatedAt = now;
    };
    state.projects.add(project);
    state.nextId += 1;
    project;
  };

  public func getProject(state : State, id : CommonTypes.ProjectId) : ?Types.Project {
    state.projects.find(func(p) { p.id == id });
  };

  public func listProjects(state : State) : [Types.Project] {
    state.projects.toArray();
  };

  public func updateProject(
    state : State,
    id : CommonTypes.ProjectId,
    name : Text,
    assignees : [Text],
  ) : ?Types.Project {
    var updated : ?Types.Project = null;
    state.projects.mapInPlace(func(p) {
      if (p.id == id) {
        let u = { p with name; assignees; updatedAt = Time.now() };
        updated := ?u;
        u;
      } else { p };
    });
    updated;
  };

  public func deleteProject(state : State, id : CommonTypes.ProjectId) : Bool {
    let sizeBefore = state.projects.size();
    let filtered = state.projects.filter(func(p) { p.id != id });
    state.projects.clear();
    state.projects.append(filtered);
    state.projects.size() < sizeBefore;
  };
};
