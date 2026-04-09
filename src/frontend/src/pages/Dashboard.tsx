import { ActionType } from "@/backend";
import { NinjaTooltip } from "@/components/ui/NinjaTooltip";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useDashboardBugs,
  useDashboardRecentActivity,
  useDashboardStatusCounts,
  useProjects,
} from "@/hooks/useBackend";
import { cn } from "@/lib/utils";
import type { ActivityEntry } from "@/types";
import { Activity, Bug, FolderOpen, TrendingUp } from "lucide-react";
import type React from "react";
import { useMemo, useState } from "react";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

/* ── Status chart colours ── */
const STATUS_COLORS = [
  "oklch(0.84 0.22 90)",
  "oklch(0.72 0.18 130)",
  "oklch(0.62 0.20 60)",
  "oklch(0.52 0.16 200)",
  "oklch(0.45 0.12 280)",
];

const PRIORITY_COLORS_MAP: Record<string, string> = {
  Critical: "oklch(0.60 0.24 25)",
  High: "oklch(0.68 0.20 35)",
  Medium: "oklch(0.84 0.22 90)",
  Low: "oklch(0.65 0.18 145)",
};

/* ── Stat Card ── */
function StatCard({
  label,
  value,
  icon: Icon,
  accent,
  tooltip,
}: {
  label: string;
  value: number | string;
  icon: React.ElementType;
  accent?: boolean;
  tooltip?: string;
}) {
  const card = (
    <div
      className={cn(
        "rounded-xl border p-5 flex items-center gap-4 transition-all duration-200 hover:scale-[1.03] cursor-default",
        accent
          ? "border-accent/50 bg-accent/10 shadow-[0_0_24px_oklch(0.84_0.22_90/0.18)]"
          : "border-border bg-card hover:border-accent/30",
      )}
    >
      <span
        className={cn(
          "flex h-12 w-12 items-center justify-center rounded-lg shrink-0",
          accent
            ? "bg-accent/20 text-accent"
            : "bg-muted text-muted-foreground",
        )}
      >
        <Icon className="h-6 w-6" />
      </span>
      <div className="min-w-0">
        <p className="text-2xl font-display font-bold text-foreground tabular-nums">
          {value}
        </p>
        <p className="text-xs text-muted-foreground uppercase tracking-widest truncate">
          {label}
        </p>
      </div>
    </div>
  );

  if (tooltip) {
    return <NinjaTooltip content={tooltip}>{card}</NinjaTooltip>;
  }
  return card;
}

/* ── Ninja Pie Tooltip ── */
function NinjaChartTooltip({
  active,
  payload,
  total,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number }>;
  total: number;
}) {
  if (!active || !payload?.length) return null;
  const { name, value } = payload[0];
  const pct = total > 0 ? ((value / total) * 100).toFixed(1) : "0.0";
  return (
    <div className="tooltip-ninja px-4 py-2.5 rounded-lg min-w-[140px]">
      <div className="flex items-center gap-1.5 mb-1">
        <span className="text-accent/60 text-sm">◆</span>
        <span className="font-display text-xs font-bold text-foreground/80 uppercase tracking-widest">
          {name}
        </span>
      </div>
      <div className="flex items-end justify-between gap-4">
        <span className="text-accent text-xl font-display font-bold tabular-nums">
          {value}
        </span>
        <span className="text-accent/70 text-xs font-mono font-bold mb-0.5">
          {pct}%
        </span>
      </div>
    </div>
  );
}

