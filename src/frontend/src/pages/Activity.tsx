import { ActionType } from "@/backend";
import { NinjaTooltip } from "@/components/ui/NinjaTooltip";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useActivity,
  useActivityByProject,
  useProjects,
} from "@/hooks/useBackend";
import { cn } from "@/lib/utils";
import type { ActivityEntry, ProjectId } from "@/types";
import { CalendarDays, Filter, X, Zap } from "lucide-react";
import { useMemo, useState } from "react";

/* ── Helpers ─────────────────────────────── */
function formatRelative(ts: bigint): string {
  const ms = Number(ts / 1_000_000n);
  const diff = Date.now() - ms;
  const s = Math.floor(diff / 1000);
  if (s < 60) return `${s}s ago`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  if (d < 30) return `${d}d ago`;
  const mo = Math.floor(d / 30);
  if (mo < 12) return `${mo}mo ago`;
  return `${Math.floor(mo / 12)}y ago`;
}

function formatAbsolute(ts: bigint): string {
  const d = new Date(Number(ts / 1_000_000n));
  return d.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

const ACTION_CONFIG: Record<
  ActionType,
  { label: string; cls: string; dot: string }
> = {
  [ActionType.Created]: {
    label: "Created",
    cls: "border-accent/50 text-accent bg-accent/10",
    dot: "bg-accent border-accent shadow-[0_0_6px_oklch(0.75_0.24_96/0.7)]",
  },
  [ActionType.Updated]: {
    label: "Updated",
    cls: "border-primary/50 text-primary bg-primary/10",
    dot: "bg-primary border-primary shadow-[0_0_6px_oklch(0.82_0.18_85/0.6)]",
  },
  [ActionType.Deleted]: {
    label: "Deleted",
    cls: "border-destructive/50 text-destructive bg-destructive/10",
    dot: "bg-destructive border-destructive shadow-[0_0_6px_oklch(0.58_0.26_30/0.7)]",
  },
};

/* ── Single activity row ─────────────────── */
function ActivityRow({
  entry,
  projectName,
  isLast,
}: {
  entry: ActivityEntry;
  projectName: string;
  isLast: boolean;
}) {
  const cfg =
    ACTION_CONFIG[entry.actionType] ?? ACTION_CONFIG[ActionType.Updated];
  const relative = formatRelative(entry.timestamp);
  const absolute = formatAbsolute(entry.timestamp);

  return (
    <div
      data-ocid="activity-row"
      className="flex items-start gap-4 px-5 py-4 group hover:bg-accent/5 transition-colors duration-200 rounded-lg"
    >
      {/* Timeline spine */}
      <div className="flex flex-col items-center mt-1 shrink-0 w-3">
        <span className={cn("h-2.5 w-2.5 rounded-full border", cfg.dot)} />
        {!isLast && (
          <span className="w-px flex-1 bg-border/40 mt-1 min-h-[20px]" />
        )}
      </div>

      {/* Body */}
      <div className="flex-1 min-w-0 pb-0.5">
        {/* Top row: badge + user + bug ref + field */}
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className={cn(
              "inline-flex items-center border rounded px-2 py-0.5 text-xs font-mono font-bold tracking-wide",
              cfg.cls,
            )}
          >
            {cfg.label}
          </span>
          <span className="text-sm font-semibold text-foreground/90 tracking-wide">
            {entry.changedBy}
          </span>
          {entry.bugId != null && (
            <Badge
              variant="outline"
              className="font-mono text-[10px] px-1.5 py-0 border-muted-foreground/40 text-muted-foreground"
            >
              Bug #{entry.bugId.toString()}
            </Badge>
          )}
          {entry.fieldName != null && (
            <span className="text-xs text-muted-foreground">
              ·{" "}
              <span className="text-accent/80 font-mono">
                {entry.fieldName}
              </span>
            </span>
          )}
        </div>

        {/* Value transition */}
        {entry.oldValue != null && entry.newValue != null && (
          <div className="mt-1.5 flex items-center gap-2 text-xs font-mono flex-wrap">
            <span className="text-destructive/70 line-through max-w-[160px] truncate">
              {entry.oldValue}
            </span>
            <span className="text-muted-foreground text-base leading-none">
              →
            </span>
            <span className="text-accent/90 max-w-[160px] truncate">
              {entry.newValue}
            </span>
          </div>
        )}

        {/* Meta row: project + timestamp */}
        <div className="mt-1.5 flex items-center gap-2 text-xs text-muted-foreground flex-wrap">
          <span className="flex items-center gap-1">
            <span className="opacity-60">📁</span>
            {projectName}
          </span>
          <span className="opacity-40">·</span>
          <NinjaTooltip content={absolute} side="bottom">
            <span className="cursor-default underline-offset-2 hover:underline decoration-dotted decoration-accent/50 transition-smooth">
              {relative}
            </span>
          </NinjaTooltip>
        </div>
      </div>
    </div>
  );
}

/* ── Filter bar ──────────────────────────── */
interface FilterState {
  projectId: string;
  dateFrom: string;
  dateTo: string;
}

function FilterBar({
  projects,
  filters,
  onChange,
  onClear,
  activeCount,
}: {
  projects: { id: ProjectId; name: string }[];
  filters: FilterState;
  onChange: (f: Partial<FilterState>) => void;
  onClear: () => void;
  activeCount: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <Button
        data-ocid="activity-filter-btn"
        variant="outline"
        size="sm"
        className={cn(
          "gap-2 transition-all duration-200 hover:scale-105 active:scale-95",
          "border-border/60 hover:border-accent/60 hover:text-accent hover:bg-accent/10",
          activeCount > 0 &&
            "border-accent/60 text-accent bg-accent/10 shadow-[0_0_12px_oklch(0.75_0.24_96/0.2)]",
        )}
        onClick={() => setOpen((v) => !v)}
      >
        <Filter className="h-3.5 w-3.5" />
        Filters
        {activeCount > 0 && (
          <span className="ml-0.5 rounded-full bg-accent text-accent-foreground text-[10px] font-bold px-1.5 py-0 leading-[18px] inline-block">
            {activeCount}
          </span>
        )}
      </Button>

      {open && (
        <div
          data-ocid="activity-filter-panel"
          className={cn(
            "absolute top-full right-0 mt-2 z-40 w-[320px]",
            "rounded-xl border border-accent/30 bg-card p-5 shadow-[0_8px_32px_oklch(0_0_0/0.5),0_0_20px_oklch(0.75_0.24_96/0.1)]",
            "animate-ninja-pop",
          )}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono font-bold text-accent tracking-widest uppercase">
              ◆ Filter Activity
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close filter panel"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="space-y-4">
            {/* Project dropdown */}
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground uppercase tracking-widest font-mono">
                Project
              </Label>
              <select
                data-ocid="activity-filter-project"
                value={filters.projectId}
                onChange={(e) => onChange({ projectId: e.target.value })}
                className={cn(
                  "w-full rounded-md border border-input bg-background px-3 py-2",
                  "text-sm text-foreground focus:outline-none",
                  "transition-smooth",
                )}
              >
                <option value="">All projects</option>
                {projects.map((p) => (
                  <option key={p.id.toString()} value={p.id.toString()}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Date from */}
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground uppercase tracking-widest font-mono flex items-center gap-1">
                <CalendarDays className="h-3 w-3" /> From
              </Label>
              <Input
                data-ocid="activity-filter-date-from"
                type="date"
                value={filters.dateFrom}
                onChange={(e) => onChange({ dateFrom: e.target.value })}
                className="text-sm"
              />
            </div>

            {/* Date to */}
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground uppercase tracking-widest font-mono flex items-center gap-1">
                <CalendarDays className="h-3 w-3" /> To
              </Label>
              <Input
                data-ocid="activity-filter-date-to"
                type="date"
                value={filters.dateTo}
                onChange={(e) => onChange({ dateTo: e.target.value })}
                className="text-sm"
              />
            </div>

            {/* Clear */}
            {activeCount > 0 && (
              <Button
                data-ocid="activity-filter-clear"
                variant="ghost"
                size="sm"
                className="w-full text-destructive/70 hover:text-destructive hover:bg-destructive/10 transition-smooth"
                onClick={() => {
                  onClear();
                  setOpen(false);
                }}
              >
                <X className="h-3.5 w-3.5 mr-1" /> Clear filters
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Page skeleton ───────────────────────── */
function ActivitySkeleton() {
  return (
    <div className="p-5 space-y-5">
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="flex gap-4">
          <Skeleton className="h-3 w-3 rounded-full mt-1" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-3/5" />
            <Skeleton className="h-3 w-2/5" />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Main page ───────────────────────────── */
export default function Activity() {
  const [filters, setFilters] = useState<FilterState>({
    projectId: "",
    dateFrom: "",
    dateTo: "",
  });

  const selectedProjectId: ProjectId | null = useMemo(
    () => (filters.projectId ? BigInt(filters.projectId) : null),
    [filters.projectId],
  );

  const { data: allActivities = [], isLoading: loadingAll } = useActivity();
  const { data: projectActivities = [], isLoading: loadingProject } =
    useActivityByProject(selectedProjectId);
  const { data: projects = [] } = useProjects();

  const isLoading = selectedProjectId ? loadingProject : loadingAll;
  const rawActivities = selectedProjectId ? projectActivities : allActivities;

  const projectMap = useMemo(
    () => new Map(projects.map((p) => [p.id.toString(), p.name])),
    [projects],
  );

  /* Apply date range filter client-side */
  const filtered = useMemo(() => {
    let list = [...rawActivities];

    if (filters.dateFrom) {
      const from = new Date(filters.dateFrom).getTime();
      list = list.filter((a) => Number(a.timestamp / 1_000_000n) >= from);
    }
    if (filters.dateTo) {
      const to = new Date(filters.dateTo).getTime() + 86_400_000;
      list = list.filter((a) => Number(a.timestamp / 1_000_000n) <= to);
    }

    return list.sort((a, b) => Number(b.timestamp - a.timestamp));
  }, [rawActivities, filters.dateFrom, filters.dateTo]);

  const activeFilterCount = [
    filters.projectId,
    filters.dateFrom,
    filters.dateTo,
  ].filter(Boolean).length;

  function updateFilter(partial: Partial<FilterState>) {
    setFilters((prev) => ({ ...prev, ...partial }));
  }

  function clearFilters() {
    setFilters({ projectId: "", dateFrom: "", dateTo: "" });
  }

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground tracking-tight flex items-center gap-2">
            <Zap
              className="h-5 w-5 text-accent"
              style={{ filter: "drop-shadow(0 0 6px oklch(0.75 0.24 96/0.7))" }}
            />
            Activity Log
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Full audit trail
            {!isLoading && (
              <span className="ml-1 font-mono text-accent/80">
                · {filtered.length} event{filtered.length !== 1 ? "s" : ""}
                {activeFilterCount > 0 && (
                  <span className="text-muted-foreground"> (filtered)</span>
                )}
              </span>
            )}
          </p>
        </div>

        <FilterBar
          projects={projects}
          filters={filters}
          onChange={updateFilter}
          onClear={clearFilters}
          activeCount={activeFilterCount}
        />
      </div>

      {/* Active filter chips */}
      {activeFilterCount > 0 && (
        <div data-ocid="activity-filter-chips" className="flex flex-wrap gap-2">
          {filters.projectId && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 text-accent text-xs px-3 py-1 font-mono">
              📁 {projectMap.get(filters.projectId) ?? filters.projectId}
              <button
                type="button"
                onClick={() => updateFilter({ projectId: "" })}
                className="hover:text-accent/60 transition-colors"
                aria-label="Remove project filter"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
          {filters.dateFrom && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 text-primary text-xs px-3 py-1 font-mono">
              From {filters.dateFrom}
              <button
                type="button"
                onClick={() => updateFilter({ dateFrom: "" })}
                className="hover:text-primary/60 transition-colors"
                aria-label="Remove from date filter"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
          {filters.dateTo && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 text-primary text-xs px-3 py-1 font-mono">
              To {filters.dateTo}
              <button
                type="button"
                onClick={() => updateFilter({ dateTo: "" })}
                className="hover:text-primary/60 transition-colors"
                aria-label="Remove to date filter"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
        </div>
      )}

      {/* Feed */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        {isLoading ? (
          <ActivitySkeleton />
        ) : filtered.length === 0 ? (
          <div
            data-ocid="activity-empty-state"
            className="flex flex-col items-center justify-center py-20 gap-4"
          >
            <div className="relative">
              <span className="text-5xl opacity-20">⚡</span>
              <span className="absolute -top-1 -right-1 text-2xl opacity-10 animate-pulse">
                ✦
              </span>
            </div>
            <div className="text-center">
              <p className="text-foreground/70 font-medium">
                {activeFilterCount > 0
                  ? "No activity matches your filters"
                  : "No activity recorded yet"}
              </p>
              <p className="text-muted-foreground text-sm mt-1">
                {activeFilterCount > 0
                  ? "Try adjusting or clearing your filters"
                  : "Activity will appear here once bugs are created or updated"}
              </p>
            </div>
            {activeFilterCount > 0 && (
              <Button
                variant="outline"
                size="sm"
                className="gap-2 hover:scale-105 transition-transform"
                onClick={clearFilters}
              >
                <X className="h-3.5 w-3.5" /> Clear filters
              </Button>
            )}
          </div>
        ) : (
          <div className="divide-y divide-border/20 py-2">
            {filtered.map((entry, idx) => (
              <ActivityRow
                key={entry.id.toString()}
                entry={entry}
                projectName={
                  projectMap.get(entry.projectId.toString()) ?? "Unknown"
                }
                isLast={idx === filtered.length - 1}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
