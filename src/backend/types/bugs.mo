import Common "common";

module {
  public type BugId = Common.BugId;
  public type ProjectId = Common.ProjectId;

  // Custom column definition stored in settings
  public type ColumnDef = {
    name : Text;
    dataType : Text; // "text" | "number" | "boolean"
  };

  // A single custom column value on a bug
  public type CustomField = {
    columnName : Text;
    value : Text; // always stored as Text, frontend casts
  };

  public type Bug = {
    id : BugId;
    projectId : ProjectId;
    title : Text;
    description : Text;
    status : Text;
    priority : Text;
    severity : Text;
    imageUrl : ?Text;
    customFields : [CustomField];
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
    createdBy : Text;
    assignedTo : Text; // username assigned to this bug, empty string if unassigned
  };
};
