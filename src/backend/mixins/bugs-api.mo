import BugLib "../lib/bugs";
import ActivityLib "../lib/activity";
import BugTypes "../types/bugs";
import CommonTypes "../types/common";

mixin (
  bugState : BugLib.State,
  activityState : ActivityLib.State,
) {

  // Create a new bug
  public shared ({ caller }) func createBug(
    projectId : CommonTypes.ProjectId,
    title : Text,
    description : Text,
    status : Text,
    priority : Text,
    severity : Text,
    imageUrl : ?Text,
    assignedTo : Text,
  ) : async BugTypes.Bug {
    let bug = BugLib.createBug(
      bugState,
      projectId,
      title,
      description,
      status,
      priority,
      severity,
      imageUrl,
      caller.toText(),
      assignedTo,
    );
    ignore ActivityLib.logEntry(
      activityState,
      projectId,
      ?(bug.id),
      #Created,
      ?("bug"),
      null,
      ?(title),
      caller.toText(),
    );
    if (assignedTo != "") {
      ignore ActivityLib.logEntry(
        activityState,
        projectId,
        ?(bug.id),
        #Updated,
        ?("assignedTo"),
        null,
        ?(assignedTo),
        caller.toText(),
      );
    };
    bug;
  };

  // List all bugs (optionally within a project)
  public query func listBugs(projectId : ?CommonTypes.ProjectId) : async [BugTypes.Bug] {
    switch (projectId) {
      case (?pid) { BugLib.listBugsByProject(bugState, pid) };
      case null { BugLib.listBugs(bugState) };
    };
  };

  // Get a single bug by ID
  public query func getBug(id : CommonTypes.BugId) : async ?BugTypes.Bug {
    BugLib.getBug(bugState, id);
  };

  // Search bugs by ID (numeric string) or title substring
  public query func searchBugs(term : Text) : async [BugTypes.Bug] {
    BugLib.searchBugs(bugState, term);
  };

  // Filter bugs by project/status/priority/severity
  public query func filterBugs(
    projectId : ?CommonTypes.ProjectId,
    status : ?Text,
    priority : ?Text,
    severity : ?Text,
  ) : async [BugTypes.Bug] {
    BugLib.filterBugs(bugState, projectId, status, priority, severity);
  };

  // Update core bug fields
  public shared ({ caller }) func updateBug(
    id : CommonTypes.BugId,
    title : Text,
    description : Text,
    status : Text,
    priority : Text,
    severity : Text,
    imageUrl : ?Text,
    customFields : [BugTypes.CustomField],
    assignedTo : Text,
  ) : async ?BugTypes.Bug {
    // Capture old values for activity log
    let oldBug = BugLib.getBug(bugState, id);
    let result = BugLib.updateBug(
      bugState,
      id,
      title,
      description,
      status,
      priority,
      severity,
      imageUrl,
      customFields,
      assignedTo,
    );
    switch (result) {
      case (?b) {
        let projectId = b.projectId;
        // Log status change if applicable
        let oldStatus = switch (oldBug) { case (?ob) { ob.status }; case null { "" } };
        if (oldStatus != status) {
          ignore ActivityLib.logEntry(
            activityState,
            projectId,
            ?(id),
            #Updated,
            ?("status"),
            ?(oldStatus),
            ?(status),
            caller.toText(),
          );
        } else {
          ignore ActivityLib.logEntry(
            activityState,
            projectId,
            ?(id),
            #Updated,
            ?("bug"),
            null,
            ?(title),
            caller.toText(),
          );
        };
        // Log assignee change if applicable
        let oldAssignee = switch (oldBug) { case (?ob) { ob.assignedTo }; case null { "" } };
        if (oldAssignee != assignedTo) {
          ignore ActivityLib.logEntry(
            activityState,
            projectId,
            ?(id),
            #Updated,
            ?("assignedTo"),
            ?(oldAssignee),
            ?(assignedTo),
            caller.toText(),
          );
        };
      };
      case null {};
    };
    result;
  };

  // Delete a bug
  public shared ({ caller }) func deleteBug(id : CommonTypes.BugId) : async Bool {
    let oldBug = BugLib.getBug(bugState, id);
    let deleted = BugLib.deleteBug(bugState, id);
    if (deleted) {
      let projectId = switch (oldBug) { case (?b) { b.projectId }; case null { 0 } };
      ignore ActivityLib.logEntry(
        activityState,
        projectId,
        ?(id),
        #Deleted,
        ?("bug"),
        null,
        null,
        caller.toText(),
      );
    };
    deleted;
  };
};
