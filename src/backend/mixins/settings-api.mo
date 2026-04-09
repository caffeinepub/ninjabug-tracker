import SettingsLib "../lib/settings";
import SettingsTypes "../types/settings";
import BugTypes "../types/bugs";

mixin (settingsState : SettingsLib.State) {

  // Get all settings (dropdown values + custom columns)
  public query func getSettings() : async SettingsTypes.Settings {
    SettingsLib.getSettings(settingsState);
  };

  // Set values for a configurable dropdown
  public shared ({ caller }) func setDropdownValues(key : SettingsTypes.DropdownKey, values : [Text]) : async () {
    SettingsLib.setDropdownValues(settingsState, key, values);
  };

  // Add a custom column to the bugs table
  public shared ({ caller }) func addCustomColumn(name : Text, dataType : Text) : async () {
    SettingsLib.addCustomColumn(settingsState, name, dataType);
  };

  // Remove a custom column from the bugs table
  public shared ({ caller }) func removeCustomColumn(name : Text) : async () {
    SettingsLib.removeCustomColumn(settingsState, name);
  };

  // List all custom column definitions
  public query func listCustomColumns() : async [BugTypes.ColumnDef] {
    SettingsLib.getCustomColumns(settingsState);
  };
};
