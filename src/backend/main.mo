import ProjectLib "lib/projects";
import BugLib "lib/bugs";
import ActivityLib "lib/activity";
import SettingsLib "lib/settings";

import ProjectsApi "mixins/projects-api";
import BugsApi "mixins/bugs-api";
import ActivityApi "mixins/activity-api";
import SettingsApi "mixins/settings-api";
import DashboardApi "mixins/dashboard-api";
import Migration "migration";

(with migration = Migration.run)
actor {
  // --- State ---
  let projectState = ProjectLib.newState();
  let bugState = BugLib.newState();
  let activityState = ActivityLib.newState();
  let settingsState = SettingsLib.newState();

  // --- Mixin composition ---
  include ProjectsApi(projectState, activityState);
  include BugsApi(bugState, activityState);
  include ActivityApi(activityState);
  include SettingsApi(settingsState);
  include DashboardApi(bugState, activityState);
};
