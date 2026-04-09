import { StarFilterPanel } from "@/components/StarFilterPanel";
import { NinjaTooltip } from "@/components/ui/NinjaTooltip";

/** Extract a human-readable message from any thrown value. */
function getErrorMessage(err: unknown, fallback = "Operation failed"): string {
  if (err instanceof Error) {
    const match =
      err.message.match(/Reject text:\s*(.+)/i) ??
      err.message.match(/Error: (.+)/i);
    return match ? match[1].trim() : err.message || fallback;
  }
  if (typeof err === "string" && err.length > 0) return err;
  return fallback;
}
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
  useAddCustomColumn,
  useBugs,
  useCreateBug,
  useCustomColumns,
  useDeleteBug,
  useFilterBugs,
  useProjects,
  useRemoveCustomColumn,
  useSearchBugs,
  useSettings,
  useUpdateBug,
} from "@/hooks/useBackend";
import { cn } from "@/lib/utils";
import type { Bug, BugId, ColumnDef, CustomField, ProjectId } from "@/types";
import {
  Bug as BugIcon,
  Columns,
  ImageIcon,
  Pencil,
  Plus,
  Search,
  Trash2,
  User,
  X,
} from "lucide-react";
import type React from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

/* ─── Color maps ──────────────────────────────── */
const PRIORITY_COLORS: Record<
  string,
  { cls: string; style?: React.CSSProperties }
> = {
  Critical: { cls: "bg-destructive/20 text-destructive border-destructive/40" },
  High: {
    cls: "border",
    style: {
      background: "oklch(0.55 0.22 35 / 0.18)",
      color: "oklch(0.75 0.18 35)",
      borderColor: "oklch(0.55 0.22 35 / 0.40)",
    },
  },
  Medium: {
    cls: "border",
    style: {
      background: "oklch(0.82 0.18 85 / 0.18)",
      color: "oklch(0.82 0.14 85)",
      borderColor: "oklch(0.82 0.18 85 / 0.40)",
    },
  },
  Low: {
    cls: "border",
    style: {
      background: "oklch(0.65 0.18 145 / 0.18)",
      color: "oklch(0.72 0.16 145)",
      borderColor: "oklch(0.65 0.18 145 / 0.40)",
    },
  },
};

const SEVERITY_COLORS: Record<
  string,
  { cls: string; style?: React.CSSProperties }
> = {
  Blocker: { cls: "bg-destructive/20 text-destructive border-destructive/40" },
  Major: {
    cls: "border",
    style: {
      background: "oklch(0.55 0.22 35 / 0.18)",
      color: "oklch(0.75 0.18 35)",
      borderColor: "oklch(0.55 0.22 35 / 0.40)",
    },
  },
  Minor: {
    cls: "border",
    style: {
      background: "oklch(0.55 0.18 230 / 0.18)",
      color: "oklch(0.72 0.14 230)",
      borderColor: "oklch(0.55 0.18 230 / 0.40)",
    },
  },
  Trivial: { cls: "bg-muted text-muted-foreground border-border" },
};

function colorFor(
  map: Record<string, { cls: string; style?: React.CSSProperties }>,
  val: string,
): { cls: string; style?: React.CSSProperties } {
  return (
    map[val] ?? {
      cls: "bg-secondary/40 text-secondary-foreground border-border",
    }
  );
}

/* ─── Shuriken icon ───────────────────────────── */
function ShurikenIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2L14.9 9.1 22 12l-7.1 2.9L12 22l-2.9-7.1L2 12l7.1-2.9z" />
      <path
        d="M12 2L14.9 9.1 22 12l-7.1 2.9L12 22l-2.9-7.1L2 12l7.1-2.9z"
        opacity="0.4"
        transform="rotate(22.5 12 12)"
      />
    </svg>
  );
}

