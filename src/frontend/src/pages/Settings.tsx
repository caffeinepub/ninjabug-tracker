import { DropdownKey } from "@/backend";
import { NinjaTooltip } from "@/components/ui/NinjaTooltip";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAddCustomColumn,
  useCustomColumns,
  useRemoveCustomColumn,
  useSetDropdownValues,
  useSettings,
} from "@/hooks/useBackend";
import { cn } from "@/lib/utils";
import { Plus, Save, X } from "lucide-react";
import type React from "react";
import { useState } from "react";
import { toast } from "sonner";

function TagEditor({
  label,
  values,
  onSave,
  isPending,
  ocid,
}: {
  label: string;
  values: string[];
  onSave: (vals: string[]) => void;
  isPending: boolean;
  ocid: string;
}) {
  const [localVals, setLocalVals] = useState<string[]>(values);
  const [newVal, setNewVal] = useState("");

  const add = () => {
    const v = newVal.trim();
    if (v && !localVals.includes(v)) {
      setLocalVals((prev) => [...prev, v]);
      setNewVal("");
    }
  };

  const remove = (v: string) =>
    setLocalVals((prev) => prev.filter((x) => x !== v));

  return (
    <div className="rounded-xl border border-border bg-card p-5 space-y-3">
      <Label className="font-display text-sm font-bold text-foreground uppercase tracking-wider">
        {label}
      </Label>

      {/* Current tags */}
      <div className="flex flex-wrap gap-2 min-h-[32px]">
        {localVals.map((v) => (
          <span
            key={v}
            className="flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-3 py-1 text-xs font-mono text-foreground"
          >
            {v}
            <button
              type="button"
              onClick={() => remove(v)}
              className="text-muted-foreground hover:text-destructive transition-colors"
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
      </div>

      {/* Add new */}
      <div className="flex gap-2">
        <Input
          data-ocid={`${ocid}-input`}
          placeholder={`Add ${label.toLowerCase()} value…`}
          value={newVal}
          onChange={(e) => setNewVal(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add();
            }
          }}
          className="bg-input border-border focus:ring-accent text-sm"
        />
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={add}
          className="hover:border-accent hover:text-accent hover:scale-110 transition-all"
        >
          <Plus className="h-4 w-4" />
        </Button>
        <Button
          data-ocid={`${ocid}-save-btn`}
          type="button"
          onClick={() => onSave(localVals)}
          disabled={isPending}
          className="bg-accent text-accent-foreground hover:bg-accent/90 hover:scale-105 transition-transform gap-2"
        >
          <Save className="h-4 w-4" />
          Save
        </Button>
      </div>
    </div>
  );
}

export default function Settings() {
  const { data: settings, isLoading } = useSettings();
  const { data: columns = [], isLoading: colLoading } = useCustomColumns();
  const setDropdown = useSetDropdownValues();
  const addColumn = useAddCustomColumn();
  const removeColumn = useRemoveCustomColumn();

  const [newColName, setNewColName] = useState("");
  const [newColType, setNewColType] = useState("text");

  const handleSaveDropdown = async (key: DropdownKey, values: string[]) => {
    try {
      await setDropdown.mutateAsync({ key, values });
      toast.success(`${key} values updated`);
    } catch {
      toast.error("Update failed");
    }
  };

  const handleAddColumn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newColName.trim()) return;
    try {
      await addColumn.mutateAsync({
        name: newColName.trim(),
        dataType: newColType,
      });
      toast.success("Column added");
      setNewColName("");
      setNewColType("text");
    } catch {
      toast.error("Failed to add column");
    }
  };

  const handleRemoveColumn = async (name: string) => {
    try {
      await removeColumn.mutateAsync(name);
      toast.success("Column removed");
    } catch {
      toast.error("Failed to remove column");
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground tracking-tight">
          Settings
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Configure dropdowns and custom columns
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-32 w-full rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          <TagEditor
            label="Status Values"
            values={settings?.statusValues ?? []}
            onSave={(vals) => handleSaveDropdown(DropdownKey.Status, vals)}
            isPending={setDropdown.isPending}
            ocid="status"
          />
          <TagEditor
            label="Priority Values"
            values={settings?.priorityValues ?? []}
            onSave={(vals) => handleSaveDropdown(DropdownKey.Priority, vals)}
            isPending={setDropdown.isPending}
            ocid="priority"
          />
          <TagEditor
            label="Severity Values"
            values={settings?.severityValues ?? []}
            onSave={(vals) => handleSaveDropdown(DropdownKey.Severity, vals)}
            isPending={setDropdown.isPending}
            ocid="severity"
          />
        </div>
      )}

      {/* Custom Columns */}
      <div className="rounded-xl border border-border bg-card p-5 space-y-4">
        <Label className="font-display text-sm font-bold text-foreground uppercase tracking-wider">
          Custom Bug Columns
        </Label>

        {/* Existing columns */}
        {colLoading ? (
          <Skeleton className="h-16 w-full" />
        ) : (
          <div className="flex flex-wrap gap-2">
            {columns.length === 0 ? (
              <p className="text-xs text-muted-foreground">
                No custom columns yet
              </p>
            ) : (
              columns.map((col) => (
                <span
                  key={col.name}
                  data-ocid="custom-column-tag"
                  className="flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-3 py-1 text-xs font-mono text-foreground"
                >
                  {col.name}
                  <span className="text-muted-foreground/60">
                    ({col.dataType})
                  </span>
                  <NinjaTooltip content="Remove column" side="top">
                    <button
                      type="button"
                      onClick={() => handleRemoveColumn(col.name)}
                      className="text-muted-foreground hover:text-destructive transition-colors ml-0.5"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </NinjaTooltip>
                </span>
              ))
            )}
          </div>
        )}

        {/* Add new column */}
        <form onSubmit={handleAddColumn} className="flex gap-2 flex-wrap">
          <Input
            data-ocid="new-column-name-input"
            placeholder="Column name"
            value={newColName}
            onChange={(e) => setNewColName(e.target.value)}
            className="bg-input border-border focus:ring-accent text-sm w-44"
          />
          <select
            data-ocid="new-column-type-select"
            value={newColType}
            onChange={(e) => setNewColType(e.target.value)}
            className="bg-input border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:ring-2 focus:ring-accent focus:outline-none"
          >
            <option value="text">text</option>
            <option value="number">number</option>
            <option value="date">date</option>
            <option value="boolean">boolean</option>
          </select>
          <Button
            type="submit"
            data-ocid="add-column-btn"
            disabled={addColumn.isPending}
            className="bg-accent text-accent-foreground hover:bg-accent/90 hover:scale-105 transition-transform gap-2"
          >
            <Plus className="h-4 w-4" />
            Add Column
          </Button>
        </form>
      </div>

      {/* Branding footer */}
      <div className="pt-4 border-t border-border/30">
        <p className="text-xs text-muted-foreground text-center">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </div>
  );
}
