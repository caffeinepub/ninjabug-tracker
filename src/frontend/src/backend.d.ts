import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type BugId = bigint;
export interface Settings {
    priorityValues: Array<string>;
    severityValues: Array<string>;
    customColumns: Array<{
        name: string;
        dataType: string;
    }>;
    statusValues: Array<string>;
}
export type Timestamp = bigint;
export type ActivityId = bigint;
export interface Bug {
    id: BugId;
    status: string;
    title: string;
    assignedTo: string;
    createdAt: Timestamp;
    createdBy: string;
    description: string;
    customFields: Array<CustomField>;
    updatedAt: Timestamp;
    imageUrl?: string;
    projectId: ProjectId;
    severity: string;
    priority: string;
}
export interface StatusCount {
    status: string;
    count: bigint;
}
export type ProjectId = bigint;
export interface CustomField {
    columnName: string;
    value: string;
}
export interface ColumnDef {
    name: string;
    dataType: string;
}
export interface Project {
    id: ProjectId;
    name: string;
    createdAt: Timestamp;
    createdBy: string;
    updatedAt: Timestamp;
    assignees: Array<string>;
}
export interface ActivityEntry {
    id: ActivityId;
    oldValue?: string;
    changedBy: string;
    newValue?: string;
    actionType: ActionType;
    projectId: ProjectId;
    timestamp: Timestamp;
    bugId?: BugId;
    fieldName?: string;
}
export enum ActionType {
    Updated = "Updated",
    Created = "Created",
    Deleted = "Deleted"
}
export enum DropdownKey {
    Status = "Status",
    Severity = "Severity",
    Priority = "Priority"
}
export interface backendInterface {
    addCustomColumn(name: string, dataType: string): Promise<void>;
    createBug(projectId: ProjectId, title: string, description: string, status: string, priority: string, severity: string, imageUrl: string | null, assignedTo: string): Promise<Bug>;
    createProject(name: string, assignees: Array<string>): Promise<Project>;
    deleteBug(id: BugId): Promise<boolean>;
    deleteProject(id: ProjectId): Promise<boolean>;
    filterBugs(projectId: ProjectId | null, status: string | null, priority: string | null, severity: string | null): Promise<Array<Bug>>;
    getBug(id: BugId): Promise<Bug | null>;
    getDashboardRecentActivity(projectId: ProjectId): Promise<Array<ActivityEntry>>;
    getDashboardStatusCounts(projectId: ProjectId): Promise<Array<StatusCount>>;
    getProject(id: ProjectId): Promise<Project | null>;
    getSettings(): Promise<Settings>;
    listActivity(): Promise<Array<ActivityEntry>>;
    listActivityByProject(projectId: ProjectId): Promise<Array<ActivityEntry>>;
    listActivityByProjectAndDateRange(projectId: ProjectId, fromTs: Timestamp, toTs: Timestamp): Promise<Array<ActivityEntry>>;
    listBugs(projectId: ProjectId | null): Promise<Array<Bug>>;
    listCustomColumns(): Promise<Array<ColumnDef>>;
    listProjects(): Promise<Array<Project>>;
    removeCustomColumn(name: string): Promise<void>;
    searchBugs(term: string): Promise<Array<Bug>>;
    setDropdownValues(key: DropdownKey, values: Array<string>): Promise<void>;
    updateBug(id: BugId, title: string, description: string, status: string, priority: string, severity: string, imageUrl: string | null, customFields: Array<CustomField>, assignedTo: string): Promise<Bug | null>;
    updateProject(id: ProjectId, name: string, assignees: Array<string>): Promise<Project | null>;
}
