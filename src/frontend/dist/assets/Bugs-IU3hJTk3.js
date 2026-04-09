import { c as createLucideIcon, r as reactExports, e as ReactDOM, j as jsxRuntimeExports, N as NinjaTooltip, d as cn, u as ue, B as Bug, S as Skeleton } from "./index-CyvuzFj7.js";
import { X, B as Button, L as Label, I as Input } from "./label-D0Pz7Sb6.js";
import { B as Badge } from "./badge-DRktKGsj.js";
import { P as Pencil, T as Trash2, D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, U as User, d as DialogFooter } from "./dialog-BVMLOhJD.js";
import { g as useSettings, u as useProjects, h as useCustomColumns, i as useUpdateBug, j as useBugs, k as useFilterBugs, l as useSearchBugs, m as useDeleteBug, n as useCreateBug, o as useAddCustomColumn, p as useRemoveCustomColumn } from "./useBackend-dV5OuPrx.js";
import { P as Plus } from "./plus-Z6dFoYnh.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M12 3v18", key: "108xh3" }]
];
const Columns2 = createLucideIcon("columns-2", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
];
const Image = createLucideIcon("image", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode);
function StarFilterPanel({
  open,
  onClose,
  filters,
  onReset,
  anchorRef
}) {
  const panelRef = reactExports.useRef(null);
  const [pos, setPos] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (!open || !anchorRef.current) return;
    const rect = anchorRef.current.getBoundingClientRect();
    setPos({
      top: rect.bottom + 8,
      left: rect.left + rect.width / 2
    });
  }, [open, anchorRef]);
  reactExports.useEffect(() => {
    if (!open) return;
    const update = () => {
      if (!anchorRef.current) return;
      const rect = anchorRef.current.getBoundingClientRect();
      setPos({ top: rect.bottom + 8, left: rect.left + rect.width / 2 });
    };
    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
    };
  }, [open, anchorRef]);
  reactExports.useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target) && anchorRef.current && !anchorRef.current.contains(e.target)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open, onClose, anchorRef]);
  reactExports.useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onClose]);
  if (!open || !pos) return null;
  return ReactDOM.createPortal(
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        ref: panelRef,
        "data-ocid": "star-filter-panel",
        "aria-label": "Filter panel",
        className: cn("pointer-events-auto animate-ninja-pop"),
        style: {
          position: "fixed",
          top: pos.top,
          left: pos.left,
          transform: "translateX(-50%)",
          width: 520,
          minHeight: 260,
          zIndex: 9999
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "aria-hidden": "true",
              className: "absolute inset-0 pointer-events-none",
              style: {
                background: "radial-gradient(ellipse at 50% 60%, oklch(0.35 0.18 145 / 0.18) 0%, transparent 70%)",
                clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
                transform: "scale(1.15)",
                top: -20,
                left: 0,
                right: 0,
                bottom: 0
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: cn(
                "relative rounded-2xl border bg-card",
                "border-accent/30 shadow-[0_0_40px_oklch(0.75_0.24_96/0.25),0_0_0_1px_oklch(0.75_0.24_96/0.08)]",
                "p-5"
              ),
              style: {
                background: "linear-gradient(135deg, oklch(0.15 0.02 145 / 0.97) 0%, oklch(0.13 0.008 260 / 0.97) 100%)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    "aria-hidden": "true",
                    className: "absolute -top-3 -right-3 w-6 h-6 opacity-70",
                    style: {
                      background: "oklch(var(--accent))",
                      clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)"
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        "aria-hidden": "true",
                        className: "inline-block w-4 h-4",
                        style: {
                          background: "oklch(var(--accent))",
                          clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)"
                        }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-sm font-bold text-accent tracking-widest uppercase", children: "Filter Targets" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(NinjaTooltip, { content: "Clear all filters", side: "top", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        "data-ocid": "filter-reset-btn",
                        onClick: onReset,
                        className: cn(
                          "text-xs font-mono text-muted-foreground px-2 py-1 rounded",
                          "hover:text-accent hover:bg-accent/10 transition-all hover:scale-105"
                        ),
                        children: "Reset"
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(NinjaTooltip, { content: "Close panel", side: "top", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        "data-ocid": "filter-close-btn",
                        onClick: onClose,
                        className: cn(
                          "flex h-6 w-6 items-center justify-center rounded",
                          "hover:bg-accent/20 hover:text-accent transition-all hover:scale-110",
                          "text-muted-foreground"
                        ),
                        "aria-label": "Close filter panel",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" })
                      }
                    ) })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: filters.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: `filter-${f.key}`,
                      className: "text-[10px] font-mono font-bold text-accent/70 uppercase tracking-widest",
                      children: f.label
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "select",
                    {
                      id: `filter-${f.key}`,
                      "data-ocid": `filter-${f.key}`,
                      value: f.value,
                      onChange: (e) => f.onChange(e.target.value),
                      className: cn(
                        "w-full rounded-lg border bg-muted/50 px-3 py-1.5",
                        "text-xs text-foreground font-mono",
                        "border-border/60 focus:border-accent focus:ring-0",
                        "transition-all duration-150 hover:border-accent/50",
                        "appearance-none cursor-pointer"
                      ),
                      style: {
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='oklch(0.75 0.24 96)' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 8px center",
                        paddingRight: "28px"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: "", children: [
                          "All ",
                          f.label
                        ] }),
                        f.options.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: opt.value, children: opt.label }, opt.value))
                      ]
                    }
                  )
                ] }, f.key)) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 flex items-center gap-1.5 flex-wrap", children: filters.map(
                  (f) => f.value ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: "inline-flex items-center gap-1 rounded-full bg-accent/15 border border-accent/30 px-2 py-0.5 text-[10px] font-mono text-accent",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-accent" }),
                        f.label,
                        ": ",
                        f.value
                      ]
                    },
                    f.key
                  ) : null
                ) })
              ]
            }
          )
        ]
      }
    ),
    document.body
  );
}
function getErrorMessage(err, fallback = "Operation failed") {
  if (err instanceof Error) {
    const match = err.message.match(/Reject text:\s*(.+)/i) ?? err.message.match(/Error: (.+)/i);
    return match ? match[1].trim() : err.message || fallback;
  }
  if (typeof err === "string" && err.length > 0) return err;
  return fallback;
}
const PRIORITY_COLORS = {
  Critical: { cls: "bg-destructive/20 text-destructive border-destructive/40" },
  High: {
    cls: "border",
    style: {
      background: "oklch(0.55 0.22 35 / 0.18)",
      color: "oklch(0.75 0.18 35)",
      borderColor: "oklch(0.55 0.22 35 / 0.40)"
    }
  },
  Medium: {
    cls: "border",
    style: {
      background: "oklch(0.82 0.18 85 / 0.18)",
      color: "oklch(0.82 0.14 85)",
      borderColor: "oklch(0.82 0.18 85 / 0.40)"
    }
  },
  Low: {
    cls: "border",
    style: {
      background: "oklch(0.65 0.18 145 / 0.18)",
      color: "oklch(0.72 0.16 145)",
      borderColor: "oklch(0.65 0.18 145 / 0.40)"
    }
  }
};
const SEVERITY_COLORS = {
  Blocker: { cls: "bg-destructive/20 text-destructive border-destructive/40" },
  Major: {
    cls: "border",
    style: {
      background: "oklch(0.55 0.22 35 / 0.18)",
      color: "oklch(0.75 0.18 35)",
      borderColor: "oklch(0.55 0.22 35 / 0.40)"
    }
  },
  Minor: {
    cls: "border",
    style: {
      background: "oklch(0.55 0.18 230 / 0.18)",
      color: "oklch(0.72 0.14 230)",
      borderColor: "oklch(0.55 0.18 230 / 0.40)"
    }
  },
  Trivial: { cls: "bg-muted text-muted-foreground border-border" }
};
function colorFor(map, val) {
  return map[val] ?? {
    cls: "bg-secondary/40 text-secondary-foreground border-border"
  };
}
function ShurikenIcon({ className }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      viewBox: "0 0 24 24",
      fill: "currentColor",
      className,
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 2L14.9 9.1 22 12l-7.1 2.9L12 22l-2.9-7.1L2 12l7.1-2.9z" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M12 2L14.9 9.1 22 12l-7.1 2.9L12 22l-2.9-7.1L2 12l7.1-2.9z",
            opacity: "0.4",
            transform: "rotate(22.5 12 12)"
          }
        )
      ]
    }
  );
}
function ImageThumb({ url }) {
  const [preview, setPreview] = reactExports.useState(false);
  if (!url)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/30 text-xs font-mono", children: "—" });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(NinjaTooltip, { content: "View screenshot", side: "top", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => setPreview(true),
        className: "w-10 h-8 rounded border border-border/60 overflow-hidden hover:scale-110 transition-transform",
        "aria-label": "View screenshot",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: url,
            alt: "bug screenshot",
            className: "w-full h-full object-cover"
          }
        )
      }
    ) }),
    preview && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fixed inset-0 z-[200] flex items-center justify-center bg-black/80", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "absolute inset-0 w-full h-full cursor-default",
          onClick: () => setPreview(false),
          "aria-label": "Close preview overlay"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: url,
          alt: "Full screenshot",
          className: "relative max-w-[90vw] max-h-[85vh] rounded-xl border border-border shadow-2xl"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "absolute top-4 right-4 text-white hover:text-accent",
          onClick: () => setPreview(false),
          "aria-label": "Close preview",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-6 w-6" })
        }
      )
    ] })
  ] });
}
function InlineAssigneeCell({
  bug,
  onSave
}) {
  const [editing, setEditing] = reactExports.useState(false);
  const [value, setValue] = reactExports.useState(bug.assignedTo ?? "");
  const inputRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    setValue(bug.assignedTo ?? "");
  }, [bug.assignedTo]);
  reactExports.useEffect(() => {
    var _a;
    if (editing) (_a = inputRef.current) == null ? void 0 : _a.focus();
  }, [editing]);
  const commit = async () => {
    setEditing(false);
    if (value !== (bug.assignedTo ?? "")) {
      await onSave(value);
    }
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter") commit();
    if (e.key === "Escape") {
      setValue(bug.assignedTo ?? "");
      setEditing(false);
    }
  };
  if (editing) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        ref: inputRef,
        "data-ocid": "bug-assignee-inline-input",
        value,
        onChange: (e) => setValue(e.target.value),
        onBlur: commit,
        onKeyDown: handleKeyDown,
        placeholder: "Assign to…",
        className: cn(
          "w-full min-w-[100px] rounded border bg-muted/60 px-2 py-0.5 text-xs font-mono text-foreground",
          "border-accent/60 focus:outline-none focus:ring-1 focus:ring-accent/50",
          "transition-all placeholder:text-muted-foreground/40"
        )
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(NinjaTooltip, { content: "Click to assign", side: "top", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      "data-ocid": "bug-assignee-cell",
      onClick: () => setEditing(true),
      className: cn(
        "flex items-center gap-1.5 rounded px-2 py-0.5 text-xs font-mono transition-all",
        "hover:bg-accent/10 hover:text-accent border border-transparent hover:border-accent/30",
        value ? "text-foreground/80" : "text-muted-foreground/40 italic"
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-3 w-3 shrink-0 opacity-60" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate max-w-[100px]", children: value || "Unassigned" })
      ]
    }
  ) });
}
function BugRow({
  bug,
  projectName,
  customCols,
  isDeleting,
  onEdit,
  onDelete,
  onSaveAssignee
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "tr",
    {
      "data-ocid": "bug-row",
      className: cn(
        "border-b border-border/30 transition-colors duration-150 hover:bg-accent/5 group",
        isDeleting && "opacity-40 pointer-events-none"
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 font-mono text-xs text-muted-foreground whitespace-nowrap", children: [
          "#",
          bug.id.toString()
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 max-w-[240px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          NinjaTooltip,
          {
            content: bug.description || "No description",
            side: "right",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-foreground truncate max-w-[220px] inline-block", children: bug.title }),
              bug.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground/60 font-mono line-clamp-1 max-w-[220px]", children: bug.description })
            ] })
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: "text-[10px] font-mono uppercase tracking-wider bg-secondary/30 text-secondary-foreground border-border/60",
            children: bug.status
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: cn(
              "text-[10px] font-mono uppercase tracking-wider border",
              colorFor(PRIORITY_COLORS, bug.priority).cls
            ),
            style: colorFor(PRIORITY_COLORS, bug.priority).style,
            children: bug.priority
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: cn(
              "text-[10px] font-mono uppercase tracking-wider border",
              colorFor(SEVERITY_COLORS, bug.severity).cls
            ),
            style: colorFor(SEVERITY_COLORS, bug.severity).style,
            children: bug.severity
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs text-muted-foreground font-mono whitespace-nowrap truncate max-w-[140px]", children: projectName }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(InlineAssigneeCell, { bug, onSave: onSaveAssignee }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ImageThumb, { url: bug.imageUrl }) }),
        customCols.map((col) => {
          const field = bug.customFields.find((f) => f.columnName === col.name);
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "td",
            {
              className: "px-4 py-3 text-xs text-muted-foreground font-mono",
              children: (field == null ? void 0 : field.value) || /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/30", children: "—" })
            },
            col.name
          );
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(NinjaTooltip, { content: "Edit bug", side: "top", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "bug-edit-btn",
              onClick: onEdit,
              className: "flex h-7 w-7 items-center justify-center rounded hover:bg-accent/20 hover:text-accent transition-all hover:scale-110",
              "aria-label": "Edit bug",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "h-3.5 w-3.5" })
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(NinjaTooltip, { content: "Delete bug", side: "top", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "bug-delete-btn",
              onClick: onDelete,
              className: "flex h-7 w-7 items-center justify-center rounded hover:bg-destructive/20 hover:text-destructive transition-all hover:scale-110",
              "aria-label": "Delete bug",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
            }
          ) })
        ] }) })
      ]
    }
  );
}
function BugDialog({
  open,
  onClose,
  editBug
}) {
  const { data: settings } = useSettings();
  const { data: projects = [] } = useProjects();
  const { data: customCols = [] } = useCustomColumns();
  const createMutation = useCreateBug();
  const updateMutation = useUpdateBug();
  const initForm = () => ({
    title: (editBug == null ? void 0 : editBug.title) ?? "",
    description: (editBug == null ? void 0 : editBug.description) ?? "",
    projectId: (editBug == null ? void 0 : editBug.projectId.toString()) ?? "",
    status: (editBug == null ? void 0 : editBug.status) ?? (settings == null ? void 0 : settings.statusValues[0]) ?? "",
    priority: (editBug == null ? void 0 : editBug.priority) ?? (settings == null ? void 0 : settings.priorityValues[0]) ?? "",
    severity: (editBug == null ? void 0 : editBug.severity) ?? (settings == null ? void 0 : settings.severityValues[0]) ?? "",
    imageUrl: (editBug == null ? void 0 : editBug.imageUrl) ?? "",
    assignedTo: (editBug == null ? void 0 : editBug.assignedTo) ?? "",
    customFields: (editBug == null ? void 0 : editBug.customFields) ?? []
  });
  const [form, setForm] = reactExports.useState(initForm);
  reactExports.useEffect(() => {
    if (open) setForm(initForm());
  }, [open]);
  reactExports.useEffect(() => {
    if (!editBug && settings) {
      setForm((f) => ({
        ...f,
        status: f.status || settings.statusValues[0] || "",
        priority: f.priority || settings.priorityValues[0] || "",
        severity: f.severity || settings.severityValues[0] || ""
      }));
    }
  }, [settings, editBug]);
  const setField = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));
  const setCustomField = (name, value) => setForm((f) => {
    const fields = f.customFields.filter((c) => c.columnName !== name);
    if (value) fields.push({ columnName: name, value });
    return { ...f, customFields: fields };
  });
  const getCustomField = (name) => {
    var _a;
    return ((_a = form.customFields.find((c) => c.columnName === name)) == null ? void 0 : _a.value) ?? "";
  };
  const handleImageFile = (e) => {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      var _a2;
      if (typeof ((_a2 = ev.target) == null ? void 0 : _a2.result) === "string")
        setField("imageUrl")(ev.target.result);
    };
    reader.readAsDataURL(file);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.projectId) {
      ue.error("Select a project");
      return;
    }
    const pid = BigInt(form.projectId);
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
          assignedTo: form.assignedTo
        });
        ue.success("Bug updated");
      } else {
        await createMutation.mutateAsync({
          projectId: pid,
          title: form.title,
          description: form.description,
          status: form.status,
          priority: form.priority,
          severity: form.severity,
          imageUrl: form.imageUrl || null,
          assignedTo: form.assignedTo
        });
        ue.success("Bug filed");
      }
      onClose();
    } catch (err) {
      console.error(err);
      ue.error(`Failed to save bug: ${getErrorMessage(err)}`);
    }
  };
  const isPending = createMutation.isPending || updateMutation.isPending;
  const selectCls = cn(
    "w-full rounded-lg border bg-muted/50 px-3 py-1.5 text-sm text-foreground",
    "border-border/60 focus:border-accent focus:outline-none transition-colors font-body"
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "bg-card border-border max-w-lg max-h-[90vh] overflow-y-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display text-foreground flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Bug, { className: "h-4 w-4 text-accent" }),
      editBug ? "Edit Bug Report" : "File New Bug"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4 mt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-muted-foreground text-xs uppercase tracking-wider", children: "Title *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            "data-ocid": "bug-title-input",
            value: form.title,
            onChange: (e) => setField("title")(e.target.value),
            placeholder: "Short description of the bug",
            required: true,
            className: "bg-muted/50 border-border/60 focus:border-accent"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-muted-foreground text-xs uppercase tracking-wider", children: "Description" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            "data-ocid": "bug-desc-input",
            value: form.description,
            onChange: (e) => setField("description")(e.target.value),
            rows: 3,
            placeholder: "Steps to reproduce, expected vs actual…",
            className: cn(selectCls, "resize-none")
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-muted-foreground text-xs uppercase tracking-wider", children: "Project *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              "data-ocid": "bug-project-select",
              value: form.projectId,
              onChange: (e) => setField("projectId")(e.target.value),
              required: true,
              className: selectCls,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select project" }),
                projects.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: p.id.toString(), children: p.name }, p.id.toString()))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-muted-foreground text-xs uppercase tracking-wider", children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              "data-ocid": "bug-status-select",
              value: form.status,
              onChange: (e) => setField("status")(e.target.value),
              className: selectCls,
              children: ((settings == null ? void 0 : settings.statusValues) ?? ["Open"]).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: s }, s))
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-muted-foreground text-xs uppercase tracking-wider", children: "Priority" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              "data-ocid": "bug-priority-select",
              value: form.priority,
              onChange: (e) => setField("priority")(e.target.value),
              className: selectCls,
              children: ((settings == null ? void 0 : settings.priorityValues) ?? ["Medium"]).map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: p, children: p }, p))
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-muted-foreground text-xs uppercase tracking-wider", children: "Severity" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              "data-ocid": "bug-severity-select",
              value: form.severity,
              onChange: (e) => setField("severity")(e.target.value),
              className: selectCls,
              children: ((settings == null ? void 0 : settings.severityValues) ?? ["Minor"]).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: s }, s))
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-muted-foreground text-xs uppercase tracking-wider flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-3 w-3" }),
          "Assigned To"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            "data-ocid": "bug-assignee-input",
            value: form.assignedTo,
            onChange: (e) => setField("assignedTo")(e.target.value),
            placeholder: "e.g. Alice",
            className: "bg-muted/50 border-border/60 focus:border-accent"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-muted-foreground text-xs uppercase tracking-wider", children: "Screenshot / Image" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "label",
            {
              htmlFor: "bug-image-file",
              className: cn(
                "flex items-center gap-2 cursor-pointer rounded-lg border border-dashed border-border/60",
                "px-4 py-2 text-xs text-muted-foreground hover:border-accent/50 hover:text-accent",
                "transition-all hover:scale-[1.02]"
              ),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "h-3.5 w-3.5" }),
                form.imageUrl ? "Change image" : "Upload image",
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "bug-image-file",
                    "data-ocid": "bug-image-input",
                    type: "file",
                    accept: "image/*",
                    className: "sr-only",
                    onChange: handleImageFile
                  }
                )
              ]
            }
          ),
          form.imageUrl && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-12 h-10 rounded overflow-hidden border border-border/60", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: form.imageUrl,
                alt: "Preview",
                className: "w-full h-full object-cover"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setField("imageUrl")(""),
                className: "absolute top-0 right-0 bg-background/80 p-0.5 rounded-bl text-muted-foreground hover:text-destructive",
                "aria-label": "Remove image",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" })
              }
            )
          ] })
        ] })
      ] }),
      customCols.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 pt-1 border-t border-border/40", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-mono text-muted-foreground uppercase tracking-widest", children: "Custom Fields" }),
        customCols.map((col) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-muted-foreground text-xs uppercase tracking-wider", children: col.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              "data-ocid": `bug-custom-${col.name}`,
              value: getCustomField(col.name),
              onChange: (e) => setCustomField(col.name, e.target.value),
              placeholder: `${col.dataType} value`,
              className: "bg-muted/50 border-border/60 focus:border-accent text-sm"
            }
          )
        ] }, col.name))
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "ghost",
            onClick: onClose,
            className: "hover:scale-105 transition-transform",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "submit",
            "data-ocid": "bug-submit-btn",
            disabled: isPending,
            className: "bg-accent text-accent-foreground hover:bg-accent/90 hover:scale-105 transition-transform gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Bug, { className: "h-3.5 w-3.5" }),
              isPending ? "Saving…" : editBug ? "Update Bug" : "File Bug"
            ]
          }
        )
      ] })
    ] })
  ] }) });
}
function ManageColumnsDialog({
  open,
  onClose
}) {
  const { data: cols = [] } = useCustomColumns();
  const addMutation = useAddCustomColumn();
  const removeMutation = useRemoveCustomColumn();
  const [name, setName] = reactExports.useState("");
  const [dataType, setDataType] = reactExports.useState("text");
  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      await addMutation.mutateAsync({ name: name.trim(), dataType });
      ue.success(`Column "${name}" added`);
      setName("");
    } catch (err) {
      console.error(err);
      ue.error(`Failed to add column: ${getErrorMessage(err)}`);
    }
  };
  const handleRemove = async (col) => {
    if (!confirm(`Remove column "${col.name}"?`)) return;
    try {
      await removeMutation.mutateAsync(col.name);
      ue.success(`Column "${col.name}" removed`);
    } catch (err) {
      console.error(err);
      ue.error(`Failed to remove column: ${getErrorMessage(err)}`);
    }
  };
  const selectCls = cn(
    "rounded-lg border bg-muted/50 px-2 py-1.5 text-xs text-foreground font-mono w-24",
    "border-border/60 focus:border-accent focus:outline-none"
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "bg-card border-border max-w-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display text-foreground flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Columns2, { className: "h-4 w-4 text-accent" }),
      "Manage Columns"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 max-h-48 overflow-y-auto pr-1", children: cols.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center py-4", children: "No custom columns yet" }) : cols.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center justify-between rounded-lg border border-border/60 bg-muted/30 px-3 py-2",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-foreground font-mono", children: [
            c.name,
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 text-[10px] text-muted-foreground uppercase", children: c.dataType })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(NinjaTooltip, { content: "Remove column", side: "left", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": `remove-col-${c.name}`,
              onClick: () => handleRemove(c),
              className: "p-1 rounded hover:bg-destructive/20 hover:text-destructive transition-all hover:scale-110",
              "aria-label": `Remove ${c.name}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" })
            }
          ) })
        ]
      },
      c.name
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "form",
      {
        onSubmit: handleAdd,
        className: "border-t border-border/40 pt-3 space-y-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-mono text-muted-foreground uppercase tracking-widest", children: "Add column" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                "data-ocid": "new-col-name-input",
                value: name,
                onChange: (e) => setName(e.target.value),
                placeholder: "Column name",
                className: "bg-muted/50 border-border/60 focus:border-accent text-sm flex-1",
                required: true
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "select",
              {
                "data-ocid": "new-col-type-select",
                value: dataType,
                onChange: (e) => setDataType(e.target.value),
                className: selectCls,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "text", children: "text" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "number", children: "number" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "date", children: "date" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "url", children: "url" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "submit",
              "data-ocid": "add-col-btn",
              disabled: addMutation.isPending,
              className: "w-full bg-accent text-accent-foreground hover:bg-accent/90 hover:scale-[1.02] transition-transform gap-2 text-sm",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5" }),
                "Add Column"
              ]
            }
          )
        ]
      }
    )
  ] }) });
}
function Bugs() {
  const { data: settings } = useSettings();
  const { data: projects = [] } = useProjects();
  const { data: customCols = [] } = useCustomColumns();
  const updateMutation = useUpdateBug();
  const [searchQ, setSearchQ] = reactExports.useState(() => {
    const url = new URL(window.location.href);
    return url.searchParams.get("q") ?? "";
  });
  const [debouncedQ, setDebouncedQ] = reactExports.useState(searchQ);
  reactExports.useEffect(() => {
    const t = setTimeout(() => setDebouncedQ(searchQ), 300);
    return () => clearTimeout(t);
  }, [searchQ]);
  reactExports.useEffect(() => {
    const url = new URL(window.location.href);
    if (debouncedQ) url.searchParams.set("q", debouncedQ);
    else url.searchParams.delete("q");
    window.history.replaceState({}, "", url.toString());
  }, [debouncedQ]);
  const [filterOpen, setFilterOpen] = reactExports.useState(false);
  const [projectFilter, setProjectFilter] = reactExports.useState("");
  const [statusFilter, setStatusFilter] = reactExports.useState("");
  const [priorityFilter, setPriorityFilter] = reactExports.useState("");
  const [severityFilter, setSeverityFilter] = reactExports.useState("");
  const filterAnchorRef = reactExports.useRef(null);
  const hasFilters = !!(projectFilter || statusFilter || priorityFilter || severityFilter);
  const isSearching = debouncedQ.length > 0;
  const activeFilterCount = [
    projectFilter,
    statusFilter,
    priorityFilter,
    severityFilter
  ].filter(Boolean).length;
  const pid = projectFilter ? BigInt(projectFilter) : null;
  const { data: allBugs = [], isLoading: allLoading } = useBugs();
  const { data: filteredBugs = [], isLoading: filterLoading } = useFilterBugs(
    pid,
    statusFilter || null,
    priorityFilter || null,
    severityFilter || null
  );
  const { data: searchBugs = [], isLoading: searchLoading } = useSearchBugs(debouncedQ);
  const displayBugs = reactExports.useMemo(() => {
    if (isSearching) return searchBugs;
    if (hasFilters) return filteredBugs;
    return allBugs;
  }, [isSearching, hasFilters, searchBugs, filteredBugs, allBugs]);
  const isLoading = allLoading || filterLoading || searchLoading;
  const [bugDialog, setBugDialog] = reactExports.useState(false);
  const [editBug, setEditBug] = reactExports.useState(null);
  const [colDialog, setColDialog] = reactExports.useState(false);
  const [deletingId, setDeletingId] = reactExports.useState(null);
  const deleteMutation = useDeleteBug();
  const openNew = () => {
    setEditBug(null);
    setBugDialog(true);
  };
  const openEdit = (b) => {
    setEditBug(b);
    setBugDialog(true);
  };
  const handleDelete = async (b) => {
    if (!confirm(`Delete bug #${b.id} "${b.title}"?`)) return;
    setDeletingId(b.id);
    try {
      await deleteMutation.mutateAsync(b.id);
      ue.success("Bug deleted");
    } catch (err) {
      console.error(err);
      ue.error(`Failed to delete bug: ${getErrorMessage(err)}`);
    } finally {
      setDeletingId(null);
    }
  };
  const handleSaveAssignee = reactExports.useCallback(
    async (bug, assignedTo) => {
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
          assignedTo
        });
        ue.success("Assignee updated");
      } catch (err) {
        console.error(err);
        ue.error(`Failed to update assignee: ${getErrorMessage(err)}`);
      }
    },
    [updateMutation]
  );
  const resetFilters = reactExports.useCallback(() => {
    setProjectFilter("");
    setStatusFilter("");
    setPriorityFilter("");
    setSeverityFilter("");
    setFilterOpen(false);
  }, []);
  const projectName = (id) => {
    var _a;
    return ((_a = projects.find((p) => p.id === id)) == null ? void 0 : _a.name) ?? `#${id}`;
  };
  const colCount = 9 + customCols.length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-2xl font-bold text-foreground tracking-tight flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Bug, { className: "h-6 w-6 text-accent" }),
          "Bug Reports"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
          displayBugs.length,
          " ",
          isSearching ? "results" : "bugs filed",
          " ",
          isSearching && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-accent/70 font-mono", children: [
            'for "',
            debouncedQ,
            '"'
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(NinjaTooltip, { content: "Manage custom columns", side: "bottom", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            "data-ocid": "manage-columns-btn",
            variant: "outline",
            size: "sm",
            onClick: () => setColDialog(true),
            className: "border-border/60 hover:border-accent/50 hover:scale-105 transition-transform gap-1.5 text-xs",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Columns2, { className: "h-3.5 w-3.5" }),
              "Columns"
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(NinjaTooltip, { content: "File a new bug report", side: "bottom", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            "data-ocid": "new-bug-btn",
            onClick: openNew,
            size: "sm",
            className: "bg-accent text-accent-foreground hover:bg-accent/90 hover:scale-105 transition-transform gap-1.5 text-xs",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5" }),
              "File Bug"
            ]
          }
        ) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 max-w-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            "data-ocid": "bug-search-input",
            type: "search",
            value: searchQ,
            onChange: (e) => setSearchQ(e.target.value),
            placeholder: "Search by ID or title…",
            className: cn(
              "w-full rounded-lg border bg-muted/50 pl-9 pr-8 py-2 text-sm text-foreground",
              "border-border/60 focus:border-accent focus:outline-none font-body",
              "transition-colors duration-150 placeholder:text-muted-foreground/50"
            )
          }
        ),
        searchQ && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setSearchQ(""),
            className: "absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground",
            "aria-label": "Clear search",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        NinjaTooltip,
        {
          content: filterOpen ? "Close filters" : "Open filter panel",
          side: "top",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              ref: filterAnchorRef,
              type: "button",
              "data-ocid": "filter-trigger-btn",
              onClick: () => setFilterOpen((v) => !v),
              "aria-label": "Toggle filters",
              "aria-expanded": filterOpen,
              className: cn(
                "relative flex h-9 w-9 items-center justify-center rounded-lg border transition-all duration-200",
                "hover:scale-110 hover:shadow-[0_0_14px_oklch(0.75_0.24_96/0.4)]",
                filterOpen || hasFilters ? "border-accent bg-accent/15 text-accent" : "border-border/60 bg-muted/30 text-muted-foreground hover:border-accent/50 hover:text-accent"
              ),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ShurikenIcon, { className: "h-4 w-4" }),
                activeFilterCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-accent-foreground text-[9px] font-bold font-mono", children: activeFilterCount })
              ]
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StarFilterPanel,
        {
          open: filterOpen,
          onClose: () => setFilterOpen(false),
          anchorRef: filterAnchorRef,
          onReset: resetFilters,
          filters: [
            {
              key: "project",
              label: "Project",
              value: projectFilter,
              onChange: setProjectFilter,
              options: projects.map((p) => ({
                value: p.id.toString(),
                label: p.name
              }))
            },
            {
              key: "status",
              label: "Status",
              value: statusFilter,
              onChange: setStatusFilter,
              options: ((settings == null ? void 0 : settings.statusValues) ?? []).map((s) => ({
                value: s,
                label: s
              }))
            },
            {
              key: "priority",
              label: "Priority",
              value: priorityFilter,
              onChange: setPriorityFilter,
              options: ((settings == null ? void 0 : settings.priorityValues) ?? []).map((s) => ({
                value: s,
                label: s
              }))
            },
            {
              key: "severity",
              label: "Severity",
              value: severityFilter,
              onChange: setSeverityFilter,
              options: ((settings == null ? void 0 : settings.severityValues) ?? []).map((s) => ({
                value: s,
                label: s
              }))
            }
          ]
        }
      ),
      hasFilters && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: resetFilters,
          "data-ocid": "filter-clear-btn",
          className: "flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-mono text-accent hover:bg-accent/20 transition-all hover:scale-105",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" }),
            "Clear ",
            activeFilterCount,
            " filter",
            activeFilterCount > 1 ? "s" : ""
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-border/60 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/60 bg-muted/40", children: [
        [
          "ID",
          "Title",
          "Status",
          "Priority",
          "Severity",
          "Project",
          "Assigned To",
          "Image"
        ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "th",
          {
            className: "px-4 py-3 text-left text-[10px] font-mono font-bold text-muted-foreground uppercase tracking-widest",
            children: h
          },
          h
        )),
        customCols.map((col) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "th",
          {
            className: "px-4 py-3 text-left text-[10px] font-mono font-bold text-accent/60 uppercase tracking-widest",
            children: col.name
          },
          col.name
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right text-[10px] font-mono font-bold text-muted-foreground uppercase tracking-widest w-24", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: isLoading ? ["r0", "r1", "r2", "r3", "r4"].map((rk) => /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border/30", children: Array.from({ length: colCount }, (_, j) => `c${j}`).map(
        (ck) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full rounded" }) }, ck)
      ) }, rk)) : displayBugs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: colCount, className: "py-16 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "bugs-empty-state",
          className: "flex flex-col items-center gap-3",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Bug, { className: "h-10 w-10 text-muted-foreground/20" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm font-body", children: isSearching ? "No bugs match your search" : hasFilters ? "No bugs match the active filters" : "No bugs filed yet — excellent work, ninja!" }),
            !isSearching && !hasFilters && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                onClick: openNew,
                variant: "outline",
                size: "sm",
                className: "hover:scale-105 transition-transform gap-2",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5" }),
                  "File first bug"
                ]
              }
            )
          ]
        }
      ) }) }) : displayBugs.map((bug) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        BugRow,
        {
          bug,
          projectName: projectName(bug.projectId),
          customCols,
          isDeleting: deletingId === bug.id,
          onEdit: () => openEdit(bug),
          onDelete: () => handleDelete(bug),
          onSaveAssignee: (val) => handleSaveAssignee(bug, val)
        },
        bug.id.toString()
      )) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      BugDialog,
      {
        open: bugDialog,
        onClose: () => setBugDialog(false),
        editBug
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ManageColumnsDialog,
      {
        open: colDialog,
        onClose: () => setColDialog(false)
      }
    )
  ] });
}
export {
  Bugs as default
};