/* ── Activity Row ── */
function ActivityRow({ entry }: { entry: ActivityEntry }) {
  const isCreated = entry.actionType === ActionType.Created;
  const isDeleted = entry.actionType === ActionType.Deleted;

  const tagColor = isCreated
    ? "bg-accent/15 text-accent border-accent/30"
    : isDeleted
      ? "bg-destructive/15 text-destructive border-destructive/30"
      : "bg-primary/15 text-primary border-primary/30";

  const label = isCreated ? "Created" : isDeleted ? "Deleted" : "Updated";

  const detail = entry.fieldName
    ? `${entry.fieldName}: ${entry.oldValue ?? "—"} → ${entry.newValue ?? "—"}`
    : `By ${entry.changedBy}`;

  const bugLabel = entry.bugId != null ? `#${entry.bugId.toString()}` : null;

  return (
    <div className="flex items-start gap-3 py-2.5 border-b border-border/30 last:border-0 group hover:bg-accent/5 -mx-1 px-1 rounded transition-colors duration-150">
      <span
        className={cn(
          "mt-0.5 shrink-0 text-[10px] font-display font-bold uppercase tracking-wider",
          "border rounded px-1.5 py-0.5 min-w-[58px] text-center",
          tagColor,
        )}
      >
        {label}
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-foreground/90 truncate">{detail}</p>
        <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1.5">
          <span className="font-mono">{entry.changedBy}</span>
          {bugLabel && (
            <>
              <span className="opacity-40">·</span>
              <span className="text-accent/70 font-mono font-bold">
                {bugLabel}
              </span>
            </>
          )}
        </p>
      </div>
      <span className="text-xs text-muted-foreground whitespace-nowrap font-mono mt-0.5">
        {new Date(Number(entry.timestamp / 1_000_000n)).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </span>
    </div>
  );
}

/* ── Status Pivot Table ── */
function StatusPivotTable({
  data,
  loading,
}: {
  data: Array<{ status: string; count: bigint }>;
  loading: boolean;
}) {
  if (loading) {
    return (
      <div className="space-y-2">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-8 w-full" />
        ))}
      </div>
    );
  }
  if (data.length === 0) {
    return (
      <p className="text-muted-foreground text-sm py-4 text-center">
        No data yet
      </p>
    );
  }
  const total = data.reduce((s, c) => s + Number(c.count), 0);
  return (
    <table className="w-full text-sm" data-ocid="dashboard-status-table">
      <thead>
        <tr className="border-b border-border/50">
          <th className="text-left py-2 text-[10px] font-display text-muted-foreground uppercase tracking-widest">
            Status
          </th>
          <th className="text-right py-2 text-[10px] font-display text-muted-foreground uppercase tracking-widest">
            Count
          </th>
          <th className="text-right py-2 text-[10px] font-display text-muted-foreground uppercase tracking-widest">
            %
          </th>
        </tr>
      </thead>
      <tbody>
        {data.map((row, i) => {
          const pct =
            total > 0 ? ((Number(row.count) / total) * 100).toFixed(0) : "0";
          return (
            <tr
              key={row.status}
              className="border-b border-border/20 last:border-0 hover:bg-accent/5 transition-colors duration-100"
            >
              <td className="py-2 flex items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{
                    background: STATUS_COLORS[i % STATUS_COLORS.length],
                  }}
                />
                <span className="text-foreground/90 font-medium">
                  {row.status}
                </span>
              </td>
              <td className="text-right py-2 tabular-nums font-display font-bold text-accent">
                {row.count.toString()}
              </td>
              <td className="text-right py-2 tabular-nums text-muted-foreground text-xs">
                {pct}%
              </td>
            </tr>
          );
        })}
        <tr className="border-t border-border/50">
          <td className="py-2 text-xs text-muted-foreground uppercase font-display tracking-wider">
            Total
          </td>
          <td className="text-right py-2 tabular-nums font-display font-bold text-foreground">
            {total}
          </td>
          <td className="text-right py-2 text-xs text-muted-foreground">
            100%
          </td>
        </tr>
      </tbody>
    </table>
  );
}

