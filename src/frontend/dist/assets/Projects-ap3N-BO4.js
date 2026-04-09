import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, N as NinjaTooltip, d as cn, S as Skeleton, u as ue } from "./index-CyvuzFj7.js";
import { B as Button, L as Label, I as Input } from "./label-D0Pz7Sb6.js";
import { P as Pencil, T as Trash2, U as User, D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-BVMLOhJD.js";
import { u as useProjects, d as useDeleteProject, e as useCreateProject, f as useUpdateProject } from "./useBackend-dV5OuPrx.js";
import { P as Plus } from "./plus-Z6dFoYnh.js";
import { Z as Zap } from "./zap-DDMhYJjo.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z",
      key: "1fr9dc"
    }
  ],
  ["path", { d: "M8 10v4", key: "tgpxqk" }],
  ["path", { d: "M12 10v2", key: "hh53o1" }],
  ["path", { d: "M16 10v6", key: "1d6xys" }]
];
const FolderKanban = createLucideIcon("folder-kanban", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const Users = createLucideIcon("users", __iconNode);
function getErrorMessage(err, fallback = "Operation failed") {
  if (err instanceof Error) {
    const match = err.message.match(/Reject text:\s*(.+)/i) ?? err.message.match(/Error: (.+)/i);
    return match ? match[1].trim() : err.message || fallback;
  }
  if (typeof err === "string" && err.length > 0) return err;
  return fallback;
}
function ProjectCard({
  project,
  onEdit,
  onDelete
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "project-card",
      className: cn("card-ninja group relative p-0", "animate-ninja-pop"),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-0.5 w-full bg-gradient-to-r from-transparent via-accent to-transparent opacity-70 group-hover:opacity-100 transition-opacity" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                    "bg-accent/10 border border-accent/30 text-accent",
                    "group-hover:bg-accent/20 group-hover:border-accent/60 transition-all duration-200"
                  ),
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(FolderKanban, { className: "h-5 w-5" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-base text-foreground truncate tracking-widest uppercase font-medium", children: project.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5 font-mono", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent/70", children: "#" }),
                  project.id.toString().padStart(4, "0")
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-150", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(NinjaTooltip, { content: "Edit Project", side: "top", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "project-edit-btn",
                  onClick: () => onEdit(project),
                  "aria-label": "Edit project",
                  className: cn(
                    "flex h-8 w-8 items-center justify-center rounded-lg",
                    "border border-transparent hover:border-accent/40",
                    "hover:bg-accent/15 hover:text-accent text-muted-foreground",
                    "btn-pop transition-all duration-150"
                  ),
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "h-3.5 w-3.5" })
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(NinjaTooltip, { content: "Delete Project", side: "top", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "project-delete-btn",
                  onClick: () => onDelete(project),
                  "aria-label": "Delete project",
                  className: cn(
                    "flex h-8 w-8 items-center justify-center rounded-lg",
                    "border border-transparent hover:border-destructive/40",
                    "hover:bg-destructive/15 hover:text-destructive text-muted-foreground",
                    "btn-pop transition-all duration-150"
                  ),
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
                }
              ) })
            ] })
          ] }),
          project.assignees.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 pt-3 border-t border-border/50 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-3.5 w-3.5 text-accent/60 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5 min-w-0", children: project.assignees.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: cn(
                  "inline-flex items-center rounded-sm px-2 py-0.5 text-xs font-mono",
                  "bg-accent/8 border border-accent/20 text-accent/80",
                  "group-hover:border-accent/40 group-hover:text-accent transition-colors"
                ),
                children: a
              },
              a
            )) })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 pt-3 border-t border-border/50 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-3.5 w-3.5 text-muted-foreground/30 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground/40 italic", children: "No assignees" })
          ] }),
          project.createdBy && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-3.5 w-3.5 text-muted-foreground/40 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground/50 font-mono", children: [
              "Created by",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/70", children: project.createdBy })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 h-px w-0 group-hover:w-full bg-accent/50 transition-all duration-300" })
      ]
    }
  );
}
function ProjectDialog({
  open,
  onClose,
  editProject
}) {
  const [name, setName] = reactExports.useState((editProject == null ? void 0 : editProject.name) ?? "");
  const [assignees, setAssignees] = reactExports.useState(
    (editProject == null ? void 0 : editProject.assignees.join(", ")) ?? ""
  );
  reactExports.useEffect(() => {
    setName((editProject == null ? void 0 : editProject.name) ?? "");
    setAssignees((editProject == null ? void 0 : editProject.assignees.join(", ")) ?? "");
  }, [editProject]);
  const createMutation = useCreateProject();
  const updateMutation = useUpdateProject();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const assigneeList = assignees.split(",").map((s) => s.trim()).filter(Boolean);
    try {
      if (editProject) {
        await updateMutation.mutateAsync({
          id: editProject.id,
          name,
          assignees: assigneeList
        });
        ue.success("Project updated");
      } else {
        await createMutation.mutateAsync({ name, assignees: assigneeList });
        ue.success("Project created");
      }
      onClose();
    } catch (err) {
      console.error(err);
      const action = editProject ? "update" : "create";
      ue.error(`Failed to ${action} project: ${getErrorMessage(err)}`);
    }
  };
  const isPending = createMutation.isPending || updateMutation.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "bg-card border-border max-w-md p-0 overflow-hidden",
      style: {
        boxShadow: "0 0 40px oklch(var(--accent) / 0.12), 0 8px 32px oklch(0 0 0 / 0.6)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-0.5 w-full bg-gradient-to-r from-transparent via-accent to-transparent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { className: "mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "flex items-center gap-2.5 text-foreground font-display text-base uppercase tracking-widest", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 border border-accent/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-4 w-4 text-accent" }) }),
            editProject ? "Edit Project" : "New Project"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "proj-name",
                  className: "text-xs font-mono uppercase tracking-widest text-accent/70",
                  children: "Project Name"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "proj-name",
                  "data-ocid": "project-name-input",
                  value: name,
                  onChange: (e) => setName(e.target.value),
                  placeholder: "e.g. Phoenix Backend",
                  required: true,
                  className: "bg-input border-border h-10 font-body placeholder:text-muted-foreground/40"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Label,
                {
                  htmlFor: "proj-assignees",
                  className: "text-xs font-mono uppercase tracking-widest text-accent/70",
                  children: [
                    "Assignees",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 text-muted-foreground/50 normal-case tracking-normal", children: "(comma separated)" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "proj-assignees",
                  "data-ocid": "project-assignees-input",
                  value: assignees,
                  onChange: (e) => setAssignees(e.target.value),
                  placeholder: "Alice, Bob, Charlie",
                  className: "bg-input border-border h-10 font-body placeholder:text-muted-foreground/40"
                }
              )
            ] }),
            (editProject == null ? void 0 : editProject.createdBy) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-mono uppercase tracking-widest text-muted-foreground/50", children: "Created By" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 rounded-lg border border-border/40 bg-muted/30 px-3 h-10", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-3.5 w-3.5 text-muted-foreground/40 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-mono text-muted-foreground/70", children: editProject.createdBy })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "pt-2 gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "ghost",
                  onClick: onClose,
                  className: "text-muted-foreground hover:text-foreground btn-pop",
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "submit",
                  "data-ocid": "project-submit-btn",
                  disabled: isPending,
                  className: cn(
                    "bg-accent text-accent-foreground font-display tracking-wider uppercase text-xs",
                    "hover:bg-accent/90 btn-pop",
                    "disabled:opacity-50 disabled:cursor-not-allowed"
                  ),
                  children: isPending ? "Saving…" : editProject ? "Update" : "Create"
                }
              )
            ] })
          ] })
        ] })
      ]
    }
  ) });
}
function Projects() {
  const { data: projects = [], isLoading } = useProjects();
  const deleteMutation = useDeleteProject();
  const [dialogOpen, setDialogOpen] = reactExports.useState(false);
  const [editProject, setEditProject] = reactExports.useState(null);
  const handleEdit = (p) => {
    setEditProject(p);
    setDialogOpen(true);
  };
  const handleDelete = async (p) => {
    if (!confirm(`Delete project "${p.name}"?`)) return;
    try {
      await deleteMutation.mutateAsync(p.id);
      ue.success("Project deleted");
    } catch (err) {
      console.error(err);
      ue.error(`Failed to delete project: ${getErrorMessage(err)}`);
    }
  };
  const openNew = () => {
    setEditProject(null);
    setDialogOpen(true);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl text-foreground font-display uppercase tracking-widest font-medium", children: "Projects" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1 font-mono", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent/60", children: "▸" }),
          " ",
          isLoading ? "Loading missions…" : `${projects.length} active mission${projects.length !== 1 ? "s" : ""}`
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(NinjaTooltip, { content: "Create new project", side: "left", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          "data-ocid": "new-project-btn",
          onClick: openNew,
          className: cn(
            "bg-accent text-accent-foreground gap-2 px-5",
            "btn-pop font-display tracking-wider uppercase text-xs",
            "border border-accent/60"
          ),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
            "New Project"
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px bg-gradient-to-r from-accent/30 via-border to-transparent" }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: [1, 2, 3, 4, 5, 6].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-ninja p-5 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-10 rounded-lg" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-16" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-px w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-48" })
    ] }, i)) }) : projects.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "projects-empty-state",
        className: cn(
          "flex flex-col items-center justify-center rounded-xl py-20 gap-5",
          "border border-dashed border-border/50",
          "bg-card/40"
        ),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-16 w-16 items-center justify-center rounded-xl bg-accent/10 border border-accent/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FolderKanban, { className: "h-8 w-8 text-accent/50" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground/70 font-display uppercase tracking-widest text-sm font-medium", children: "No Projects Yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm font-mono", children: "Begin your first mission" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              "data-ocid": "empty-new-project-btn",
              onClick: openNew,
              variant: "outline",
              className: "gap-2 border-accent/30 text-accent hover:bg-accent/10 hover:border-accent/60 btn-pop font-display tracking-wider uppercase text-xs",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
                "Create First Project"
              ]
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: projects.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      ProjectCard,
      {
        project: p,
        onEdit: handleEdit,
        onDelete: handleDelete
      },
      p.id.toString()
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ProjectDialog,
      {
        open: dialogOpen,
        onClose: () => setDialogOpen(false),
        editProject
      }
    )
  ] });
}
export {
  Projects as default
};