/* ─── Image thumbnail ─────────────────────────── */
function ImageThumb({ url }: { url?: string }) {
  const [preview, setPreview] = useState(false);
  if (!url)
    return (
      <span className="text-muted-foreground/30 text-xs font-mono">—</span>
    );
  return (
    <>
      <NinjaTooltip content="View screenshot" side="top">
        <button
          type="button"
          onClick={() => setPreview(true)}
          className="w-10 h-8 rounded border border-border/60 overflow-hidden hover:scale-110 transition-transform"
          aria-label="View screenshot"
        >
          <img
            src={url}
            alt="bug screenshot"
            className="w-full h-full object-cover"
          />
        </button>
      </NinjaTooltip>
      {preview && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80">
          <button
            type="button"
            className="absolute inset-0 w-full h-full cursor-default"
            onClick={() => setPreview(false)}
            aria-label="Close preview overlay"
          />
          <img
            src={url}
            alt="Full screenshot"
            className="relative max-w-[90vw] max-h-[85vh] rounded-xl border border-border shadow-2xl"
          />
          <button
            type="button"
            className="absolute top-4 right-4 text-white hover:text-accent"
            onClick={() => setPreview(false)}
            aria-label="Close preview"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
      )}
    </>
  );
}

/* ─── Inline Assignee Cell ────────────────────── */
function InlineAssigneeCell({
  bug,
  onSave,
}: {
  bug: Bug;
  onSave: (val: string) => Promise<void>;
}) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(bug.assignedTo ?? "");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setValue(bug.assignedTo ?? "");
  }, [bug.assignedTo]);

  useEffect(() => {
    if (editing) inputRef.current?.focus();
  }, [editing]);

  const commit = async () => {
    setEditing(false);
    if (value !== (bug.assignedTo ?? "")) {
      await onSave(value);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") commit();
    if (e.key === "Escape") {
      setValue(bug.assignedTo ?? "");
      setEditing(false);
    }
  };

  if (editing) {
    return (
      <input
        ref={inputRef}
        data-ocid="bug-assignee-inline-input"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={commit}
        onKeyDown={handleKeyDown}
        placeholder="Assign to…"
        className={cn(
          "w-full min-w-[100px] rounded border bg-muted/60 px-2 py-0.5 text-xs font-mono text-foreground",
          "border-accent/60 focus:outline-none focus:ring-1 focus:ring-accent/50",
          "transition-all placeholder:text-muted-foreground/40",
        )}
      />
    );
  }

  return (
    <NinjaTooltip content="Click to assign" side="top">
      <button
        type="button"
        data-ocid="bug-assignee-cell"
        onClick={() => setEditing(true)}
        className={cn(
          "flex items-center gap-1.5 rounded px-2 py-0.5 text-xs font-mono transition-all",
          "hover:bg-accent/10 hover:text-accent border border-transparent hover:border-accent/30",
          value ? "text-foreground/80" : "text-muted-foreground/40 italic",
        )}
      >
        <User className="h-3 w-3 shrink-0 opacity-60" />
        <span className="truncate max-w-[100px]">{value || "Unassigned"}</span>
      </button>
    </NinjaTooltip>
  );
}