/* ── Priority Pivot Table ── */
function PriorityPivotTable({
  data,
  loading,
}: {
  data: Array<{ priority: string; status: string; count: number }>;
  loading: boolean;
}) {
  if (loading) {
    return (
      <div className="space-y-2">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-8 w-full" />
        ))}
      </div>
    );
  }
  if (data.length === 0) {
    return (
      <p className="text-muted-foreground text-sm py-4 text-center">
        No data yet
      </p>
    );
  }

  // Group by priority, show status breakdown per row
  const priorities = [...new Set(data.map((d) => d.priority))];
  const statuses = [...new Set(data.map((d) => d.status))];
  const byPriority: Record<string, Record<string, number>> = {};
  for (const row of data) {
    if (!byPriority[row.priority]) byPriority[row.priority] = {};
    byPriority[row.priority][row.status] =
      (byPriority[row.priority][row.status] ?? 0) + row.count;
  }

  return (
    <div className="overflow-x-auto">
      <table
        className="w-full text-sm"
        data-ocid="dashboard-priority-pivot-table"
      >
        <thead>
          <tr className="border-b border-border/50">
            <th className="text-left py-2 text-[10px] font-display text-muted-foreground uppercase tracking-widest whitespace-nowrap">
              Priority
            </th>
            {statuses.map((s) => (
              <th
                key={s}
                className="text-right py-2 text-[10px] font-display text-muted-foreground uppercase tracking-widest whitespace-nowrap px-2"
              >
                {s}
              </th>
            ))}
            <th className="text-right py-2 text-[10px] font-display text-muted-foreground uppercase tracking-widest">
              Total
            </th>
          </tr>
        </thead>
        <tbody>
          {priorities.map((priority) => {
            const row = byPriority[priority] ?? {};
            const total = Object.values(row).reduce((s, n) => s + n, 0);
            const color =
              PRIORITY_COLORS_MAP[priority] ?? "oklch(0.72 0.12 240)";
            return (
              <tr
                key={priority}
                className="border-b border-border/20 last:border-0 hover:bg-accent/5 transition-colors"
              >
                <td className="py-2 flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ background: color }}
                  />
                  <span className="font-medium text-foreground/90">
                    {priority}
                  </span>
                </td>
                {statuses.map((s) => (
                  <td
                    key={s}
                    className="text-right py-2 tabular-nums text-foreground/70 px-2"
                  >
                    {row[s] ?? 0}
                  </td>
                ))}
                <td className="text-right py-2 tabular-nums font-display font-bold text-accent">
                  {total}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/* ── User Open/InProgress Pivot Table ── */
function UserStatusPivotTable({
  data,
  loading,
  openStatuses,
}: {
  data: Array<{
    user: string;
    open: number;
    inProgress: number;
    total: number;
  }>;
  loading: boolean;
  openStatuses: string[];
}) {
  if (loading) {
    return (
      <div className="space-y-2">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-8 w-full" />
        ))}
      </div>
    );
  }
  if (data.length === 0) {
    return (
      <p className="text-muted-foreground text-sm py-4 text-center">
        No assigned bugs yet
      </p>
    );
  }

  const openLabel =
    openStatuses.find((s) => s.toLowerCase().includes("open")) ?? "Open";
  const inProgressLabel =
    openStatuses.find(
      (s) =>
        s.toLowerCase().includes("progress") ||
        s.toLowerCase().includes("in-progress"),
    ) ?? "In Progress";

  return (
    <table className="w-full text-sm" data-ocid="dashboard-user-pivot-table">
      <thead>
        <tr className="border-b border-border/50">
          <th className="text-left py-2 text-[10px] font-display text-muted-foreground uppercase tracking-widest">
            Assignee
          </th>
          <th className="text-right py-2 text-[10px] font-display text-muted-foreground uppercase tracking-widest text-accent/70">
            {openLabel}
          </th>
          <th className="text-right py-2 text-[10px] font-display text-muted-foreground uppercase tracking-widest">
            {inProgressLabel}
          </th>
          <th className="text-right py-2 text-[10px] font-display text-muted-foreground uppercase tracking-widest">
            Total
          </th>
        </tr>
      </thead>
      <tbody>
        {data.map((row) => (
          <tr
            key={row.user}
            className="border-b border-border/20 last:border-0 hover:bg-accent/5 transition-colors"
          >
            <td className="py-2 font-mono text-foreground/80 flex items-center gap-1.5">
              <span className="text-accent/40 text-xs">▸</span>
              <span className="truncate max-w-[120px]">{row.user}</span>
            </td>
            <td className="text-right py-2 tabular-nums font-bold text-accent">
              {row.open}
            </td>
            <td className="text-right py-2 tabular-nums text-foreground/70">
              {row.inProgress}
            </td>
            <td className="text-right py-2 tabular-nums font-display font-bold text-foreground">
              {row.total}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ── Empty State ── */
function EmptyState({ message }: { message: string }) {
  return (
    <div
      className="flex flex-col items-center justify-center py-16 text-center gap-3"
      data-ocid="dashboard-empty"
    >
      <div className="relative">
        <Bug className="h-14 w-14 text-border" />
        <span className="absolute -top-1 -right-1 text-accent text-lg">⚔</span>
      </div>
      <p className="font-display text-muted-foreground text-sm">{message}</p>
    </div>
  );
}

/* ── Dashboard Page ── */
export default function Dashboard() {
  const { data: projects = [], isLoading: projLoading } = useProjects();
  const [selectedId, setSelectedId] = useState<bigint | null>(null);
  const activeProject = selectedId ?? projects[0]?.id ?? null;

  const { data: statusCounts = [], isLoading: countsLoading } =
    useDashboardStatusCounts(activeProject);
  const { data: recentActivity = [], isLoading: actLoading } =
    useDashboardRecentActivity(activeProject);
  const { data: allBugs = [], isLoading: bugsLoading } =
    useDashboardBugs(activeProject);

  const totalBugs = statusCounts.reduce((s, c) => s + Number(c.count), 0);
  const chartData = statusCounts.map((c) => ({
    name: c.status,
    value: Number(c.count),
  }));

  /* Priority pivot: bugs grouped by priority × status */
  const priorityPivotData = useMemo(() => {
    const map: Record<string, Record<string, number>> = {};
    for (const bug of allBugs) {
      if (!map[bug.priority]) map[bug.priority] = {};
      map[bug.priority][bug.status] = (map[bug.priority][bug.status] ?? 0) + 1;
    }
    const rows: Array<{ priority: string; status: string; count: number }> = [];
    for (const [priority, statuses] of Object.entries(map)) {
      for (const [status, count] of Object.entries(statuses)) {
        rows.push({ priority, status, count });
      }
    }
    return rows;
  }, [allBugs]);

  /* Determine which statuses are "open" vs "in-progress" */
  const allStatusNames = [...new Set(allBugs.map((b) => b.status))];
  const openStatus =
    allStatusNames.find((s) => s.toLowerCase() === "open") ??
    allStatusNames.find((s) => s.toLowerCase().includes("open")) ??
    "Open";
  const inProgressStatus =
    allStatusNames.find(
      (s) =>
        s.toLowerCase().includes("progress") ||
        s.toLowerCase().includes("in-progress") ||
        s.toLowerCase() === "in progress",
    ) ?? "In Progress";

  /* User pivot: bugs assigned to each user, split open vs in-progress */
  const userPivotData = useMemo(() => {
    const map: Record<string, { open: number; inProgress: number }> = {};
    for (const bug of allBugs) {
      const assignee = bug.assignedTo?.trim();
      if (!assignee) continue;
      // Only include open and in-progress bugs
      const isOpen = bug.status.toLowerCase() === openStatus.toLowerCase();
      const isInProgress =
        bug.status.toLowerCase() === inProgressStatus.toLowerCase();
      if (!isOpen && !isInProgress) continue;
      if (!map[assignee]) map[assignee] = { open: 0, inProgress: 0 };
      if (isOpen) map[assignee].open += 1;
      if (isInProgress) map[assignee].inProgress += 1;
    }
    return Object.entries(map)
      .map(([user, counts]) => ({
        user,
        open: counts.open,
        inProgress: counts.inProgress,
        total: counts.open + counts.inProgress,
      }))
      .sort((a, b) => b.total - a.total);
  }, [allBugs, openStatus, inProgressStatus]);

  const hasProject = activeProject != null;
  const activeProjectName =
    projects.find((p) => p.id === activeProject)?.name ?? "—";

  const pivotLoading = bugsLoading;

  return (
    <div className="p-6 space-y-6 min-h-full">
      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground tracking-tight flex items-center gap-2">
            <span className="text-accent">⚔</span> Dashboard
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {hasProject ? (
              <>
                Mission Control ·{" "}
                <span className="text-accent font-mono font-bold">
                  {activeProjectName}
                </span>
              </>
            ) : (
              "Select a project to begin"
            )}
          </p>
        </div>

        {/* Project selector */}
        {projLoading ? (
          <Skeleton className="h-9 w-52" />
        ) : projects.length === 0 ? (
          <span className="text-muted-foreground text-sm font-mono italic">
            No projects yet
          </span>
        ) : (
          <NinjaTooltip content="Select project to view dashboard" side="left">
            <select
              data-ocid="dashboard-project-select"
              value={activeProject?.toString() ?? ""}
              onChange={(e) =>
                setSelectedId(e.target.value ? BigInt(e.target.value) : null)
              }
              className={cn(
                "bg-card border border-border rounded-lg px-3 py-2 text-sm text-foreground",
                "transition-all duration-200 cursor-pointer min-w-[200px]",
                "hover:border-accent/60",
                "focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/40",
              )}
            >
              {projects.map((p) => (
                <option
                  key={p.id.toString()}
                  value={p.id.toString()}
                  className="bg-card text-foreground"
                >
                  {p.name}
                </option>
              ))}
            </select>
          </NinjaTooltip>
        )}
      </div>

      {/* ── No project selected ── */}
      {!hasProject && !projLoading && (
        <EmptyState message="No project selected. Choose one above to view dashboard data." />
      )}

      {/* ── Content (only when project selected) ── */}
      {hasProject && (
        <>
          {/* Stat Cards */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard
              label="Total Bugs"
              value={totalBugs}
              icon={Bug}
              accent
              tooltip="Total bugs across all statuses"
            />
            <StatCard
              label="Projects"
              value={projects.length}
              icon={FolderOpen}
              tooltip="Total projects"
            />
            <StatCard
              label="Open"
              value={
                statusCounts
                  .find((c) => c.status.toLowerCase() === "open")
                  ?.count.toString() ?? "0"
              }
              icon={TrendingUp}
              tooltip="Bugs currently open"
            />
            <StatCard
              label="Activities"
              value={recentActivity.length}
              icon={Activity}
              tooltip="Recent activity entries"
            />
          </div>

          {/* Pie chart + Status Pivot */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pie chart */}
            <div className="rounded-xl border border-border bg-card p-5">
              <h2 className="font-display text-sm font-bold text-muted-foreground uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="text-accent">◆</span> Status Distribution
              </h2>
              {countsLoading ? (
                <Skeleton className="h-56 w-full" />
              ) : chartData.length === 0 ? (
                <div className="h-56 flex items-center justify-center text-muted-foreground text-sm">
                  No bugs tracked yet
                </div>
              ) : (
                <ResponsiveContainer width="100%" height={230}>
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={58}
                      outerRadius={88}
                      paddingAngle={3}
                      dataKey="value"
                      animationBegin={0}
                      animationDuration={800}
                    >
                      {chartData.map((entry, idx) => (
                        <Cell
                          key={`cell-${entry.name}`}
                          fill={STATUS_COLORS[idx % STATUS_COLORS.length]}
                          stroke="oklch(0.17 0.008 260)"
                          strokeWidth={2}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      content={<NinjaChartTooltip total={totalBugs} />}
                    />
                    <Legend
                      formatter={(value) => (
                        <span className="text-xs text-foreground/80 font-mono">
                          {value}
                        </span>
                      )}
                    />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>

            {/* Status × pivot table */}
            <div className="rounded-xl border border-border bg-card p-5">
              <h2 className="font-display text-sm font-bold text-muted-foreground uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="text-accent">◆</span> Status Breakdown
              </h2>
              <StatusPivotTable data={statusCounts} loading={countsLoading} />
            </div>
          </div>

          {/* Priority Pivot + User Pivot */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Priority × Status pivot */}
            <div className="rounded-xl border border-border bg-card p-5">
              <h2 className="font-display text-sm font-bold text-muted-foreground uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="text-accent">◆</span> Priority × Status
                <span className="ml-auto text-[10px] font-mono text-muted-foreground/60 normal-case tracking-normal">
                  Bug count by priority and status
                </span>
              </h2>
              <PriorityPivotTable
                data={priorityPivotData}
                loading={pivotLoading}
              />
            </div>

            {/* User open/in-progress pivot */}
            <div className="rounded-xl border border-border bg-card p-5">
              <h2 className="font-display text-sm font-bold text-muted-foreground uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="text-accent">◆</span> Assignee Workload
                <span className="ml-auto text-[10px] font-mono text-muted-foreground/60 normal-case tracking-normal">
                  Open &amp; In Progress per user
                </span>
              </h2>
              <UserStatusPivotTable
                data={userPivotData}
                loading={pivotLoading}
                openStatuses={allStatusNames}
              />
            </div>
          </div>

          {/* Recent Activity */}
          <div className="rounded-xl border border-border bg-card p-5">
            <h2 className="font-display text-sm font-bold text-muted-foreground uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="text-accent">◆</span> Recent Activity
              {recentActivity.length > 0 && (
                <span className="ml-auto text-xs font-mono text-muted-foreground normal-case tracking-normal">
                  Last {Math.min(recentActivity.length, 10)} entries
                </span>
              )}
            </h2>
            {actLoading ? (
              <div className="space-y-3">
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : recentActivity.length === 0 ? (
              <div
                className="py-10 flex items-center justify-center text-muted-foreground text-sm"
                data-ocid="dashboard-activity-empty"
              >
                No activity recorded yet
              </div>
            ) : (
              <div
                data-ocid="dashboard-activity-list"
                className="divide-y divide-border/20"
              >
                {recentActivity.slice(0, 10).map((entry) => (
                  <ActivityRow key={entry.id.toString()} entry={entry} />
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
