import { NinjaTooltip } from "@/components/ui/NinjaTooltip";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import type React from "react";
import { useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom";

interface FilterOption {
  label: string;
  value: string;
}

interface StarFilterPanelProps {
  open: boolean;
  onClose: () => void;
  /** All filter selects to render */
  filters: Array<{
    key: string;
    label: string;
    options: FilterOption[];
    value: string;
    onChange: (v: string) => void;
  }>;
  onReset: () => void;
  anchorRef: React.RefObject<HTMLElement | null>;
}

/**
 * Star-shaped filter panel. Uses createPortal + getBoundingClientRect
 * to render directly into document.body so it is never clipped by
 * parent overflow:hidden. Positioned below the anchor button.
 */
export function StarFilterPanel({
  open,
  onClose,
  filters,
  onReset,
  anchorRef,
}: StarFilterPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);

  /* Compute position below the anchor button when opening */
  useEffect(() => {
    if (!open || !anchorRef.current) return;
    const rect = anchorRef.current.getBoundingClientRect();
    setPos({
      top: rect.bottom + 8,
      left: rect.left + rect.width / 2,
    });
  }, [open, anchorRef]);

  /* Recompute on scroll / resize while open */
  useEffect(() => {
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

  /* Close on outside click */
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(e.target as Node) &&
        anchorRef.current &&
        !anchorRef.current.contains(e.target as Node)
      ) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open, onClose, anchorRef]);

  /* Close on Escape */
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onClose]);

  if (!open || !pos) return null;

  return ReactDOM.createPortal(
    <div
      ref={panelRef}
      data-ocid="star-filter-panel"
      aria-label="Filter panel"
      className={cn("pointer-events-auto animate-ninja-pop")}
      style={{
        position: "fixed",
        top: pos.top,
        left: pos.left,
        transform: "translateX(-50%)",
        width: 520,
        minHeight: 260,
        zIndex: 9999,
      }}
    >
      {/* Star burst decoration behind the card */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 60%, oklch(0.35 0.18 145 / 0.18) 0%, transparent 70%)",
          clipPath:
            "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
          transform: "scale(1.15)",
          top: -20,
          left: 0,
          right: 0,
          bottom: 0,
        }}
      />

      {/* Actual content card — no clip-path so selects are accessible */}
      <div
        className={cn(
          "relative rounded-2xl border bg-card",
          "border-accent/30 shadow-[0_0_40px_oklch(0.75_0.24_96/0.25),0_0_0_1px_oklch(0.75_0.24_96/0.08)]",
          "p-5",
        )}
        style={{
          background:
            "linear-gradient(135deg, oklch(0.15 0.02 145 / 0.97) 0%, oklch(0.13 0.008 260 / 0.97) 100%)",
        }}
      >
        {/* Shuriken star accent top-right */}
        <div
          aria-hidden="true"
          className="absolute -top-3 -right-3 w-6 h-6 opacity-70"
          style={{
            background: "oklch(var(--accent))",
            clipPath:
              "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
          }}
        />

        {/* Header row */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            {/* Mini shuriken icon */}
            <span
              aria-hidden="true"
              className="inline-block w-4 h-4"
              style={{
                background: "oklch(var(--accent))",
                clipPath:
                  "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
              }}
            />
            <span className="font-display text-sm font-bold text-accent tracking-widest uppercase">
              Filter Targets
            </span>
          </div>
          <div className="flex items-center gap-2">
            <NinjaTooltip content="Clear all filters" side="top">
              <button
                type="button"
                data-ocid="filter-reset-btn"
                onClick={onReset}
                className={cn(
                  "text-xs font-mono text-muted-foreground px-2 py-1 rounded",
                  "hover:text-accent hover:bg-accent/10 transition-all hover:scale-105",
                )}
              >
                Reset
              </button>
            </NinjaTooltip>
            <NinjaTooltip content="Close panel" side="top">
              <button
                type="button"
                data-ocid="filter-close-btn"
                onClick={onClose}
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded",
                  "hover:bg-accent/20 hover:text-accent transition-all hover:scale-110",
                  "text-muted-foreground",
                )}
                aria-label="Close filter panel"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </NinjaTooltip>
          </div>
        </div>

        {/* Filter selects grid */}
        <div className="grid grid-cols-2 gap-3">
          {filters.map((f) => (
            <div key={f.key} className="space-y-1">
              <label
                htmlFor={`filter-${f.key}`}
                className="text-[10px] font-mono font-bold text-accent/70 uppercase tracking-widest"
              >
                {f.label}
              </label>
              <select
                id={`filter-${f.key}`}
                data-ocid={`filter-${f.key}`}
                value={f.value}
                onChange={(e) => f.onChange(e.target.value)}
                className={cn(
                  "w-full rounded-lg border bg-muted/50 px-3 py-1.5",
                  "text-xs text-foreground font-mono",
                  "border-border/60 focus:border-accent focus:ring-0",
                  "transition-all duration-150 hover:border-accent/50",
                  "appearance-none cursor-pointer",
                )}
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='oklch(0.75 0.24 96)' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 8px center",
                  paddingRight: "28px",
                }}
              >
                <option value="">All {f.label}</option>
                {f.options.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>

        {/* Active filter indicator dots */}
        <div className="mt-3 flex items-center gap-1.5 flex-wrap">
          {filters.map((f) =>
            f.value ? (
              <span
                key={f.key}
                className="inline-flex items-center gap-1 rounded-full bg-accent/15 border border-accent/30 px-2 py-0.5 text-[10px] font-mono text-accent"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                {f.label}: {f.value}
              </span>
            ) : null,
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