/* ─── Bug Table Row ───────────────────────────── */
function BugRow({
  bug,
  projectName,
  customCols,
  isDeleting,
  onEdit,
  onDelete,
  onSaveAssignee,
}: {
  bug: Bug;
  projectName: string;
  customCols: ColumnDef[];
  isDeleting: boolean;
  onEdit: () => void;
  onDelete: () => void;
  onSaveAssignee: (val: string) => Promise<void>;
}) {
  return (
    <tr
      data-ocid="bug-row"
      className={cn(
        "border-b border-border/30 transition-colors duration-150 hover:bg-accent/5 group",
        isDeleting && "opacity-40 pointer-events-none",
      )}
    >
      <td className="px-4 py-3 font-mono text-xs text-muted-foreground whitespace-nowrap">
        #{bug.id.toString()}
      </td>
      <td className="px-4 py-3 max-w-[240px]">
        <NinjaTooltip
          content={bug.description || "No description"}
          side="right"
        >
          <div className="space-y-0.5">
            <span className="font-body text-foreground truncate max-w-[220px] inline-block">
              {bug.title}
            </span>
            {bug.description && (
              <p className="text-[11px] text-muted-foreground/60 font-mono line-clamp-1 max-w-[220px]">
                {bug.description}
              </p>
            )}
          </div>
        </NinjaTooltip>
      </td>
      <td className="px-4 py-3">
        <Badge
          variant="outline"
          className="text-[10px] font-mono uppercase tracking-wider bg-secondary/30 text-secondary-foreground border-border/60"
        >
          {bug.status}
        </Badge>
      </td>
      <td className="px-4 py-3">
        <Badge
          variant="outline"
          className={cn(
            "text-[10px] font-mono uppercase tracking-wider border",
            colorFor(PRIORITY_COLORS, bug.priority).cls,
          )}
          style={colorFor(PRIORITY_COLORS, bug.priority).style}
        >
          {bug.priority}
        </Badge>
      </td>
      <td className="px-4 py-3">
        <Badge
          variant="outline"
          className={cn(
            "text-[10px] font-mono uppercase tracking-wider border",
            colorFor(SEVERITY_COLORS, bug.severity).cls,
          )}
          style={colorFor(SEVERITY_COLORS, bug.severity).style}
        >
          {bug.severity}
        </Badge>
      </td>
      <td className="px-4 py-3 text-xs text-muted-foreground font-mono whitespace-nowrap truncate max-w-[140px]">
        {projectName}
      </td>
      {/* Assigned To — inline editable */}
      <td className="px-4 py-3">
        <InlineAssigneeCell bug={bug} onSave={onSaveAssignee} />
      </td>
      <td className="px-4 py-3">
        <ImageThumb url={bug.imageUrl} />
      </td>
      {customCols.map((col) => {
        const field = bug.customFields.find((f) => f.columnName === col.name);
        return (
          <td
            key={col.name}
            className="px-4 py-3 text-xs text-muted-foreground font-mono"
          >
            {field?.value || (
              <span className="text-muted-foreground/30">—</span>
            )}
          </td>
        );
      })}
      <td className="px-4 py-3">
        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <NinjaTooltip content="Edit bug" side="top">
            <button
              type="button"
              data-ocid="bug-edit-btn"
              onClick={onEdit}
              className="flex h-7 w-7 items-center justify-center rounded hover:bg-accent/20 hover:text-accent transition-all hover:scale-110"
              aria-label="Edit bug"
            >
              <Pencil className="h-3.5 w-3.5" />
            </button>
          </NinjaTooltip>
          <NinjaTooltip content="Delete bug" side="top">
            <button
              type="button"
              data-ocid="bug-delete-btn"
              onClick={onDelete}
              className="flex h-7 w-7 items-center justify-center rounded hover:bg-destructive/20 hover:text-destructive transition-all hover:scale-110"
              aria-label="Delete bug"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </NinjaTooltip>
        </div>
      </td>
    </tr>
  );
}

/* ─── Bug Form Dialog ─────────────────────────── */
interface BugFormState {
  title: string;
  description: string;
  projectId: string;
  status: string;
  priority: string;
  severity: string;
  imageUrl: string;
  assignedTo: string;
  customFields: CustomField[];
}

