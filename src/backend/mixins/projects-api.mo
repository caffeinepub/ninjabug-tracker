import ProjectLib "../lib/projects";
import ActivityLib "../lib/activity";
import ProjectTypes "../types/projects";
import CommonTypes "../types/common";

mixin (
  projectState : ProjectLib.State,
  activityState : ActivityLib.State,
) {

  // Create a new project
  public shared ({ caller }) func createProject(name : Text, assignees : [Text]) : async ProjectTypes.Project {
    let project = ProjectLib.createProject(projectState, name, assignees, caller.toText());
    ignore ActivityLib.logEntry(
      activityState,
      project.id,
      null,
      #Created,
      ?("project"),
      null,
      ?(name),
      caller.toText(),
    );
    project;
  };

  // List all projects
  public query func listProjects() : async [ProjectTypes.Project] {
    ProjectLib.listProjects(projectState);
  };

  // Get a single project by id
  public query func getProject(id : CommonTypes.ProjectId) : async ?ProjectTypes.Project {
    ProjectLib.getProject(projectState, id);
  };

  // Update project name and assignees
  public shared ({ caller }) func updateProject(
    id : CommonTypes.ProjectId,
    name : Text,
    assignees : [Text],
  ) : async ?ProjectTypes.Project {
    let result = ProjectLib.updateProject(projectState, id, name, assignees, null);
    switch (result) {
      case (?p) {
        ignore ActivityLib.logEntry(
          activityState,
          id,
          null,
          #Updated,
          ?("project"),
          null,
          ?(name),
          caller.toText(),
        );
      };
      case null {};
    };
    result;
  };

  // Delete a project
  public shared ({ caller }) func deleteProject(id : CommonTypes.ProjectId) : async Bool {
    let deleted = ProjectLib.deleteProject(projectState, id);
    if (deleted) {
      ignore ActivityLib.logEntry(
        activityState,
        id,
        null,
        #Deleted,
        ?("project"),
        null,
        null,
        caller.toText(),
      );
    };
    deleted;
  };
};
