// Wende.ai — Sidebar gauche (paramètres outil créatif)
// Largeur : 280–320px selon le cahier des charges
"use client";

import { cn } from "@/lib/utils";

interface SidebarProps {
  children: React.ReactNode;
  className?: string;
}

export function Sidebar({ children, className }: SidebarProps) {
  return (
    <aside
      className={cn(
        "w-[300px] shrink-0 h-full overflow-y-auto",
        "glass border-r border-[var(--border)]",
        "p-4",
        className
      )}
    >
      {children}
    </aside>
  );
}
