import Link from "next/link";
import { requireRoles } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { statusClass, statusLabel } from "@/lib/status";
import { BulkPublishButton } from "@/components/bulk-publish-button";

export default async function AdminDashboardPage() {
  const user = await requireRoles(["ADMIN", "EDITOR", "REVIEWER"]);

  const [modules, pendingReview, pendingCount, users] = await Promise.all([
    prisma.module.findMany({
      select: {
        id: true,
        title: true,
        order: true,
        archivedAt: true,
        publishedVersionId: true,
        currentVersion: { select: { status: true } },
      },
      orderBy: { order: "asc" },
    }),
    prisma.moduleVersion.findMany({
      where: { status: "IN_REVIEW" },
      include: { module: { select: { id: true, title: true } }, author: { select: { displayName: true } } },
      orderBy: { submittedAt: "asc" },
      take: 20,
    }),
    prisma.moduleVersion.count({ where: { status: "IN_REVIEW" } }),
    prisma.user.count(),
  ]);

  const published = modules.filter((module) => module.publishedVersionId && !module.archivedAt).length;
  const archived = modules.filter((module) => module.archivedAt).length;
  const drafts = modules.filter((module) => module.currentVersion?.status === "DRAFT").length;

  return (
    <div>
      <div className="grid grid-3">
        <div className="card">
          <p className="small muted" style={{ margin: 0 }}>Módulos totales</p>
          <p style={{ fontSize: "2rem", fontWeight: 700, margin: "0.25rem 0 0" }}>{modules.length}</p>
        </div>
        <div className="card">
          <p className="small muted" style={{ margin: 0 }}>Publicados</p>
          <p style={{ fontSize: "2rem", fontWeight: 700, margin: "0.25rem 0 0" }}>{published}</p>
        </div>
        <div className="card">
          <p className="small muted" style={{ margin: 0 }}>En borrador</p>
          <p style={{ fontSize: "2rem", fontWeight: 700, margin: "0.25rem 0 0" }}>{drafts}</p>
        </div>
        <div className="card">
          <p className="small muted" style={{ margin: 0 }}>En revisión</p>
          <p style={{ fontSize: "2rem", fontWeight: 700, margin: "0.25rem 0 0" }}>{pendingCount}</p>
        </div>
        <div className="card">
          <p className="small muted" style={{ margin: 0 }}>Archivados</p>
          <p style={{ fontSize: "2rem", fontWeight: 700, margin: "0.25rem 0 0" }}>{archived}</p>
        </div>
        <div className="card">
          <p className="small muted" style={{ margin: 0 }}>Usuarios</p>
          <p style={{ fontSize: "2rem", fontWeight: 700, margin: "0.25rem 0 0" }}>{users}</p>
        </div>
      </div>

      <div className="grid grid-2" style={{ marginTop: "1rem" }}>
        <section className="card">
          <h2 style={{ fontSize: "1.1rem" }}>Pendientes de revisión</h2>
          {pendingReview.length === 0 ? (
            <p className="muted small">No hay versiones en espera de revisión.</p>
          ) : (
            <div className="table-wrap">
              <table className="data">
                <thead>
                  <tr>
                    <th>Módulo</th>
                    <th>Versión</th>
                    <th>Autor</th>
                    <th>Estado</th>
                    <th>Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingReview.map((version) => (
                    <tr key={version.id}>
                      <td>{version.module.title}</td>
                      <td>v{version.versionNumber}</td>
                      <td>{version.author.displayName}</td>
                      <td>
                        <span className={`badge ${statusClass(version.status)}`}>{statusLabel(version.status)}</span>
                      </td>
                      <td>
                        <Link className="btn btn-sm btn-secondary" href="/admin/review">Revisar</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="card">
          <h2 style={{ fontSize: "1.1rem" }}>Gestión rápida</h2>
          <div className="row">
            <Link className="btn btn-secondary" href="/admin/modules">Módulos</Link>
            <Link className="btn btn-secondary" href="/admin/review">Revisión</Link>
            <Link className="btn btn-secondary" href="/modules">Ver catálogo</Link>
          </div>
          <p className="small muted" style={{ marginBottom: 0 }}>
            Recuerda: un contenido nunca se publica sin revisión y aprobación. El autor no puede aprobar su propio trabajo.
          </p>
        </section>
      </div>

      {user.roles.includes("ADMIN") && (
        <section className="card" style={{ marginTop: "1rem" }}>
          <div className="row-between" style={{ alignItems: "center" }}>
            <div>
              <h2 style={{ fontSize: "1.1rem", margin: 0 }}>Publicación masiva</h2>
              <p className="small muted" style={{ margin: "0.25rem 0 0" }}>
                Publica todos los módulos procesables en una operación; cada envío, aprobación y publicación
                queda auditado.
              </p>
            </div>
            <BulkPublishButton />
          </div>
        </section>
      )}
    </div>
  );
}