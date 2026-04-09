export type {
  Bug,
  BugId,
  Project,
  ProjectId,
  ActivityEntry,
  ActivityId,
  Settings,
  StatusCount,
  CustomField,
  ColumnDef,
  Timestamp,
} from "../backend";

export { ActionType, DropdownKey } from "../backend";

export type FilterState = {
  projectId: bigint | null;
  status: string | null;
  priority: string | null;
  severity: string | null;
  search: string;
};
