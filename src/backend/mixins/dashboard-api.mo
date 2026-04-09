import DashboardLib "../lib/dashboard";
import ActivityLib "../lib/activity";
import BugLib "../lib/bugs";
import ActivityTypes "../types/activity";
import CommonTypes "../types/common";

mixin (
  bugState : BugLib.State,
  activityState : ActivityLib.State,
) {

  // Get bug status counts for a project (pivot data)
  public query func getDashboardStatusCounts(projectId : CommonTypes.ProjectId) : async [DashboardLib.StatusCount] {
    DashboardLib.getStatusCounts(bugState, projectId);
  };

  // Get recent activity entries for a project (up to 20)
  public query func getDashboardRecentActivity(projectId : CommonTypes.ProjectId) : async [ActivityTypes.ActivityEntry] {
    ActivityLib.recentByProject(activityState, projectId, 20);
  };
};
