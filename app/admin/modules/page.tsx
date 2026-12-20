import Link from "next/link";
import { requireRoles } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createModuleAction } from "@/lib/actions/admin";
import { statusClass, statusLabel } from "@/lib/status";

export default async function AdminModulesPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; archived?: string }>;
}) {
  await requireRoles(["ADMIN", "EDITOR"]);
  const { error, archived } = await searchParams;

  const modules = await prisma.module.findMany({
    orderBy: { order: "asc" },
    include: {
      currentVersion: { select: { status: true, versionNumber: true } },
      publishedVersion: { select: { versionNumber: true } },
    },
  });

  return (
    <div>
      <div className="grid grid-2" style={{ alignItems: "start" }}>
        <section className="card">
          <h2 style={{ fontSize: "1.1rem" }}>Nuevo módulo</h2>
          <p className="small muted">Crea un borrador y completá su contenido en el editor.</p>
          <form action={createModuleAction} className="form-grid">
            <div className="field full">
              <label htmlFor="new-title">Título provisional</label>
              <input id="new-title" name="title" required maxLength={160} />
            </div>
            <div className="field full">
              <button type="submit" className="btn btn-primary">Crear borrador</button>
            </div>
          </form>
        </section>

        <section className="card">
          <h2 style={{ fontSize: "1.1rem" }}>Flujo editorial</h2>
          <ol className="small">
            <li>Crear o editar un módulo y guardar borrador.</li>
            <li>Enviar a revisión.</li>
            <li>Un revisor distinto del autor aprueba, rechaza o solicita cambios.</li>
            <li>Un administrador publica la versión aprobada.</li>
          </ol>
          <p className="hint" style={{ marginBottom: 0 }}>
            Modificar un contenido publicado genera una nueva versión y vuelve a pasar por revisión.
          </p>
        </section>
      </div>

      {error === "title" && <div className="error" role="alert" style={{ marginTop: "1rem" }}>El título es obligatorio.</div>}
      {archived && <div className="success" role="status" style={{ marginTop: "1rem" }}>Módulo archivado.</div>}

      <section className="card" style={{ marginTop: "1rem" }}>
        <div className="row-between">
          <h2 style={{ fontSize: "1.1rem", margin: 0 }}>Todos los módulos</h2>
          <span className="small muted">{modules.length} módulos</span>
        </div>

        {modules.length === 0 ? (
          <p className="muted">No hay módulos.</p>
        ) : (
          <div className="table-wrap" style={{ marginTop: "0.75rem" }}>
            <table className="data">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Módulo</th>
                  <th>Orden</th>
                  <th>Versión actual</th>
                  <th>Estado</th>
                  <th>Publicada</th>
                  <th>Pendiente</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {modules.map((module) => {
                  const currentStatus = module.currentVersion?.status ?? "DRAFT";
                  const hasPublished = Boolean(module.publishedVersionId);
                  const pending = hasPublished && currentStatus !== "PUBLISHED";

                  return (
                    <tr key={module.id}>
                      <td>{module.id}</td>
                      <td>{module.title}</td>
                      <td>{module.order}</td>
                      <td>v{module.currentVersion?.versionNumber ?? "-"}</td>
                      <td>
                        <span className={`badge ${statusClass(currentStatus)}`}>{statusLabel(currentStatus)}</span>
                      </td>
                      <td>{module.publishedVersion ? `v${module.publishedVersion.versionNumber}` : "No publicada"}</td>
                      <td>{pending ? "Sí" : "No"}</td>
                      <td>
                        <Link className="btn btn-sm btn-secondary" href={`/admin/modules/${module.id}`}>
                          Editar
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}