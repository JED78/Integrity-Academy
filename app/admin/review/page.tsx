import Link from "next/link";
import { requireRoles } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { reviewVersionAction, publishVersionAction } from "@/lib/actions/admin";
import { BulkPublishButton } from "@/components/bulk-publish-button";
import { renderMarkdown } from "@/lib/markdown";
import { statusClass, statusLabel } from "@/lib/status";

const MESSAGES: Record<string, string> = {
  approved: "Versión aprobada correctamente.",
  rejected: "Versión rechazada.",
  changes: "Se han solicitado cambios.",
  submitted: "Versión enviada a revisión.",
  state: "La versión no está en revisión o ya se ha procesado.",
  notes: "Para rechazar o solicitar cambios es obligatorio aportar observaciones.",
  selfApproval: "No puedes aprobar ni revisar tu propio contenido.",
};

export default async function AdminReviewPage({
  searchParams,
}: {
  searchParams: Promise<{
    approved?: string;
    rejected?: string;
    changes?: string;
    submitted?: string;
    bulk?: string;
    published?: string;
    skipped?: string;
    failed?: string;
    error?: string;
  }>;
}) {
  const user = await requireRoles(["ADMIN", "REVIEWER"]);
  const params = await searchParams;
  const message = params.error
    ? MESSAGES[params.error]
    : params.bulk
      ? `Publicación masiva: ${Number(params.published ?? 0)} publicados, ${Number(params.skipped ?? 0)} omitidos, ${Number(params.failed ?? 0)} fallos.`
      : params.approved
        ? MESSAGES.approved
        : params.rejected
          ? MESSAGES.rejected
          : params.changes
            ? MESSAGES.changes
            : params.submitted
              ? MESSAGES.submitted
              : "";

  const versions = await prisma.moduleVersion.findMany({
    where: { status: "IN_REVIEW" },
    include: {
      module: { select: { id: true, title: true } },
      author: { select: { id: true, displayName: true } },
    },
    orderBy: { submittedAt: "asc" },
  });

  const approved = await prisma.moduleVersion.findMany({
    where: { status: "APPROVED" },
    include: {
      module: { select: { id: true, title: true } },
      author: { select: { displayName: true } },
      approver: { select: { displayName: true } },
      reviewer: { select: { displayName: true } },
    },
    orderBy: { approvedAt: "asc" },
  });

  const formatDate = (date: Date | null) =>
    date ? new Intl.DateTimeFormat("es-ES", { dateStyle: "short", timeStyle: "short" }).format(date) : "—";

  return (
    <div>
      {message && (
        <div className={params.error ? "error" : "success"} role="status" style={{ marginBottom: "1rem" }}>
          {message}
        </div>
      )}

      <section className="card" style={{ marginBottom: "1rem" }}>
        <div className="row-between" style={{ alignItems: "center" }}>
          <div>
            <h2 style={{ fontSize: "1.1rem", margin: 0 }}>Publicación masiva</h2>
            <p className="small muted" style={{ margin: "0.25rem 0 0" }}>
              Envía a revisión, aprueba como administrador (salvo autores) y publica todos los módulos no
              archivados que se puedan procesar. Cada paso queda auditado.
            </p>
          </div>
          {user.roles.includes("ADMIN") ? (
            <BulkPublishButton />
          ) : (
            <span className="small muted">Requiere administrador</span>
          )}
        </div>
      </section>

      <div className="note" role="note" style={{ marginBottom: "1rem" }}>
        El autor no puede aprobar ni revisar su propio contenido. Si no hay otro revisor disponible, solicita cambios y
        requiere que una persona distinta continúe el flujo.
      </div>

      {versions.length === 0 ? (
        <section className="card empty">
          <h2 style={{ fontSize: "1.1rem" }}>No hay versiones pendientes</h2>
          <p className="muted small">Cuando un editor envíe un contenido a revisión aparecerá aquí.</p>
        </section>
      ) : (
        <div className="stack">
          {versions.map((version) => {
            const isAuthor = version.author.id === user.id;

            return (
              <article className="card" key={version.id}>
                <div className="row-between" style={{ alignItems: "flex-start" }}>
                  <div>
                    <p className="small muted" style={{ margin: 0 }}>
                      {version.module.id} · v{version.versionNumber} · enviado {formatDate(version.submittedAt)}
                    </p>
                    <h2 style={{ margin: "0.2rem 0" }}>{version.module.title}</h2>
                    <p className="small muted" style={{ margin: 0 }}>Autor: {version.author.displayName}</p>
                  </div>
                  <span className={`badge ${statusClass(version.status)}`}>{statusLabel(version.status)}</span>
                </div>

                {isAuthor && (
                  <div className="note" role="alert" style={{ marginTop: "0.75rem" }}>
                    No puedes aprobar tu propia versión. Solicita cambios o deja la versión para otro revisor.
                  </div>
                )}

                <details style={{ marginTop: "0.75rem" }}>
                  <summary className="small">Ver contenido enviado</summary>
                  <div
                    className="markdown"
                    style={{ marginTop: "0.75rem", padding: "1rem" }}
                    dangerouslySetInnerHTML={{ __html: renderMarkdown(version.contentMarkdown) }}
                  />
                </details>

                {!isAuthor && (
                  <form action={reviewVersionAction} style={{ marginTop: "0.75rem" }}>
                    <input type="hidden" name="versionId" value={version.id} />
                    <div className="field">
                      <label htmlFor={`notes-${version.id}`}>Observaciones de revisión</label>
                      <textarea
                        id={`notes-${version.id}`}
                        name="reviewNotes"
                        rows={4}
                        placeholder="Describe la decisión, los cambios requeridos o el motivo del rechazo."
                      />
                    </div>
                    <div className="form-actions" style={{ marginTop: "0.6rem" }}>
                      <button type="submit" name="decision" value="APPROVE" className="btn btn-primary">Aprobar</button>
                      <button type="submit" name="decision" value="CHANGES" className="btn btn-secondary">Solicitar cambios</button>
                      <button type="submit" name="decision" value="REJECT" className="btn btn-danger">Rechazar</button>
                    </div>
                    <p className="hint" style={{ margin: "0.5rem 0 0" }}>
                      Aprobar requiere un administrador para publicar. Rechazar y solicitar cambios exigen observaciones.
                    </p>
                  </form>
                )}
              </article>
            );
          })}
        </div>
      )}

      <p style={{ marginTop: "1rem" }}>
        <Link className="btn btn-secondary btn-sm" href="/admin">Volver al panel</Link>
      </p>

      <section className="card" style={{ marginTop: "1rem" }}>
        <div className="row-between">
          <h2 style={{ fontSize: "1.1rem", margin: 0 }}>Aprobadas, pendientes de publicar</h2>
          <span className="small muted">{approved.length}</span>
        </div>
        <p className="small muted" style={{ margin: "0.5rem 0 0" }}>
          La publicación la realiza un administrador. Se publica la versión actual del módulo.
        </p>
        {approved.length === 0 ? (
          <p className="muted small" style={{ marginBottom: 0 }}>No hay versiones aprobadas.</p>
        ) : (
          <div className="table-wrap" style={{ marginTop: "0.75rem" }}>
            <table className="data">
              <thead>
                <tr>
                  <th>Módulo</th>
                  <th>Versión</th>
                  <th>Aprobada por</th>
                  <th>Fecha</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {approved.map((version) => (
                  <tr key={version.id}>
                    <td>{version.module.title}</td>
                    <td>v{version.versionNumber}</td>
                    <td>{version.approver?.displayName ?? version.reviewer?.displayName ?? "—"}</td>
                    <td>{formatDate(version.approvedAt)}</td>
                    <td>
                      {user.roles.includes("ADMIN") ? (
                        <form action={publishVersionAction}>
                          <input type="hidden" name="versionId" value={version.id} />
                          <button type="submit" className="btn btn-sm btn-primary">Publicar</button>
                        </form>
                      ) : (
                        <span className="small muted">Requiere administrador</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}