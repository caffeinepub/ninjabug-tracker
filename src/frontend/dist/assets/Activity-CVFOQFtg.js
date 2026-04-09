import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, d as cn, S as Skeleton, N as NinjaTooltip } from "./index-YS4MEcoR.js";
import { p as useActivity, q as useActivityByProject, u as useProjects, A as ActionType } from "./useBackend-BNgYk3Sz.js";
import { B as Badge } from "./badge-Dfs8EjSl.js";
import { X, B as Button, L as Label, I as Input } from "./label-BQ7Rt7Dd.js";
import { Z as Zap } from "./zap-qww8nVuW.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M16 18h.01", key: "kzsmim" }]
];
const CalendarDays = createLucideIcon("calendar-days", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
      key: "sc7q7i"
    }
  ]
];
const Funnel = createLucideIcon("funnel", __iconNode);
function formatRelative(ts) {
  const ms = Number(ts / 1000000n);
  const diff = Date.now() - ms;
  const s = Math.floor(diff / 1e3);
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
function formatAbsolute(ts) {
  const d = new Date(Number(ts / 1000000n));
  return d.toLocaleString(void 0, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
}
const ACTION_CONFIG = {
  [ActionType.Created]: {
    label: "Created",
    cls: "border-accent/50 text-accent bg-accent/10",
    dot: "bg-accent border-accent shadow-[0_0_6px_oklch(0.75_0.24_96/0.7)]"
  },
  [ActionType.Updated]: {
    label: "Updated",
    cls: "border-primary/50 text-primary bg-primary/10",
    dot: "bg-primary border-primary shadow-[0_0_6px_oklch(0.82_0.18_85/0.6)]"
  },
  [ActionType.Deleted]: {
    label: "Deleted",
    cls: "border-destructive/50 text-destructive bg-destructive/10",
    dot: "bg-destructive border-destructive shadow-[0_0_6px_oklch(0.58_0.26_30/0.7)]"
  }
};
function ActivityRow({
  entry,
  projectName,
  isLast
}) {
  const cfg = ACTION_CONFIG[entry.actionType] ?? ACTION_CONFIG[ActionType.Updated];
  const relative = formatRelative(entry.timestamp);
  const absolute = formatAbsolute(entry.timestamp);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "activity-row",
      className: "flex items-start gap-4 px-5 py-4 group hover:bg-accent/5 transition-colors duration-200 rounded-lg",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center mt-1 shrink-0 w-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn("h-2.5 w-2.5 rounded-full border", cfg.dot) }),
          !isLast && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-px flex-1 bg-border/40 mt-1 min-h-[20px]" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 pb-0.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: cn(
                  "inline-flex items-center border rounded px-2 py-0.5 text-xs font-mono font-bold tracking-wide",
                  cfg.cls
                ),
                children: cfg.label
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground/90 tracking-wide", children: entry.changedBy }),
            entry.bugId != null && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "outline",
                className: "font-mono text-[10px] px-1.5 py-0 border-muted-foreground/40 text-muted-foreground",
                children: [
                  "Bug #",
                  entry.bugId.toString()
                ]
              }
            ),
            entry.fieldName != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
              "·",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent/80 font-mono", children: entry.fieldName })
            ] })
          ] }),
          entry.oldValue != null && entry.newValue != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1.5 flex items-center gap-2 text-xs font-mono flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive/70 line-through max-w-[160px] truncate", children: entry.oldValue }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-base leading-none", children: "→" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent/90 max-w-[160px] truncate", children: entry.newValue })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1.5 flex items-center gap-2 text-xs text-muted-foreground flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-60", children: "📁" }),
              projectName
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-40", children: "·" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(NinjaTooltip, { content: absolute, side: "bottom", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "cursor-default underline-offset-2 hover:underline decoration-dotted decoration-accent/50 transition-smooth", children: relative }) })
          ] })
        ] })
      ]
    }
  );
}
function FilterBar({
  projects,
  filters,
  onChange,
  onClear,
  activeCount
}) {
  const [open, setOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        "data-ocid": "activity-filter-btn",
        variant: "outline",
        size: "sm",
        className: cn(
          "gap-2 transition-all duration-200 hover:scale-105 active:scale-95",
          "border-border/60 hover:border-accent/60 hover:text-accent hover:bg-accent/10",
          activeCount > 0 && "border-accent/60 text-accent bg-accent/10 shadow-[0_0_12px_oklch(0.75_0.24_96/0.2)]"
        ),
        onClick: () => setOpen((v) => !v),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "h-3.5 w-3.5" }),
          "Filters",
          activeCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-0.5 rounded-full bg-accent text-accent-foreground text-[10px] font-bold px-1.5 py-0 leading-[18px] inline-block", children: activeCount })
        ]
      }
    ),
    open && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "activity-filter-panel",
        className: cn(
          "absolute top-full right-0 mt-2 z-40 w-[320px]",
          "rounded-xl border border-accent/30 bg-card p-5 shadow-[0_8px_32px_oklch(0_0_0/0.5),0_0_20px_oklch(0.75_0.24_96/0.1)]",
          "animate-ninja-pop"
        ),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono font-bold text-accent tracking-widest uppercase", children: "◆ Filter Activity" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setOpen(false),
                className: "text-muted-foreground hover:text-foreground transition-colors",
                "aria-label": "Close filter panel",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground uppercase tracking-widest font-mono", children: "Project" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "select",
                {
                  "data-ocid": "activity-filter-project",
                  value: filters.projectId,
                  onChange: (e) => onChange({ projectId: e.target.value }),
                  className: cn(
                    "w-full rounded-md border border-input bg-background px-3 py-2",
                    "text-sm text-foreground focus:outline-none",
                    "transition-smooth"
                  ),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "All projects" }),
                    projects.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: p.id.toString(), children: p.name }, p.id.toString()))
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs text-muted-foreground uppercase tracking-widest font-mono flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "h-3 w-3" }),
                " From"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  "data-ocid": "activity-filter-date-from",
                  type: "date",
                  value: filters.dateFrom,
                  onChange: (e) => onChange({ dateFrom: e.target.value }),
                  className: "text-sm"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs text-muted-foreground uppercase tracking-widest font-mono flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "h-3 w-3" }),
                " To"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  "data-ocid": "activity-filter-date-to",
                  type: "date",
                  value: filters.dateTo,
                  onChange: (e) => onChange({ dateTo: e.target.value }),
                  className: "text-sm"
                }
              )
            ] }),
            activeCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                "data-ocid": "activity-filter-clear",
                variant: "ghost",
                size: "sm",
                className: "w-full text-destructive/70 hover:text-destructive hover:bg-destructive/10 transition-smooth",
                onClick: () => {
                  onClear();
                  setOpen(false);
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5 mr-1" }),
                  " Clear filters"
                ]
              }
            )
          ] })
        ]
      }
    )
  ] });
}
function ActivitySkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-5 space-y-5", children: [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-3 rounded-full mt-1" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-2/5" })
    ] })
  ] }, i)) });
}
function Activity() {
  const [filters, setFilters] = reactExports.useState({
    projectId: "",
    dateFrom: "",
    dateTo: ""
  });
  const selectedProjectId = reactExports.useMemo(
    () => filters.projectId ? BigInt(filters.projectId) : null,
    [filters.projectId]
  );
  const { data: allActivities = [], isLoading: loadingAll } = useActivity();
  const { data: projectActivities = [], isLoading: loadingProject } = useActivityByProject(selectedProjectId);
  const { data: projects = [] } = useProjects();
  const isLoading = selectedProjectId ? loadingProject : loadingAll;
  const rawActivities = selectedProjectId ? projectActivities : allActivities;
  const projectMap = reactExports.useMemo(
    () => new Map(projects.map((p) => [p.id.toString(), p.name])),
    [projects]
  );
  const filtered = reactExports.useMemo(() => {
    let list = [...rawActivities];
    if (filters.dateFrom) {
      const from = new Date(filters.dateFrom).getTime();
      list = list.filter((a) => Number(a.timestamp / 1000000n) >= from);
    }
    if (filters.dateTo) {
      const to = new Date(filters.dateTo).getTime() + 864e5;
      list = list.filter((a) => Number(a.timestamp / 1000000n) <= to);
    }
    return list.sort((a, b) => Number(b.timestamp - a.timestamp));
  }, [rawActivities, filters.dateFrom, filters.dateTo]);
  const activeFilterCount = [
    filters.projectId,
    filters.dateFrom,
    filters.dateTo
  ].filter(Boolean).length;
  function updateFilter(partial) {
    setFilters((prev) => ({ ...prev, ...partial }));
  }
  function clearFilters() {
    setFilters({ projectId: "", dateFrom: "", dateTo: "" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6 max-w-4xl mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-2xl font-bold text-foreground tracking-tight flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Zap,
            {
              className: "h-5 w-5 text-accent",
              style: { filter: "drop-shadow(0 0 6px oklch(0.75 0.24 96/0.7))" }
            }
          ),
          "Activity Log"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
          "Full audit trail",
          !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-1 font-mono text-accent/80", children: [
            "· ",
            filtered.length,
            " event",
            filtered.length !== 1 ? "s" : "",
            activeFilterCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: " (filtered)" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        FilterBar,
        {
          projects,
          filters,
          onChange: updateFilter,
          onClear: clearFilters,
          activeCount: activeFilterCount
        }
      )
    ] }),
    activeFilterCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "activity-filter-chips", className: "flex flex-wrap gap-2", children: [
      filters.projectId && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 text-accent text-xs px-3 py-1 font-mono", children: [
        "📁 ",
        projectMap.get(filters.projectId) ?? filters.projectId,
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => updateFilter({ projectId: "" }),
            className: "hover:text-accent/60 transition-colors",
            "aria-label": "Remove project filter",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" })
          }
        )
      ] }),
      filters.dateFrom && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 text-primary text-xs px-3 py-1 font-mono", children: [
        "From ",
        filters.dateFrom,
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => updateFilter({ dateFrom: "" }),
            className: "hover:text-primary/60 transition-colors",
            "aria-label": "Remove from date filter",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" })
          }
        )
      ] }),
      filters.dateTo && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 text-primary text-xs px-3 py-1 font-mono", children: [
        "To ",
        filters.dateTo,
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => updateFilter({ dateTo: "" }),
            className: "hover:text-primary/60 transition-colors",
            "aria-label": "Remove to date filter",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-border bg-card overflow-hidden", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(ActivitySkeleton, {}) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "activity-empty-state",
        className: "flex flex-col items-center justify-center py-20 gap-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl opacity-20", children: "⚡" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-1 -right-1 text-2xl opacity-10 animate-pulse", children: "✦" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/70 font-medium", children: activeFilterCount > 0 ? "No activity matches your filters" : "No activity recorded yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: activeFilterCount > 0 ? "Try adjusting or clearing your filters" : "Activity will appear here once bugs are created or updated" })
          ] }),
          activeFilterCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "gap-2 hover:scale-105 transition-transform",
              onClick: clearFilters,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" }),
                " Clear filters"
              ]
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border/20 py-2", children: filtered.map((entry, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      ActivityRow,
      {
        entry,
        projectName: projectMap.get(entry.projectId.toString()) ?? "Unknown",
        isLast: idx === filtered.length - 1
      },
      entry.id.toString()
    )) }) })
  ] });
}
export {
  Activity as default
};
