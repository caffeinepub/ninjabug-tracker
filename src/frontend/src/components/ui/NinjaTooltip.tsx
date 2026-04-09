import { cn } from "@/lib/utils";
import type React from "react";
import { useState } from "react";

interface NinjaTooltipProps {
  content: React.ReactNode;
  children: React.ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  className?: string;
}

export function NinjaTooltip({
  content,
  children,
  side = "top",
  className,
}: NinjaTooltipProps) {
  const [visible, setVisible] = useState(false);

  const posClasses = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2",
  };

  return (
    <span
      className="relative inline-flex items-center"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      {visible && (
        <span
          role="tooltip"
          className={cn(
            "absolute z-50 min-w-max px-3 py-1.5 rounded",
            "bg-[oklch(0.08_0.05_160)] border border-accent/60",
            "text-accent text-xs font-mono font-bold tracking-wider",
            "shadow-[0_0_12px_oklch(0.75_0.24_96/0.4)]",
            "animate-ninja-pop pointer-events-none whitespace-nowrap",
            "before:content-['◆'] before:mr-1.5 before:text-accent/70",
            posClasses[side],
            className,
          )}
        >
          {content}
        </span>
      )}
    </span>
  );
}
