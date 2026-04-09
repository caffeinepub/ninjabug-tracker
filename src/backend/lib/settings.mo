import List "mo:core/List";
import Array "mo:core/Array";
import Types "../types/settings";
import BugTypes "../types/bugs";

module {
  public type State = {
    var settings : Types.Settings;
  };

  public func newState() : State {
    {
      var settings = {
        statusValues = ["Open", "In Progress", "Resolved", "Closed"];
        priorityValues = ["Low", "Medium", "High"];
        severityValues = ["Minor", "Major", "Critical"];
        customColumns = [];
      };
    };
  };

  public func getSettings(state : State) : Types.Settings {
    state.settings;
  };

  public func setDropdownValues(state : State, key : Types.DropdownKey, values : [Text]) : () {
    let s = state.settings;
    state.settings := switch (key) {
      case (#Status) { { s with statusValues = values } };
      case (#Priority) { { s with priorityValues = values } };
      case (#Severity) { { s with severityValues = values } };
    };
  };

  public func addCustomColumn(state : State, name : Text, dataType : Text) : () {
    let s = state.settings;
    // avoid duplicates
    let exists = s.customColumns.any(func(c : { name : Text; dataType : Text }) : Bool { c.name == name });
    if (not exists) {
      let updated = List.fromArray<{ name : Text; dataType : Text }>(s.customColumns);
      updated.add({ name; dataType });
      state.settings := { s with customColumns = updated.toArray() };
    };
  };

  public func removeCustomColumn(state : State, name : Text) : () {
    let s = state.settings;
    state.settings := {
      s with
      customColumns = s.customColumns.filter(func(c : { name : Text; dataType : Text }) : Bool { c.name != name });
    };
  };

  public func getCustomColumns(state : State) : [BugTypes.ColumnDef] {
    state.settings.customColumns;
  };
};
