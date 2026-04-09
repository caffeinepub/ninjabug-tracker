import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, S as Skeleton, N as NinjaTooltip, u as ue } from "./index-YS4MEcoR.js";
import { f as useSettings, g as useCustomColumns, r as useSetDropdownValues, n as useAddCustomColumn, o as useRemoveCustomColumn, D as DropdownKey } from "./useBackend-BNgYk3Sz.js";
import { L as Label, X, I as Input, B as Button } from "./label-BQ7Rt7Dd.js";
import { P as Plus } from "./plus-Q_BsHxb9.js";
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
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
];
const Save = createLucideIcon("save", __iconNode);
function TagEditor({
  label,
  values,
  onSave,
  isPending,
  ocid
}) {
  const [localVals, setLocalVals] = reactExports.useState(values);
  const [newVal, setNewVal] = reactExports.useState("");
  const add = () => {
    const v = newVal.trim();
    if (v && !localVals.includes(v)) {
      setLocalVals((prev) => [...prev, v]);
      setNewVal("");
    }
  };
  const remove = (v) => setLocalVals((prev) => prev.filter((x) => x !== v));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-5 space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display text-sm font-bold text-foreground uppercase tracking-wider", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 min-h-[32px]", children: localVals.map((v) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "span",
      {
        className: "flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-3 py-1 text-xs font-mono text-foreground",
        children: [
          v,
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => remove(v),
              className: "text-muted-foreground hover:text-destructive transition-colors",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" })
            }
          )
        ]
      },
      v
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          "data-ocid": `${ocid}-input`,
          placeholder: `Add ${label.toLowerCase()} value…`,
          value: newVal,
          onChange: (e) => setNewVal(e.target.value),
          onKeyDown: (e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add();
            }
          },
          className: "bg-input border-border focus:ring-accent text-sm"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "outline",
          size: "icon",
          onClick: add,
          className: "hover:border-accent hover:text-accent hover:scale-110 transition-all",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          "data-ocid": `${ocid}-save-btn`,
          type: "button",
          onClick: () => onSave(localVals),
          disabled: isPending,
          className: "bg-accent text-accent-foreground hover:bg-accent/90 hover:scale-105 transition-transform gap-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "h-4 w-4" }),
            "Save"
          ]
        }
      )
    ] })
  ] });
}
function Settings() {
  const { data: settings, isLoading } = useSettings();
  const { data: columns = [], isLoading: colLoading } = useCustomColumns();
  const setDropdown = useSetDropdownValues();
  const addColumn = useAddCustomColumn();
  const removeColumn = useRemoveCustomColumn();
  const [newColName, setNewColName] = reactExports.useState("");
  const [newColType, setNewColType] = reactExports.useState("text");
  const handleSaveDropdown = async (key, values) => {
    try {
      await setDropdown.mutateAsync({ key, values });
      ue.success(`${key} values updated`);
    } catch {
      ue.error("Update failed");
    }
  };
  const handleAddColumn = async (e) => {
    e.preventDefault();
    if (!newColName.trim()) return;
    try {
      await addColumn.mutateAsync({
        name: newColName.trim(),
        dataType: newColType
      });
      ue.success("Column added");
      setNewColName("");
      setNewColType("text");
    } catch {
      ue.error("Failed to add column");
    }
  };
  const handleRemoveColumn = async (name) => {
    try {
      await removeColumn.mutateAsync(name);
      ue.success("Column removed");
    } catch {
      ue.error("Failed to remove column");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground tracking-tight", children: "Settings" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Configure dropdowns and custom columns" })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full rounded-xl" }, i)) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        TagEditor,
        {
          label: "Status Values",
          values: (settings == null ? void 0 : settings.statusValues) ?? [],
          onSave: (vals) => handleSaveDropdown(DropdownKey.Status, vals),
          isPending: setDropdown.isPending,
          ocid: "status"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        TagEditor,
        {
          label: "Priority Values",
          values: (settings == null ? void 0 : settings.priorityValues) ?? [],
          onSave: (vals) => handleSaveDropdown(DropdownKey.Priority, vals),
          isPending: setDropdown.isPending,
          ocid: "priority"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        TagEditor,
        {
          label: "Severity Values",
          values: (settings == null ? void 0 : settings.severityValues) ?? [],
          onSave: (vals) => handleSaveDropdown(DropdownKey.Severity, vals),
          isPending: setDropdown.isPending,
          ocid: "severity"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-5 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "font-display text-sm font-bold text-foreground uppercase tracking-wider", children: "Custom Bug Columns" }),
      colLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: columns.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "No custom columns yet" }) : columns.map((col) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "span",
        {
          "data-ocid": "custom-column-tag",
          className: "flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-3 py-1 text-xs font-mono text-foreground",
          children: [
            col.name,
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground/60", children: [
              "(",
              col.dataType,
              ")"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(NinjaTooltip, { content: "Remove column", side: "top", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => handleRemoveColumn(col.name),
                className: "text-muted-foreground hover:text-destructive transition-colors ml-0.5",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3 w-3" })
              }
            ) })
          ]
        },
        col.name
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleAddColumn, className: "flex gap-2 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            "data-ocid": "new-column-name-input",
            placeholder: "Column name",
            value: newColName,
            onChange: (e) => setNewColName(e.target.value),
            className: "bg-input border-border focus:ring-accent text-sm w-44"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            "data-ocid": "new-column-type-select",
            value: newColType,
            onChange: (e) => setNewColType(e.target.value),
            className: "bg-input border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:ring-2 focus:ring-accent focus:outline-none",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "text", children: "text" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "number", children: "number" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "date", children: "date" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "boolean", children: "boolean" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "submit",
            "data-ocid": "add-column-btn",
            disabled: addColumn.isPending,
            className: "bg-accent text-accent-foreground hover:bg-accent/90 hover:scale-105 transition-transform gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
              "Add Column"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-4 border-t border-border/30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground text-center", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      ". Built with love using",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "text-accent hover:underline",
          children: "caffeine.ai"
        }
      )
    ] }) })
  ] });
}
export {
  Settings as default
};
