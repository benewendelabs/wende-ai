// Wende.ai — Layout Admin (protégé par rôle, avec TopNav)
import { TopNav } from "@/components/layout/top-nav";

export default function AdminLayout({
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
