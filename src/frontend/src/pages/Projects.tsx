import { NinjaTooltip } from "@/components/ui/NinjaTooltip";
import { Button } from "@/components/ui/button";

/** Extract a human-readable message from any thrown value. */
function getErrorMessage(err: unknown, fallback = "Operation failed"): string {
  if (err instanceof Error) {
    // Canister rejections embed the reason after "Reject text:" or "Call was rejected"
    const match =
      err.message.match(/Reject text:\s*(.+)/i) ??
      err.message.match(/Error: (.+)/i);
    return match ? match[1].trim() : err.message || fallback;
  }
  if (typeof err === "string" && err.length > 0) return err;
  return fallback;
}
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useCreateProject,
  useDeleteProject,
  useProjects,
  useUpdateProject,
} from "@/hooks/useBackend";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";
import {
  FolderKanban,
  Pencil,
  Plus,
  Trash2,
  User,
  Users,
  Zap,
} from "lucide-react";
import type React from "react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

/* ─── Project Card ────────────────────────────────────────── */
function ProjectCard({
  project,
  onEdit,
  onDelete,
}: {
  project: Project;
  onEdit: (p: Project) => void;
  onDelete: (p: Project) => void;
}) {
  return (
    <div
      data-ocid="project-card"
      className={cn("card-ninja group relative p-0", "animate-ninja-pop")}
    >
      {/* Yellow top accent bar */}
      <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-accent to-transparent opacity-70 group-hover:opacity-100 transition-opacity" />

      <div className="p-5">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                "bg-accent/10 border border-accent/30 text-accent",
                "group-hover:bg-accent/20 group-hover:border-accent/60 transition-all duration-200",
              )}
            >
              <FolderKanban className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="font-display text-base text-foreground truncate tracking-widest uppercase font-medium">
                {project.name}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5 font-mono">
                <span className="text-accent/70">#</span>
                {project.id.toString().padStart(4, "0")}
              </p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
            <NinjaTooltip content="Edit Project" side="top">
              <button
                type="button"
                data-ocid="project-edit-btn"
                onClick={() => onEdit(project)}
                aria-label="Edit project"
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-lg",
                  "border border-transparent hover:border-accent/40",
                  "hover:bg-accent/15 hover:text-accent text-muted-foreground",
                  "btn-pop transition-all duration-150",
                )}
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
            </NinjaTooltip>
            <NinjaTooltip content="Delete Project" side="top">
              <button
                type="button"
                data-ocid="project-delete-btn"
                onClick={() => onDelete(project)}
                aria-label="Delete project"
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-lg",
                  "border border-transparent hover:border-destructive/40",
                  "hover:bg-destructive/15 hover:text-destructive text-muted-foreground",
                  "btn-pop transition-all duration-150",
                )}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </NinjaTooltip>
          </div>
        </div>

        {/* Assignees */}
        {project.assignees.length > 0 ? (
          <div className="mt-4 pt-3 border-t border-border/50 flex items-center gap-2">
            <Users className="h-3.5 w-3.5 text-accent/60 shrink-0" />
            <div className="flex flex-wrap gap-1.5 min-w-0">
              {project.assignees.map((a) => (
                <span
                  key={a}
                  className={cn(
                    "inline-flex items-center rounded-sm px-2 py-0.5 text-xs font-mono",
                    "bg-accent/8 border border-accent/20 text-accent/80",
                    "group-hover:border-accent/40 group-hover:text-accent transition-colors",
                  )}
                >
                  {a}
                </span>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-4 pt-3 border-t border-border/50 flex items-center gap-2">
            <Users className="h-3.5 w-3.5 text-muted-foreground/30 shrink-0" />
            <span className="text-xs text-muted-foreground/40 italic">
              No assignees
            </span>
          </div>
        )}

        {/* Created By */}
        {project.createdBy && (
          <div className="mt-2 flex items-center gap-2">
            <User className="h-3.5 w-3.5 text-muted-foreground/40 shrink-0" />
            <span className="text-xs text-muted-foreground/50 font-mono">
              Created by{" "}
              <span className="text-muted-foreground/70">
                {project.createdBy}
              </span>
            </span>
          </div>
        )}
      </div>

      {/* Bottom yellow pulse line on hover */}
      <div className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full bg-accent/50 transition-all duration-300" />
    </div>
  );
}

/* ─── Project Dialog ─────────────────────────────────────── */
function ProjectDialog({
  open,
  onClose,
  editProject,
}: {
  open: boolean;
  onClose: () => void;
  editProject: Project | null;
}) {
  const [name, setName] = useState(editProject?.name ?? "");
  const [assignees, setAssignees] = useState(
    editProject?.assignees.join(", ") ?? "",
  );

  // Sync form state whenever editProject changes (e.g. closing A and opening B)
  useEffect(() => {
    setName(editProject?.name ?? "");
    setAssignees(editProject?.assignees.join(", ") ?? "");
  }, [editProject]);

  const createMutation = useCreateProject();
  const updateMutation = useUpdateProject();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const assigneeList = assignees
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    try {
      if (editProject) {
        await updateMutation.mutateAsync({
          id: editProject.id,
          name,
          assignees: assigneeList,
        });
        toast.success("Project updated");
      } else {
        await createMutation.mutateAsync({ name, assignees: assigneeList });
        toast.success("Project created");
      }
      onClose();
    } catch (err) {
      console.error(err);
      const action = editProject ? "update" : "create";
      toast.error(`Failed to ${action} project: ${getErrorMessage(err)}`);
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="bg-card border-border max-w-md p-0 overflow-hidden"
        style={{
          boxShadow:
            "0 0 40px oklch(var(--accent) / 0.12), 0 8px 32px oklch(0 0 0 / 0.6)",
        }}
      >
        {/* Yellow header bar */}
        <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-accent to-transparent" />

        <div className="p-6">
          <DialogHeader className="mb-5">
            <DialogTitle className="flex items-center gap-2.5 text-foreground font-display text-base uppercase tracking-widest">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 border border-accent/30">
                <Zap className="h-4 w-4 text-accent" />
              </span>
              {editProject ? "Edit Project" : "New Project"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label
                htmlFor="proj-name"
                className="text-xs font-mono uppercase tracking-widest text-accent/70"
              >
                Project Name
              </Label>
              <Input
                id="proj-name"
                data-ocid="project-name-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Phoenix Backend"
                required
                className="bg-input border-border h-10 font-body placeholder:text-muted-foreground/40"
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="proj-assignees"
                className="text-xs font-mono uppercase tracking-widest text-accent/70"
              >
                Assignees
                <span className="ml-2 text-muted-foreground/50 normal-case tracking-normal">
                  (comma separated)
                </span>
              </Label>
              <Input
                id="proj-assignees"
                data-ocid="project-assignees-input"
                value={assignees}
                onChange={(e) => setAssignees(e.target.value)}
                placeholder="Alice, Bob, Charlie"
                className="bg-input border-border h-10 font-body placeholder:text-muted-foreground/40"
              />
            </div>

            {/* Created By — read-only, only shown when editing */}
            {editProject?.createdBy && (
              <div className="space-y-2">
                <Label className="text-xs font-mono uppercase tracking-widest text-muted-foreground/50">
                  Created By
                </Label>
                <div className="flex items-center gap-2 rounded-lg border border-border/40 bg-muted/30 px-3 h-10">
                  <User className="h-3.5 w-3.5 text-muted-foreground/40 shrink-0" />
                  <span className="text-sm font-mono text-muted-foreground/70">
                    {editProject.createdBy}
                  </span>
                </div>
              </div>
            )}

            <DialogFooter className="pt-2 gap-2">
              <Button
                type="button"
                variant="ghost"
                onClick={onClose}
                className="text-muted-foreground hover:text-foreground btn-pop"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                data-ocid="project-submit-btn"
                disabled={isPending}
                className={cn(
                  "bg-accent text-accent-foreground font-display tracking-wider uppercase text-xs",
                  "hover:bg-accent/90 btn-pop",
                  "disabled:opacity-50 disabled:cursor-not-allowed",
                )}
              >
                {isPending ? "Saving…" : editProject ? "Update" : "Create"}
              </Button>
            </DialogFooter>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ─── Projects Page ──────────────────────────────────────── */
export default function Projects() {
  const { data: projects = [], isLoading } = useProjects();
  const deleteMutation = useDeleteProject();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editProject, setEditProject] = useState<Project | null>(null);

  const handleEdit = (p: Project) => {
    setEditProject(p);
    setDialogOpen(true);
  };

  const handleDelete = async (p: Project) => {
    if (!confirm(`Delete project "${p.name}"?`)) return;
    try {
      await deleteMutation.mutateAsync(p.id);
      toast.success("Project deleted");
    } catch (err) {
      console.error(err);
      toast.error(`Failed to delete project: ${getErrorMessage(err)}`);
    }
  };

  const openNew = () => {
    setEditProject(null);
    setDialogOpen(true);
  };

  return (
    <div className="p-6 space-y-6">
      {/* ── Page Header ────────────────────────────── */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl text-foreground font-display uppercase tracking-widest font-medium">
            Projects
          </h1>
          <p className="text-sm text-muted-foreground mt-1 font-mono">
            <span className="text-accent/60">▸</span>{" "}
            {isLoading
              ? "Loading missions…"
              : `${projects.length} active mission${projects.length !== 1 ? "s" : ""}`}
          </p>
        </div>

        <NinjaTooltip content="Create new project" side="left">
          <Button
            data-ocid="new-project-btn"
            onClick={openNew}
            className={cn(
              "bg-accent text-accent-foreground gap-2 px-5",
              "btn-pop font-display tracking-wider uppercase text-xs",
              "border border-accent/60",
            )}
          >
            <Plus className="h-4 w-4" />
            New Project
          </Button>
        </NinjaTooltip>
      </div>

      {/* ── Divider ────────────────────────────────── */}
      <div className="h-px bg-gradient-to-r from-accent/30 via-border to-transparent" />

      {/* ── Content ───────────────────────────────── */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="card-ninja p-5 space-y-3">
              <div className="flex items-center gap-3">
                <Skeleton className="h-10 w-10 rounded-lg" />
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-16" />
                </div>
              </div>
              <Skeleton className="h-px w-full" />
              <Skeleton className="h-5 w-48" />
            </div>
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div
          data-ocid="projects-empty-state"
          className={cn(
            "flex flex-col items-center justify-center rounded-xl py-20 gap-5",
            "border border-dashed border-border/50",
            "bg-card/40",
          )}
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-accent/10 border border-accent/20">
            <FolderKanban className="h-8 w-8 text-accent/50" />
          </div>
          <div className="text-center space-y-1.5">
            <p className="text-foreground/70 font-display uppercase tracking-widest text-sm font-medium">
              No Projects Yet
            </p>
            <p className="text-muted-foreground text-sm font-mono">
              Begin your first mission
            </p>
          </div>
          <Button
            data-ocid="empty-new-project-btn"
            onClick={openNew}
            variant="outline"
            className="gap-2 border-accent/30 text-accent hover:bg-accent/10 hover:border-accent/60 btn-pop font-display tracking-wider uppercase text-xs"
          >
            <Plus className="h-4 w-4" />
            Create First Project
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((p) => (
            <ProjectCard
              key={p.id.toString()}
              project={p}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <ProjectDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        editProject={editProject}
      />
    </div>
  );
}
