import Common "common";

module {
  public type ProjectId = Common.ProjectId;

  public type Project = {
    id : ProjectId;
    name : Text;
    assignees : [Text]; // comma-split usernames
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };
};