function BugDialog({
  open,
  onClose,
  editBug,
}: {
  open: boolean;
  onClose: () => void;
  editBug: Bug | null;
}) {
  const { data: settings } = useSettings();
  const { data: projects = [] } = useProjects();
  const { data: customCols = [] } = useCustomColumns();
  const createMutation = useCreateBug();
  const updateMutation = useUpdateBug();

  const initForm = (): BugFormState => ({
    title: editBug?.title ?? "",
    description: editBug?.description ?? "",
    projectId: editBug?.projectId.toString() ?? "",
    status: editBug?.status ?? settings?.statusValues[0] ?? "",
    priority: editBug?.priority ?? settings?.priorityValues[0] ?? "",
    severity: editBug?.severity ?? settings?.severityValues[0] ?? "",
    imageUrl: editBug?.imageUrl ?? "",
    assignedTo: editBug?.assignedTo ?? "",
    customFields: editBug?.customFields ?? [],
  });

  const [form, setForm] = useState<BugFormState>(initForm);

  // Reset when opening
  // biome-ignore lint/correctness/useExhaustiveDependencies: initForm is a stable factory that should only re-run on open
  useEffect(() => {
    if (open) setForm(initForm());
  }, [open]);

  // Seed defaults when settings load for new bug
  useEffect(() => {
    if (!editBug && settings) {
      setForm((f) => ({
        ...f,
        status: f.status || settings.statusValues[0] || "",
        priority: f.priority || settings.priorityValues[0] || "",
        severity: f.severity || settings.severityValues[0] || "",
      }));
    }
  }, [settings, editBug]);

  const setField = (k: keyof BugFormState) => (v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const setCustomField = (name: string, value: string) =>
    setForm((f) => {
      const fields = f.customFields.filter((c) => c.columnName !== name);
      if (value) fields.push({ columnName: name, value });
      return { ...f, customFields: fields };
    });

  const getCustomField = (name: string) =>
    form.customFields.find((c) => c.columnName === name)?.value ?? "";

  const handleImageFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === "string")
        setField("imageUrl")(ev.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.projectId) {
      toast.error("Select a project");
      return;
    }
    const pid = BigInt(form.projectId) as ProjectId;
    try {
      if (editBug) {
        await updateMutation.mutateAsync({
          id: editBug.id,
          title: form.title,
          description: form.description,
          status: form.status,
          priority: form.priority,
          severity: form.severity,
          imageUrl: form.imageUrl || null,
          customFields: form.customFields,
          assignedTo: form.assignedTo,
        });
        toast.success("Bug updated");
      } else {
        await createMutation.mutateAsync({
          projectId: pid,
          title: form.title,
          description: form.description,
          status: form.status,
          priority: form.priority,
          severity: form.severity,
          imageUrl: form.imageUrl || null,
          assignedTo: form.assignedTo,
        });
        toast.success("Bug filed");
      }
      onClose();
    } catch (err) {
      console.error(err);
      toast.error(`Failed to save bug: ${getErrorMessage(err)}`);
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  const selectCls = cn(
    "w-full rounded-lg border bg-muted/50 px-3 py-1.5 text-sm text-foreground",
    "border-border/60 focus:border-accent focus:outline-none transition-colors font-body",
  );

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="bg-card border-border max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-foreground flex items-center gap-2">
            <BugIcon className="h-4 w-4 text-accent" />
            {editBug ? "Edit Bug Report" : "File New Bug"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          {/* Title */}
          <div className="space-y-1.5">
            <Label className="text-muted-foreground text-xs uppercase tracking-wider">
              Title *
            </Label>
            <Input
              data-ocid="bug-title-input"
              value={form.title}
              onChange={(e) => setField("title")(e.target.value)}
              placeholder="Short description of the bug"
              required
              className="bg-muted/50 border-border/60 focus:border-accent"
            />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label className="text-muted-foreground text-xs uppercase tracking-wider">
              Description
            </Label>
            <textarea
              data-ocid="bug-desc-input"
              value={form.description}
              onChange={(e) => setField("description")(e.target.value)}
              rows={3}
              placeholder="Steps to reproduce, expected vs actual…"
              className={cn(selectCls, "resize-none")}
            />
          </div>

          {/* Project + Status */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-muted-foreground text-xs uppercase tracking-wider">
                Project *
              </Label>
              <select
                data-ocid="bug-project-select"
                value={form.projectId}
                onChange={(e) => setField("projectId")(e.target.value)}
                required
                className={selectCls}
              >
                <option value="">Select project</option>
                {projects.map((p) => (
                  <option key={p.id.toString()} value={p.id.toString()}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-muted-foreground text-xs uppercase tracking-wider">
                Status
              </Label>
              <select
                data-ocid="bug-status-select"
                value={form.status}
                onChange={(e) => setField("status")(e.target.value)}
                className={selectCls}
              >
                {(settings?.statusValues ?? ["Open"]).map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Priority + Severity */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-muted-foreground text-xs uppercase tracking-wider">
                Priority
              </Label>
              <select
                data-ocid="bug-priority-select"
                value={form.priority}
                onChange={(e) => setField("priority")(e.target.value)}
                className={selectCls}
              >
                {(settings?.priorityValues ?? ["Medium"]).map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-muted-foreground text-xs uppercase tracking-wider">
                Severity
              </Label>
              <select
                data-ocid="bug-severity-select"
                value={form.severity}
                onChange={(e) => setField("severity")(e.target.value)}
                className={selectCls}
              >
                {(settings?.severityValues ?? ["Minor"]).map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Assigned To */}
          <div className="space-y-1.5">
            <Label className="text-muted-foreground text-xs uppercase tracking-wider flex items-center gap-1.5">
              <User className="h-3 w-3" />
              Assigned To
            </Label>
            <Input
              data-ocid="bug-assignee-input"
              value={form.assignedTo}
              onChange={(e) => setField("assignedTo")(e.target.value)}
              placeholder="e.g. Alice"
              className="bg-muted/50 border-border/60 focus:border-accent"
            />
          </div>

          {/* Image upload */}
          <div className="space-y-1.5">
            <Label className="text-muted-foreground text-xs uppercase tracking-wider">
              Screenshot / Image
            </Label>
            <div className="flex items-center gap-3">
              <label
                htmlFor="bug-image-file"
                className={cn(
                  "flex items-center gap-2 cursor-pointer rounded-lg border border-dashed border-border/60",
                  "px-4 py-2 text-xs text-muted-foreground hover:border-accent/50 hover:text-accent",
                  "transition-all hover:scale-[1.02]",
                )}
              >
                <ImageIcon className="h-3.5 w-3.5" />
                {form.imageUrl ? "Change image" : "Upload image"}
                <input
                  id="bug-image-file"
                  data-ocid="bug-image-input"
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={handleImageFile}
                />
              </label>
              {form.imageUrl && (
                <div className="relative w-12 h-10 rounded overflow-hidden border border-border/60">
                  <img
                    src={form.imageUrl}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setField("imageUrl")("")}
                    className="absolute top-0 right-0 bg-background/80 p-0.5 rounded-bl text-muted-foreground hover:text-destructive"
                    aria-label="Remove image"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Custom columns */}
          {customCols.length > 0 && (
            <div className="space-y-3 pt-1 border-t border-border/40">
              <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
                Custom Fields
              </p>
              {customCols.map((col) => (
                <div key={col.name} className="space-y-1.5">
                  <Label className="text-muted-foreground text-xs uppercase tracking-wider">
                    {col.name}
                  </Label>
                  <Input
                    data-ocid={`bug-custom-${col.name}`}
                    value={getCustomField(col.name)}
                    onChange={(e) => setCustomField(col.name, e.target.value)}
                    placeholder={`${col.dataType} value`}
                    className="bg-muted/50 border-border/60 focus:border-accent text-sm"
                  />
                </div>
              ))}
            </div>
          )}

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={onClose}
              className="hover:scale-105 transition-transform"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              data-ocid="bug-submit-btn"
              disabled={isPending}
              className="bg-accent text-accent-foreground hover:bg-accent/90 hover:scale-105 transition-transform gap-2"
            >
              <BugIcon className="h-3.5 w-3.5" />
              {isPending ? "Saving…" : editBug ? "Update Bug" : "File Bug"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/* ─── Manage Custom Columns ───────────────────── */
function ManageColumnsDialog({
  open,
  onClose,
}: { open: boolean; onClose: () => void }) {
  const { data: cols = [] } = useCustomColumns();
  const addMutation = useAddCustomColumn();
  const removeMutation = useRemoveCustomColumn();
  const [name, setName] = useState("");
  const [dataType, setDataType] = useState("text");

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      await addMutation.mutateAsync({ name: name.trim(), dataType });
      toast.success(`Column "${name}" added`);
      setName("");
    } catch (err) {
      console.error(err);
      toast.error(`Failed to add column: ${getErrorMessage(err)}`);
    }
  };

  const handleRemove = async (col: ColumnDef) => {
    if (!confirm(`Remove column "${col.name}"?`)) return;
    try {
      await removeMutation.mutateAsync(col.name);
      toast.success(`Column "${col.name}" removed`);
    } catch (err) {
      console.error(err);
      toast.error(`Failed to remove column: ${getErrorMessage(err)}`);
    }
  };

  const selectCls = cn(
    "rounded-lg border bg-muted/50 px-2 py-1.5 text-xs text-foreground font-mono w-24",
    "border-border/60 focus:border-accent focus:outline-none",
  );

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="bg-card border-border max-w-sm">
        <DialogHeader>
          <DialogTitle className="font-display text-foreground flex items-center gap-2">
            <Columns className="h-4 w-4 text-accent" />
            Manage Columns
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
          {cols.length === 0 ? (
            <p className="text-xs text-muted-foreground text-center py-4">
              No custom columns yet
            </p>
          ) : (
            cols.map((c) => (
              <div
                key={c.name}
                className="flex items-center justify-between rounded-lg border border-border/60 bg-muted/30 px-3 py-2"
              >
                <span className="text-sm text-foreground font-mono">
                  {c.name}
                  <span className="ml-2 text-[10px] text-muted-foreground uppercase">
                    {c.dataType}
                  </span>
                </span>
                <NinjaTooltip content="Remove column" side="left">
                  <button
                    type="button"
                    data-ocid={`remove-col-${c.name}`}
                    onClick={() => handleRemove(c)}
                    className="p-1 rounded hover:bg-destructive/20 hover:text-destructive transition-all hover:scale-110"
                    aria-label={`Remove ${c.name}`}
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </NinjaTooltip>
              </div>
            ))
          )}
        </div>

        <form
          onSubmit={handleAdd}
          className="border-t border-border/40 pt-3 space-y-3"
        >
          <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
            Add column
          </p>
          <div className="flex gap-2">
            <Input
              data-ocid="new-col-name-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Column name"
              className="bg-muted/50 border-border/60 focus:border-accent text-sm flex-1"
              required
            />
            <select
              data-ocid="new-col-type-select"
              value={dataType}
              onChange={(e) => setDataType(e.target.value)}
              className={selectCls}
            >
              <option value="text">text</option>
              <option value="number">number</option>
              <option value="date">date</option>
              <option value="url">url</option>
            </select>
          </div>
          <Button
            type="submit"
            data-ocid="add-col-btn"
            disabled={addMutation.isPending}
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90 hover:scale-[1.02] transition-transform gap-2 text-sm"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Column
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/* ─── Main Bugs Page ─────────────────────────── */
export default function Bugs() {
  const { data: settings } = useSettings();
  const { data: projects = [] } = useProjects();
  const { data: customCols = [] } = useCustomColumns();
  const updateMutation = useUpdateBug();

  /* Search state with URL persistence */
  const [searchQ, setSearchQ] = useState(() => {
    const url = new URL(window.location.href);
    return url.searchParams.get("q") ?? "";
  });
  const [debouncedQ, setDebouncedQ] = useState(searchQ);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQ(searchQ), 300);
    return () => clearTimeout(t);
  }, [searchQ]);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (debouncedQ) url.searchParams.set("q", debouncedQ);
    else url.searchParams.delete("q");
    window.history.replaceState({}, "", url.toString());
  }, [debouncedQ]);

  /* Filter state */
  const [filterOpen, setFilterOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [severityFilter, setSeverityFilter] = useState("");
  const filterAnchorRef = useRef<HTMLButtonElement>(null);

  const hasFilters = !!(
    projectFilter ||
    statusFilter ||
    priorityFilter ||
    severityFilter
  );
  const isSearching = debouncedQ.length > 0;
  const activeFilterCount = [
    projectFilter,
    statusFilter,
    priorityFilter,
    severityFilter,
  ].filter(Boolean).length;

  /* Backend queries */
  const pid = projectFilter ? (BigInt(projectFilter) as ProjectId) : null;
  const { data: allBugs = [], isLoading: allLoading } = useBugs();
  const { data: filteredBugs = [], isLoading: filterLoading } = useFilterBugs(
    pid,
    statusFilter || null,
    priorityFilter || null,
    severityFilter || null,
  );
  const { data: searchBugs = [], isLoading: searchLoading } =
    useSearchBugs(debouncedQ);

  const displayBugs: Bug[] = useMemo(() => {
    if (isSearching) return searchBugs;
    if (hasFilters) return filteredBugs;
    return allBugs;
  }, [isSearching, hasFilters, searchBugs, filteredBugs, allBugs]);

  const isLoading = allLoading || filterLoading || searchLoading;

  /* Dialog state */
  const [bugDialog, setBugDialog] = useState(false);
  const [editBug, setEditBug] = useState<Bug | null>(null);
  const [colDialog, setColDialog] = useState(false);
  const [deletingId, setDeletingId] = useState<BugId | null>(null);
  const deleteMutation = useDeleteBug();

  const openNew = () => {
    setEditBug(null);
    setBugDialog(true);
  };
  const openEdit = (b: Bug) => {
    setEditBug(b);
    setBugDialog(true);
  };

  const handleDelete = async (b: Bug) => {
    if (!confirm(`Delete bug #${b.id} "${b.title}"?`)) return;
    setDeletingId(b.id);
    try {
      await deleteMutation.mutateAsync(b.id);
      toast.success("Bug deleted");
    } catch (err) {
      console.error(err);
      toast.error(`Failed to delete bug: ${getErrorMessage(err)}`);
    } finally {
      setDeletingId(null);
    }
  };

  /* Inline assignee save — preserves all other fields */
  const handleSaveAssignee = useCallback(
    async (bug: Bug, assignedTo: string) => {
      try {
        await updateMutation.mutateAsync({
          id: bug.id,
          title: bug.title,
          description: bug.description,
          status: bug.status,
          priority: bug.priority,
          severity: bug.severity,
          imageUrl: bug.imageUrl ?? null,
          customFields: bug.customFields,
          assignedTo,
        });
        toast.success("Assignee updated");
      } catch (err) {
        console.error(err);
        toast.error(`Failed to update assignee: ${getErrorMessage(err)}`);
      }
    },
    [updateMutation],
  );

  const resetFilters = useCallback(() => {
    setProjectFilter("");
    setStatusFilter("");
    setPriorityFilter("");
    setSeverityFilter("");
    setFilterOpen(false);
  }, []);

  const projectName = (id: ProjectId) =>
    projects.find((p) => p.id === id)?.name ?? `#${id}`;

  // +1 for Assigned To column
  const colCount = 9 + customCols.length;

  return (
    <div className="p-6 space-y-5">
      {/* ── Page Header ── */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground tracking-tight flex items-center gap-2">
            <BugIcon className="h-6 w-6 text-accent" />
            Bug Reports
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {displayBugs.length} {isSearching ? "results" : "bugs filed"}{" "}
            {isSearching && (
              <span className="text-accent/70 font-mono">
                for "{debouncedQ}"
              </span>
            )}
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <NinjaTooltip content="Manage custom columns" side="bottom">
            <Button
              data-ocid="manage-columns-btn"
              variant="outline"
              size="sm"
              onClick={() => setColDialog(true)}
              className="border-border/60 hover:border-accent/50 hover:scale-105 transition-transform gap-1.5 text-xs"
            >
              <Columns className="h-3.5 w-3.5" />
              Columns
            </Button>
          </NinjaTooltip>
          <NinjaTooltip content="File a new bug report" side="bottom">
            <Button
              data-ocid="new-bug-btn"
              onClick={openNew}
              size="sm"
              className="bg-accent text-accent-foreground hover:bg-accent/90 hover:scale-105 transition-transform gap-1.5 text-xs"
            >
              <Plus className="h-3.5 w-3.5" />
              File Bug
            </Button>
          </NinjaTooltip>
        </div>
      </div>

      {/* ── Toolbar ── */}
      <div className="flex items-center gap-3 flex-wrap">
        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <input
            data-ocid="bug-search-input"
            type="search"
            value={searchQ}
            onChange={(e) => setSearchQ(e.target.value)}
            placeholder="Search by ID or title…"
            className={cn(
              "w-full rounded-lg border bg-muted/50 pl-9 pr-8 py-2 text-sm text-foreground",
              "border-border/60 focus:border-accent focus:outline-none font-body",
              "transition-colors duration-150 placeholder:text-muted-foreground/50",
            )}
          />
          {searchQ && (
            <button
              type="button"
              onClick={() => setSearchQ("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Shuriken filter trigger */}
        <NinjaTooltip
          content={filterOpen ? "Close filters" : "Open filter panel"}
          side="top"
        >
          <button
            ref={filterAnchorRef}
            type="button"
            data-ocid="filter-trigger-btn"
            onClick={() => setFilterOpen((v) => !v)}
            aria-label="Toggle filters"
            aria-expanded={filterOpen}
            className={cn(
              "relative flex h-9 w-9 items-center justify-center rounded-lg border transition-all duration-200",
              "hover:scale-110 hover:shadow-[0_0_14px_oklch(0.75_0.24_96/0.4)]",
              filterOpen || hasFilters
                ? "border-accent bg-accent/15 text-accent"
                : "border-border/60 bg-muted/30 text-muted-foreground hover:border-accent/50 hover:text-accent",
            )}
          >
            <ShurikenIcon className="h-4 w-4" />
            {activeFilterCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-accent-foreground text-[9px] font-bold font-mono">
                {activeFilterCount}
              </span>
            )}
          </button>
        </NinjaTooltip>

        <StarFilterPanel
          open={filterOpen}
          onClose={() => setFilterOpen(false)}
          anchorRef={filterAnchorRef}
          onReset={resetFilters}
          filters={[
            {
              key: "project",
              label: "Project",
              value: projectFilter,
              onChange: setProjectFilter,
              options: projects.map((p) => ({
                value: p.id.toString(),
                label: p.name,
              })),
            },
            {
              key: "status",
              label: "Status",
              value: statusFilter,
              onChange: setStatusFilter,
              options: (settings?.statusValues ?? []).map((s) => ({
                value: s,
                label: s,
              })),
            },
            {
              key: "priority",
              label: "Priority",
              value: priorityFilter,
              onChange: setPriorityFilter,
              options: (settings?.priorityValues ?? []).map((s) => ({
                value: s,
                label: s,
              })),
            },
            {
              key: "severity",
              label: "Severity",
              value: severityFilter,
              onChange: setSeverityFilter,
              options: (settings?.severityValues ?? []).map((s) => ({
                value: s,
                label: s,
              })),
            },
          ]}
        />

        {/* Active filter clear chip */}
        {hasFilters && (
          <button
            type="button"
            onClick={resetFilters}
            data-ocid="filter-clear-btn"
            className="flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-mono text-accent hover:bg-accent/20 transition-all hover:scale-105"
          >
            <X className="h-3 w-3" />
            Clear {activeFilterCount} filter{activeFilterCount > 1 ? "s" : ""}
          </button>
        )}
      </div>

      {/* ── Table ── */}
      <div className="rounded-xl border border-border/60 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/60 bg-muted/40">
                {[
                  "ID",
                  "Title",
                  "Status",
                  "Priority",
                  "Severity",
                  "Project",
                  "Assigned To",
                  "Image",
                ].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-[10px] font-mono font-bold text-muted-foreground uppercase tracking-widest"
                  >
                    {h}
                  </th>
                ))}
                {customCols.map((col) => (
                  <th
                    key={col.name}
                    className="px-4 py-3 text-left text-[10px] font-mono font-bold text-accent/60 uppercase tracking-widest"
                  >
                    {col.name}
                  </th>
                ))}
                <th className="px-4 py-3 text-right text-[10px] font-mono font-bold text-muted-foreground uppercase tracking-widest w-24">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                ["r0", "r1", "r2", "r3", "r4"].map((rk) => (
                  <tr key={rk} className="border-b border-border/30">
                    {Array.from({ length: colCount }, (_, j) => `c${j}`).map(
                      (ck) => (
                        <td key={ck} className="px-4 py-3">
                          <Skeleton className="h-4 w-full rounded" />
                        </td>
                      ),
                    )}
                  </tr>
                ))
              ) : displayBugs.length === 0 ? (
                <tr>
                  <td colSpan={colCount} className="py-16 text-center">
                    <div
                      data-ocid="bugs-empty-state"
                      className="flex flex-col items-center gap-3"
                    >
                      <BugIcon className="h-10 w-10 text-muted-foreground/20" />
                      <p className="text-muted-foreground text-sm font-body">
                        {isSearching
                          ? "No bugs match your search"
                          : hasFilters
                            ? "No bugs match the active filters"
                            : "No bugs filed yet — excellent work, ninja!"}
                      </p>
                      {!isSearching && !hasFilters && (
                        <Button
                          onClick={openNew}
                          variant="outline"
                          size="sm"
                          className="hover:scale-105 transition-transform gap-2"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          File first bug
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                displayBugs.map((bug) => (
                  <BugRow
                    key={bug.id.toString()}
                    bug={bug}
                    projectName={projectName(bug.projectId)}
                    customCols={customCols}
                    isDeleting={deletingId === bug.id}
                    onEdit={() => openEdit(bug)}
                    onDelete={() => handleDelete(bug)}
                    onSaveAssignee={(val) => handleSaveAssignee(bug, val)}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <BugDialog
        open={bugDialog}
        onClose={() => setBugDialog(false)}
        editBug={editBug}
      />
      <ManageColumnsDialog
        open={colDialog}
        onClose={() => setColDialog(false)}
      />
    </div>
  );
}
