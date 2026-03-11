// Wende.ai — Layout Dashboard (protégé, avec TopNav)
// Toutes les pages outils héritent de ce layout
import { TopNav } from "@/components/layout/top-nav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <TopNav />
      <div className="flex flex-1 pt-14">{children}</div>
    </div>
  );
}
