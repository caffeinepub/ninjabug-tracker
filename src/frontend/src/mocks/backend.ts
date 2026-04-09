import type { backendInterface, Bug, Project, ActivityEntry, Settings, StatusCount, ColumnDef } from "../backend";
import { ActionType, DropdownKey } from "../backend";

const now = BigInt(Date.now()) * BigInt(1_000_000);

const sampleProjects: Project[] = [
  {
    id: BigInt(1),
    name: "Ninja Bug Tracker",
    createdAt: now,
    updatedAt: now,
    assignees: ["shadow_dev", "code_ninja"],
    createdBy: "shadow_dev",
  },
  {
    id: BigInt(2),
    name: "Stealth UI Revamp",
    createdAt: now,
    updatedAt: now,
    assignees: ["blade_designer"],
    createdBy: "blade_designer",
  },
];

const sampleBugs: Bug[] = [
  {
    id: BigInt(1),
    projectId: BigInt(1),
    title: "Login page crashes on mobile",
    description: "When opening the login page on iOS Safari, the app crashes immediately.",
    status: "Open",
    priority: "High",
    severity: "Critical",
    createdBy: "shadow_dev",
    assignedTo: "code_ninja",
    createdAt: now,
    updatedAt: now,
    customFields: [],
  },
  {
    id: BigInt(2),
    projectId: BigInt(1),
    title: "Dashboard chart not rendering",
    description: "Pie chart in the dashboard shows a blank area after data loads.",
    status: "In Progress",
    priority: "Medium",
    severity: "Major",
    createdBy: "code_ninja",
    assignedTo: "shadow_dev",
    createdAt: now,
    updatedAt: now,
    customFields: [],
  },
  {
    id: BigInt(3),
    projectId: BigInt(2),
    title: "Tooltip text too small",
    description: "Ninja tooltips are unreadable on high-DPI screens.",
    status: "Resolved",
    priority: "Low",
    severity: "Minor",
    createdBy: "blade_designer",
    assignedTo: "",
    createdAt: now,
    updatedAt: now,
    customFields: [],
  },
];

const sampleActivity: ActivityEntry[] = [
  {
    id: BigInt(1),
    actionType: ActionType.Created,
    changedBy: "shadow_dev",
    projectId: BigInt(1),
    bugId: BigInt(1),
    fieldName: "status",
    oldValue: undefined,
    newValue: "Open",
    timestamp: now,
  },
  {
    id: BigInt(2),
    actionType: ActionType.Updated,
    changedBy: "code_ninja",
    projectId: BigInt(1),
    bugId: BigInt(2),
    fieldName: "status",
    oldValue: "Open",
    newValue: "In Progress",
    timestamp: now,
  },
  {
    id: BigInt(3),
    actionType: ActionType.Updated,
    changedBy: "blade_designer",
    projectId: BigInt(2),
    bugId: BigInt(3),
    fieldName: "status",
    oldValue: "In Progress",
    newValue: "Resolved",
    timestamp: now,
  },
];

const sampleSettings: Settings = {
  statusValues: ["Open", "In Progress", "Resolved", "Closed"],
  priorityValues: ["Low", "Medium", "High", "Critical"],
  severityValues: ["Minor", "Major", "Critical", "Blocker"],
  customColumns: [],
};

export const mockBackend: backendInterface = {
  listProjects: async () => sampleProjects,
  createProject: async (name, assignees) => ({
    id: BigInt(Date.now()),
    name,
    assignees,
    createdAt: now,
    updatedAt: now,
    createdBy: "current_user",
  }),
  getProject: async (id) => sampleProjects.find((p) => p.id === id) ?? null,
  updateProject: async (id, name, assignees) => {
    const p = sampleProjects.find((p) => p.id === id);
    return p ? { ...p, name, assignees, updatedAt: now } : null;
  },
  deleteProject: async () => true,

  listBugs: async () => sampleBugs,
  createBug: async (projectId, title, description, status, priority, severity, imageUrl, assignedTo) => ({
    id: BigInt(Date.now()),
    projectId,
    title,
    description,
    status,
    priority,
    severity,
    imageUrl: imageUrl ?? undefined,
    createdBy: "current_user",
    assignedTo: assignedTo ?? "",
    createdAt: now,
    updatedAt: now,
    customFields: [],
  }),
  getBug: async (id) => sampleBugs.find((b) => b.id === id) ?? null,
  updateBug: async (id, title, description, status, priority, severity, imageUrl, customFields, assignedTo) => {
    const b = sampleBugs.find((b) => b.id === id);
    return b ? { ...b, title, description, status, priority, severity, imageUrl: imageUrl ?? undefined, customFields, assignedTo: assignedTo ?? "", updatedAt: now } : null;
  },
  deleteBug: async () => true,
  filterBugs: async (projectId, status, priority, severity) =>
    sampleBugs.filter((b) => {
      if (projectId !== null && b.projectId !== projectId) return false;
      if (status !== null && b.status !== status) return false;
      if (priority !== null && b.priority !== priority) return false;
      if (severity !== null && b.severity !== severity) return false;
      return true;
    }),
  searchBugs: async (term) =>
    sampleBugs.filter(
      (b) =>
        b.title.toLowerCase().includes(term.toLowerCase()) ||
        b.id.toString().includes(term)
    ),

  listActivity: async () => sampleActivity,
  listActivityByProject: async (projectId) =>
    sampleActivity.filter((a) => a.projectId === projectId),
  listActivityByProjectAndDateRange: async (projectId) =>
    sampleActivity.filter((a) => a.projectId === projectId),

  getDashboardStatusCounts: async (): Promise<StatusCount[]> => [
    { status: "Open", count: BigInt(1) },
    { status: "In Progress", count: BigInt(1) },
    { status: "Resolved", count: BigInt(1) },
  ],
  getDashboardRecentActivity: async () => sampleActivity,

  getSettings: async () => sampleSettings,
  setDropdownValues: async () => undefined,

  listCustomColumns: async (): Promise<ColumnDef[]> => [],
  addCustomColumn: async () => undefined,
  removeCustomColumn: async () => undefined,
};
