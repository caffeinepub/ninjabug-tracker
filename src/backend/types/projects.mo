import Common "common";

module {
  public type ProjectId = Common.ProjectId;

  public type Project = {
    id : ProjectId;
    name : Text;
    assignees : [Text]; // comma-split usernames
    createdBy : Text;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };
};
