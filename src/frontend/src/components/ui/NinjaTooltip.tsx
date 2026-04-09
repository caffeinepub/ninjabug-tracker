import { cn } from "@/lib/utils";
import type React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

interface NinjaTooltipProps {
  content: React.ReactNode;
  children: React.ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  className?: string;
}

interface TooltipPos {
  top: number;
  left: number;
  transformOrigin: string;
  translateX: string;
  translateY: string;
}

export function NinjaTooltip({
  content,
  children,
  side = "top",
  className,
}: NinjaTooltipProps) {
  const [visible, setVisible] = useState(false);
  const [pos, setPos] = useState<TooltipPos | null>(null);
  const triggerRef = useRef<HTMLSpanElement>(null);
  const GAP = 8;

  const computePos = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();

    switch (side) {
      case "top":
        setPos({
          top: rect.top - GAP,
          left: rect.left + rect.width / 2,
          transformOrigin: "bottom center",
          translateX: "-50%",
          translateY: "-100%",
        });
        break;
      case "bottom":
        setPos({
          top: rect.bottom + GAP,
          left: rect.left + rect.width / 2,
          transformOrigin: "top center",
          translateX: "-50%",
          translateY: "0%",
        });
        break;
      case "left":
        setPos({
          top: rect.top + rect.height / 2,
          left: rect.left - GAP,
          transformOrigin: "right center",
          translateX: "-100%",
          translateY: "-50%",
        });
        break;
      case "right":
        setPos({
          top: rect.top + rect.height / 2,
          left: rect.right + GAP,
          transformOrigin: "left center",
          translateX: "0%",
          translateY: "-50%",
        });
        break;
    }
  }, [side]);

  const handleMouseEnter = () => {
    computePos();
    setVisible(true);
  };

  const handleMouseLeave = () => {
    setVisible(false);
  };

  // Close on scroll/resize
  useEffect(() => {
    if (!visible) return;
    const hide = () => setVisible(false);
    window.addEventListener("scroll", hide, true);
    window.addEventListener("resize", hide);
    return () => {
      window.removeEventListener("scroll", hide, true);
      window.removeEventListener("resize", hide);
    };
  }, [visible]);

  return (
    <span
      ref={triggerRef}
      className="relative inline-flex items-center"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
      {visible &&
        pos &&
        createPortal(
          <span
            role="tooltip"
            style={{
              position: "fixed",
              top: pos.top,
              left: pos.left,
              transform: `translate(${pos.translateX}, ${pos.translateY})`,
              transformOrigin: pos.transformOrigin,
              zIndex: 9999,
            }}
            className={cn(
              "min-w-max px-3 py-1.5 rounded",
              "bg-[oklch(0.08_0.05_160)] border border-accent/60",
              "text-accent text-xs font-mono font-medium tracking-wider",
              "shadow-[0_0_12px_oklch(0.75_0.24_96/0.4)]",
              "animate-ninja-pop pointer-events-none whitespace-nowrap",
              "before:content-['◆'] before:mr-1.5 before:text-accent/70",
              className,
            )}
          >
            {content}
          </span>,
          document.body,
        )}
    </span>
  );
}
