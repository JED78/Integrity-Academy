import Link from "next/link";
import { notFound } from "next/navigation";
import { requireRoles } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  archiveModuleAction,
  assignModuleAction,
  saveModuleDraftAction,
  submitModuleReviewAction,
  unassignModuleAction,
} from "@/lib/actions/admin";
import { renderMarkdown } from "@/lib/markdown";
import { statusClass, statusLabel } from "@/lib/status";

export default async function AdminModuleEditorPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string; assigned?: string; unassigned?: string }>;
}) {
  const user = await requireRoles(["ADMIN", "EDITOR"]);
  const { id } = await params;
  const { saved, error, assigned, unassigned } = await searchParams;

  const module = await prisma.module.findUnique({
    where: { id },
    include: {
      currentVersion: true,
      publishedVersion: true,
      versions: { orderBy: { versionNumber: "desc" }, include: { author: { select: { displayName: true } } } },
      assignments: {
        orderBy: { assignedAt: "asc" },
        include: { user: { select: { id: true, displayName: true, email: true } } },
      },
    },
  });

  if (!module) notFound();

  const users = await prisma.user.findMany({
    where: { status: "ACTIVE" },
    select: { id: true, displayName: true, email: true },
    orderBy: { displayName: "asc" },
  });

  const current = module.currentVersion;
  const isDraft = current?.status === "DRAFT";

  const message =
    saved === "1"
      ? { text: "Borrador guardado. Recuerda enviar la versión a revisión.", type: "success" }
      : error === "notReady"
        ? { text: "No se puede enviar a revisión: el contenido está vacío o la versión no es un borrador.", type: "error" }
        : error === "title"
          ? { text: "El título es obligatorio.", type: "error" }
          : error === "inactive"
            ? { text: "El usuario seleccionado no está activo.", type: "error" }
            : error === "assigned"
              ? { text: "El usuario ya tiene este módulo asignado.", type: "error" }
              : error === "notAssigned"
                ? { text: "La asignación no existe.", type: "error" }
                : error === "invalid"
                  ? { text: "Selecciona un usuario válido.", type: "error" }
                  : null;

  const assignmentMessage =
    assigned === "1"
      ? { text: "Módulo asignado al usuario.", type: "success" }
      : unassigned === "1"
        ? { text: "Asignación eliminada.", type: "success" }
        : "";

  const assignedUserIds = new Set(module.assignments.map((assignment) => assignment.user.id));
  const availableUsers = users.filter((candidate) => !assignedUserIds.has(candidate.id));

  const formatDate = (date: Date | null) =>
    date ? new Intl.DateTimeFormat("es-ES", { dateStyle: "short", timeStyle: "short" }).format(date) : "—";

  return (
    <div>
      <div className="row-between">
        <div>
          <p className="small muted" style={{ margin: 0 }}>{module.id} · orden {module.order}</p>
          <h2 style={{ margin: "0.2rem 0 0" }}>{module.title}</h2>
        </div>
        <Link className="btn btn-secondary btn-sm" href="/admin/modules">Volver a módulos</Link>
      </div>

      <div className="row" style={{ margin: "0.75rem 0 1rem" }}>
        <span className={`badge ${statusClass(current?.status ?? "DRAFT")}`}>
          Estado actual: {statusLabel(current?.status ?? "DRAFT")}
        </span>
        <span className="badge">
          Publicada: {module.publishedVersion ? `v${module.publishedVersion.versionNumber}` : "no publicada"}
        </span>
        {current && module.publishedVersion && current.id !== module.publishedVersionId && (
          <span className="badge changes">Hay cambios pendientes de revisión</span>
        )}
      </div>

      {message && (
        <div className={message.type === "success" ? "success" : "error"} role="status" style={{ marginBottom: "1rem" }}>
          {message.text}
        </div>
      )}

      {!isDraft && (
        <div className="note" role="alert" style={{ marginBottom: "1rem" }}>
          La versión actual no es un borrador. Al guardar se creará una nueva versión en borrador; la versión publicada,
          si existe, seguirá disponible hasta que la nueva se apruebe y se publique.
        </div>
      )}

      <form action={saveModuleDraftAction} className="card stack">
        <input type="hidden" name="moduleId" value={module.id} />
        <div className="form-grid">
          <div className="field">
            <label htmlFor="title">Título</label>
            <input id="title" name="title" defaultValue={module.title} required maxLength={160} />
          </div>
          <div className="field">
            <label htmlFor="order">Orden</label>
            <input id="order" name="order" type="number" defaultValue={module.order} />
          </div>
          <div className="field full">
            <label htmlFor="summary">Resumen</label>
            <input id="summary" name="summary" defaultValue={module.summary ?? ""} maxLength={400} />
          </div>
        </div>

        <div className="field">
          <label htmlFor="contentMarkdown">Contenido Markdown</label>
          <p className="hint" style={{ margin: 0 }}>Markdown seguro: no se ejecuta JavaScript ni HTML activo.</p>
          <textarea
            id="contentMarkdown"
            name="contentMarkdown"
            rows={24}
            defaultValue={current?.contentMarkdown ?? ""}
          />
        </div>

        <div className="field full">
          <label htmlFor="changeNotes">Notas de cambio</label>
          <input id="changeNotes" name="changeNotes" defaultValue={current?.changeNotes ?? ""} maxLength={500} />
        </div>

        <div className="field full">
          <button type="submit" className="btn btn-primary">Guardar borrador</button>
        </div>
      </form>

      {isDraft && (
        <form action={submitModuleReviewAction} className="card" style={{ marginTop: "1rem" }}>
          <input type="hidden" name="moduleId" value={module.id} />
          <div className="row-between" style={{ alignItems: "center" }}>
            <p className="small muted" style={{ margin: 0 }}>
              Al enviar a revisión, la versión queda bloqueada para el autor hasta que el revisor decida.
            </p>
            <button type="submit" className="btn btn-primary">Enviar a revisión</button>
          </div>
        </form>
      )}

      <div className="grid grid-2" style={{ marginTop: "1rem", alignItems: "start" }}>
        <section className="card">
          <h2 style={{ fontSize: "1.1rem" }}>Historial de versiones</h2>
          <div className="table-wrap">
            <table className="data">
              <thead>
                <tr>
                  <th>Versión</th>
                  <th>Estado</th>
                  <th>Autor</th>
                  <th>Creada</th>
                  <th>Publicada</th>
                  <th>Notas</th>
                </tr>
              </thead>
              <tbody>
                {module.versions.map((version) => (
                  <tr key={version.id}>
                    <td>v{version.versionNumber}</td>
                    <td>
                      <span className={`badge ${statusClass(version.status)}`}>{statusLabel(version.status)}</span>
                    </td>
                    <td>{version.author.displayName}</td>
                    <td>{formatDate(version.createdAt)}</td>
                    <td>{formatDate(version.publishedAt)}</td>
                    <td className="small">{version.changeNotes ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="card">
          <h2 style={{ fontSize: "1.1rem" }}>Vista previa del contenido actual</h2>
          {current ? (
            <details>
              <summary className="small">Mostrar u ocultar vista previa</summary>
              <div
                className="markdown"
                style={{ marginTop: "0.75rem", padding: "1rem" }}
                dangerouslySetInnerHTML={{ __html: renderMarkdown(current.contentMarkdown) }}
              />
            </details>
          ) : (
            <p className="muted small">Sin versión.</p>
          )}
        </section>
      </div>

      {user.roles.includes("ADMIN") && (
        <section className="card" style={{ marginTop: "1rem" }}>
          <h2 style={{ fontSize: "1.1rem" }}>Asignaciones</h2>
          <p className="small muted">
            Un alumno solo ve los módulos publicados que le hayas asignado. Si no hay ninguna asignación,
            ve el catálogo completo.
          </p>

          {assignmentMessage && (
            <div className={assignmentMessage.type === "success" ? "success" : "error"} role="status" style={{ margin: "0.5rem 0" }}>
              {assignmentMessage.text}
            </div>
          )}

          <form action={assignModuleAction} className="row" style={{ margin: "0.75rem 0" }}>
            <input type="hidden" name="moduleId" value={module.id} />
            <div className="field" style={{ margin: 0, flex: "1 1 18rem" }}>
              <label htmlFor="assign-user">Usuario a asignar</label>
              <select id="assign-user" name="userId" required disabled={availableUsers.length === 0}>
                <option value="">Selecciona un usuario</option>
                {availableUsers.map((candidate) => (
                  <option key={candidate.id} value={candidate.id}>
                    {candidate.displayName} · {candidate.email}
                  </option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn btn-primary" disabled={availableUsers.length === 0}>
              Asignar
            </button>
          </form>

          {module.assignments.length === 0 ? (
            <p className="muted small" style={{ margin: 0 }}>Este módulo no tiene asignaciones.</p>
          ) : (
            <div className="table-wrap">
              <table className="data">
                <thead>
                  <tr>
                    <th>Usuario</th>
                    <th>Correo</th>
                    <th>Asignada</th>
                    <th>Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {module.assignments.map((assignment) => (
                    <tr key={assignment.id}>
                      <td>{assignment.user.displayName}</td>
                      <td>{assignment.user.email}</td>
                      <td>{formatDate(assignment.assignedAt)}</td>
                      <td>
                        <form action={unassignModuleAction}>
                          <input type="hidden" name="moduleId" value={module.id} />
                          <input type="hidden" name="userId" value={assignment.user.id} />
                          <button type="submit" className="btn btn-sm btn-secondary">Quitar</button>
                        </form>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {user.roles.includes("ADMIN") && (
        <form action={archiveModuleAction} className="card" style={{ marginTop: "1rem" }}>
          <input type="hidden" name="moduleId" value={module.id} />
          <div className="row-between" style={{ alignItems: "center" }}>
            <p className="small muted" style={{ margin: 0 }}>
              Archivar el módulo lo retira del catálogo público, conservando versiones e historial.
            </p>
            <button type="submit" className="btn btn-danger">Archivar módulo</button>
          </div>
        </form>
      )}
    </div>
  );
}