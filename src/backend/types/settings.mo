module {
  public type DropdownKey = {
    #Status;
    #Priority;
    #Severity;
  };

  public type Settings = {
    statusValues : [Text];
    priorityValues : [Text];
    severityValues : [Text];
    customColumns : [{ name : Text; dataType : Text }];
  };
};
