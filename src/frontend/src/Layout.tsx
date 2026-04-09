import { NinjaTooltip } from "@/components/ui/NinjaTooltip";
import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Activity,
  Bug,
  FolderOpen,
  LayoutDashboard,
  Settings,
} from "lucide-react";
import type React from "react";

const NAV_ITEMS = [
  {
    path: "/dashboard",
    label: "Dashboard",
    Icon: LayoutDashboard,
    ocid: "nav-dashboard",
  },
  {
    path: "/projects",
    label: "Projects",
    Icon: FolderOpen,
    ocid: "nav-projects",
  },
  { path: "/bugs", label: "Bugs", Icon: Bug, ocid: "nav-bugs" },
  {
    path: "/activity",
    label: "Activity",
    Icon: Activity,
    ocid: "nav-activity",
  },
  {
    path: "/settings",
    label: "Settings",
    Icon: Settings,
    ocid: "nav-settings",
  },
];

/* ─── Animated background dots ─────────────────────────── */
const DOTS = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  top: `${Math.floor((i * 37 + 11) % 100)}%`,
  left: `${Math.floor((i * 53 + 7) % 100)}%`,
  size: 4 + (i % 5) * 3,
  delay: `${(i * 0.7) % 6}s`,
  duration: `${3 + (i % 4)}s`,
}));

function AnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden"
      style={{ zIndex: 0 }}
    >
      {DOTS.map((d) => (
        <span
          key={d.id}
          className="absolute rounded-full bg-accent dot-splash"
          style={{
            top: d.top,
            left: d.left,
            width: d.size,
            height: d.size,
            animationDelay: d.delay,
            animationDuration: d.duration,
            opacity: 0.18,
          }}
        />
      ))}
    </div>
  );
}

/* ─── Sidebar ──────────────────────────────────────────── */
function Sidebar() {
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  return (
    <aside
      data-ocid="sidebar"
      className="relative z-20 flex h-screen w-16 flex-col items-center border-r border-border bg-sidebar py-4 gap-1 shadow-[2px_0_24px_oklch(0_0_0/0.6)]"
    >
      {/* Logo mark */}
      <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/15 border border-accent/40">
        <span className="text-accent font-display font-black text-lg leading-none select-none">
          ⚔
        </span>
      </div>

      {NAV_ITEMS.map(({ path, label, Icon, ocid }) => {
        const active = currentPath.startsWith(path);
        return (
          <NinjaTooltip key={path} content={label} side="right">
            <Link
              to={path}
              data-ocid={ocid}
              className={cn(
                "group flex h-11 w-11 items-center justify-center rounded-lg",
                "transition-all duration-200 hover:scale-110 hover:bg-accent/20",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                active
                  ? "bg-accent/20 text-accent shadow-[0_0_10px_oklch(0.75_0.24_96/0.3)]"
                  : "text-foreground/50 hover:text-accent",
              )}
            >
              <Icon
                className={cn(
                  "h-5 w-5 transition-all duration-200",
                  active && "drop-shadow-[0_0_4px_oklch(0.75_0.24_96/0.8)]",
                )}
                strokeWidth={active ? 2.5 : 1.8}
              />
            </Link>
          </NinjaTooltip>
        );
      })}

      {/* Shuriken accent at bottom */}
      <div className="mt-auto opacity-30">
        <svg
          aria-label="Shuriken decoration"
          role="img"
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          className="text-accent"
        >
          <title>Shuriken decoration</title>
          <path
            d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </aside>
  );
}

/* ─── Layout ────────────────────────────────────────────── */
interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="relative flex h-screen overflow-hidden bg-background">
      <AnimatedBackground />
      <Sidebar />
      <main className="relative z-10 flex-1 overflow-y-auto">{children}</main>
    </div>
  );
}
