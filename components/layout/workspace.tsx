// Wende.ai — Workspace central (résultat, preview, galerie personnelle)
// Zone flex-1 selon le cahier des charges
import { cn } from "@/lib/utils";

interface WorkspaceProps {
  children: React.ReactNode;
  className?: string;
}

export function Workspace({ children, className }: WorkspaceProps) {
  return (
    <main
      className={cn(
        "flex-1 h-full overflow-y-auto p-6",
        className
      )}
    >
      {children}
    </main>
  );
}
