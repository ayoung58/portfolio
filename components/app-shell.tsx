"use client";

import { useState } from "react";
import { sidebarConfig } from "@/data/layout";
import { Sidebar } from "@/components/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";

/** Sidebar state + fixed theme toggle (top-right). Content shifts when the sidebar is open (lg+). */
export function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(sidebarConfig.startOpen);
  const width = open ? "var(--sidebar-w-expanded)" : "var(--sidebar-w-collapsed)";

  return (
    <div style={{ "--sidebar-w": width } as React.CSSProperties}>
      <Sidebar open={open} setOpen={setOpen} />
      <div className="fixed right-3 top-3 z-50 lg:right-5 lg:top-4">
        <ThemeToggle />
      </div>
      <div className="transition-[padding] duration-300 lg:pl-[var(--sidebar-w)]">{children}</div>
    </div>
  );
}