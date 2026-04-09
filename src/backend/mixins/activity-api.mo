import ActivityLib "../lib/activity";
import ActivityTypes "../types/activity";
import CommonTypes "../types/common";

mixin (activityState : ActivityLib.State) {

  // List all activity entries
  public query func listActivity() : async [ActivityTypes.ActivityEntry] {
    ActivityLib.listAll(activityState);
  };

  // List activity for a specific project
  public query func listActivityByProject(projectId : CommonTypes.ProjectId) : async [ActivityTypes.ActivityEntry] {
    ActivityLib.listByProject(activityState, projectId);
  };

  // List activity for a project within a date range (timestamps in nanoseconds)
  public query func listActivityByProjectAndDateRange(
    projectId : CommonTypes.ProjectId,
    fromTs : CommonTypes.Timestamp,
    toTs : CommonTypes.Timestamp,
  ) : async [ActivityTypes.ActivityEntry] {
    ActivityLib.listByProjectAndDateRange(activityState, projectId, fromTs, toTs);
  };
};
