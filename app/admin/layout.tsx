import { requireRoles } from "@/lib/auth";
import { AdminNav } from "@/components/admin-nav";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireRoles(["ADMIN", "EDITOR", "REVIEWER"]);

  return (
    <div>
      <h1 style={{ fontSize: "1.6rem" }}>Panel de administración</h1>
      <p className="muted small">Área interna de contenidos, revisión y usuarios.</p>
      <AdminNav />
      {children}
    </div>
  );
}