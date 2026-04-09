import Common "common";

module {
  public type ActivityId = Common.ActivityId;

  public type ActionType = {
    #Created;
    #Updated;
    #Deleted;
  };

  public type ActivityEntry = {
    id : ActivityId;
    projectId : Common.ProjectId;
    bugId : ?Common.BugId;
    actionType : ActionType;
    fieldName : ?Text;
    oldValue : ?Text;
    newValue : ?Text;
    changedBy : Text; // username / principal text
    timestamp : Common.Timestamp;
  };
};
