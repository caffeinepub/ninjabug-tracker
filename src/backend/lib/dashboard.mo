import Map "mo:core/Map";
import BugLib "bugs";
import ActivityLib "activity";
import CommonTypes "../types/common";
import ActivityTypes "../types/activity";

module {
  public type StatusCount = {
    status : Text;
    count : Nat;
  };

  public func getStatusCounts(
    bugState : BugLib.State,
    projectId : CommonTypes.ProjectId,
  ) : [StatusCount] {
    let counts = Map.empty<Text, Nat>();
    bugState.bugs.forEach(func(b) {
      if (b.projectId == projectId) {
        let current = switch (counts.get(b.status)) {
          case (?n) { n };
          case null { 0 };
        };
        counts.add(b.status, current + 1);
      };
    });
    counts.toArray().map<(Text, Nat), StatusCount>(func((status, count)) {
      { status; count };
    });
  };
};
