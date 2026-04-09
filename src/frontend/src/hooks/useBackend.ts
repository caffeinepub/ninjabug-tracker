import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  Bug,
  BugId,
  CustomField,
  DropdownKey,
  Project,
  ProjectId,
} from "../backend";

function useBackendActor() {
  return useActor((canisterId: string) =>
    createActor(
      canisterId,
      async () => new Uint8Array(),
      async () => {
        throw new Error("download not supported");
      },
    ),
  );
}

/* ── Projects ── */
export function useProjects() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Project[]>({
    queryKey: ["projects"],
    queryFn: () => (actor ? actor.listProjects() : []),
    enabled: !!actor && !isFetching,
  });
}

export function useProject(id: ProjectId | null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Project | null>({
    queryKey: ["project", id?.toString()],
    queryFn: () => (actor && id != null ? actor.getProject(id) : null),
    enabled: !!actor && !isFetching && id != null,
  });
}

export function useCreateProject() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ name, assignees }: { name: string; assignees: string[] }) =>
      actor!.createProject(name, assignees),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["projects"] }),
  });
}

export function useUpdateProject() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      name,
      assignees,
    }: {
      id: ProjectId;
      name: string;
      assignees: string[];
    }) => actor!.updateProject(id, name, assignees),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["projects"] });
      qc.invalidateQueries({ queryKey: ["project"] });
    },
  });
}

export function useDeleteProject() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: ProjectId) => actor!.deleteProject(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["projects"] }),
  });
}

/* ── Bugs ── */
export function useBugs(projectId?: ProjectId | null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Bug[]>({
    queryKey: ["bugs", projectId?.toString() ?? "all"],
    queryFn: () => (actor ? actor.listBugs(projectId ?? null) : []),
    enabled: !!actor && !isFetching,
  });
}

export function useBug(id: BugId | null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Bug | null>({
    queryKey: ["bug", id?.toString()],
    queryFn: () => (actor && id != null ? actor.getBug(id) : null),
    enabled: !!actor && !isFetching && id != null,
  });
}

export function useFilterBugs(
  projectId: ProjectId | null,
  status: string | null,
  priority: string | null,
  severity: string | null,
) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Bug[]>({
    queryKey: [
      "bugs-filter",
      projectId?.toString(),
      status,
      priority,
      severity,
    ],
    queryFn: () =>
      actor ? actor.filterBugs(projectId, status, priority, severity) : [],
    enabled: !!actor && !isFetching,
  });
}

export function useSearchBugs(term: string) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Bug[]>({
    queryKey: ["bugs-search", term],
    queryFn: () => (actor && term ? actor.searchBugs(term) : []),
    enabled: !!actor && !isFetching && term.length > 0,
  });
}

export function useCreateBug() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      projectId: ProjectId;
      title: string;
      description: string;
      status: string;
      priority: string;
      severity: string;
      imageUrl: string | null;
      assignedTo: string;
    }) =>
      actor!.createBug(
        args.projectId,
        args.title,
        args.description,
        args.status,
        args.priority,
        args.severity,
        args.imageUrl,
        args.assignedTo,
      ),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["bugs"] }),
  });
}

export function useUpdateBug() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      id: BugId;
      title: string;
      description: string;
      status: string;
      priority: string;
      severity: string;
      imageUrl: string | null;
      customFields: CustomField[];
      assignedTo: string;
    }) =>
      actor!.updateBug(
        args.id,
        args.title,
        args.description,
        args.status,
        args.priority,
        args.severity,
        args.imageUrl,
        args.customFields,
        args.assignedTo,
      ),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["bugs"] });
      qc.invalidateQueries({ queryKey: ["bug"] });
    },
  });
}

export function useDeleteBug() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: BugId) => actor!.deleteBug(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["bugs"] }),
  });
}

/* ── Activity ── */
export function useActivity() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["activity"],
    queryFn: () => (actor ? actor.listActivity() : []),
    enabled: !!actor && !isFetching,
  });
}

export function useActivityByProject(projectId: ProjectId | null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["activity", projectId?.toString()],
    queryFn: () =>
      actor && projectId != null ? actor.listActivityByProject(projectId) : [],
    enabled: !!actor && !isFetching && projectId != null,
  });
}

/* ── Dashboard ── */
export function useDashboardStatusCounts(projectId: ProjectId | null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["dashboard-counts", projectId?.toString()],
    queryFn: () =>
      actor && projectId != null
        ? actor.getDashboardStatusCounts(projectId)
        : [],
    enabled: !!actor && !isFetching && projectId != null,
  });
}

export function useDashboardRecentActivity(projectId: ProjectId | null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["dashboard-activity", projectId?.toString()],
    queryFn: () =>
      actor && projectId != null
        ? actor.getDashboardRecentActivity(projectId)
        : [],
    enabled: !!actor && !isFetching && projectId != null,
  });
}

/** Fetch all bugs for a project to drive client-side pivots */
export function useDashboardBugs(projectId: ProjectId | null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Bug[]>({
    queryKey: ["dashboard-bugs", projectId?.toString()],
    queryFn: () =>
      actor && projectId != null ? actor.listBugs(projectId) : [],
    enabled: !!actor && !isFetching && projectId != null,
  });
}

/* ── Settings ── */
export function useSettings() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["settings"],
    queryFn: () => (actor ? actor.getSettings() : null),
    enabled: !!actor && !isFetching,
  });
}

export function useSetDropdownValues() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      key,
      values,
    }: {
      key: DropdownKey;
      values: string[];
    }) => actor!.setDropdownValues(key, values),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["settings"] }),
  });
}

/* ── Custom Columns ── */
export function useCustomColumns() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["custom-columns"],
    queryFn: () => (actor ? actor.listCustomColumns() : []),
    enabled: !!actor && !isFetching,
  });
}

export function useAddCustomColumn() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ name, dataType }: { name: string; dataType: string }) =>
      actor!.addCustomColumn(name, dataType),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["custom-columns"] }),
  });
}

export function useRemoveCustomColumn() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (name: string) => actor!.removeCustomColumn(name),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["custom-columns"] }),
  });
}
