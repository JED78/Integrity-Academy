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
import { getLocale, translate } from "@/lib/i18n";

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
  const locale = await getLocale();
  const t = (key: string) => translate(locale, key);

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
      ? { text: t("admin.editor.draftSaved"), type: "success" }
      : error === "notReady"
        ? { text: t("admin.editor.notReady"), type: "error" }
        : error === "title"
          ? { text: t("admin.modules.titleRequired"), type: "error" }
          : error === "inactive"
            ? { text: t("admin.editor.inactiveUser"), type: "error" }
            : error === "assigned"
              ? { text: t("admin.editor.alreadyAssigned"), type: "error" }
              : error === "notAssigned"
                ? { text: t("admin.editor.notAssigned"), type: "error" }
                : error === "invalid"
                  ? { text: t("admin.editor.invalidUser"), type: "error" }
                  : null;

  const assignmentMessage =
    assigned === "1"
      ? { text: t("admin.editor.moduleAssigned"), type: "success" }
      : unassigned === "1"
        ? { text: t("admin.editor.assignmentRemoved"), type: "success" }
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
        <Link className="btn btn-secondary btn-sm" href="/admin/modules">
          {t("admin.modules.backToModules")}
        </Link>
      </div>

      <div className="row" style={{ margin: "0.75rem 0 1rem" }}>
        <span className={`badge ${statusClass(current?.status ?? "DRAFT")}`}>
          {t("admin.editor.currentStatus")}: {statusLabel(current?.status ?? "DRAFT", locale)}
        </span>
        <span className="badge">
          {t("admin.editor.publishedLabel")}: {module.publishedVersion ? `v${module.publishedVersion.versionNumber}` : t("admin.editor.noPublished")}
        </span>
        {current && module.publishedVersion && current.id !== module.publishedVersionId && (
          <span className="badge changes">{t("admin.editor.pendingChanges")}</span>
        )}
      </div>

      {message && (
        <div className={message.type === "success" ? "success" : "error"} role="status" style={{ marginBottom: "1rem" }}>
          {message.text}
        </div>
      )}

      {!isDraft && (
        <div className="note" role="alert" style={{ marginBottom: "1rem" }}>
          {t("admin.editor.notDraft")}
        </div>
      )}

      <form action={saveModuleDraftAction} className="card stack">
        <input type="hidden" name="moduleId" value={module.id} />
        <div className="form-grid">
          <div className="field">
            <label htmlFor="title">{t("admin.editor.titleLabel")}</label>
            <input id="title" name="title" defaultValue={module.title} required maxLength={160} />
          </div>
          <div className="field">
            <label htmlFor="order">{t("admin.editor.orderLabel")}</label>
            <input id="order" name="order" type="number" defaultValue={module.order} />
          </div>
          <div className="field full">
            <label htmlFor="summary">{t("admin.editor.summaryLabel")}</label>
            <input id="summary" name="summary" defaultValue={module.summary ?? ""} maxLength={400} />
          </div>
        </div>

        <div className="field">
          <label htmlFor="contentMarkdown">{t("admin.editor.contentLabel")}</label>
          <p className="hint" style={{ margin: 0 }}>{t("admin.editor.contentHint")}</p>
          <textarea
            id="contentMarkdown"
            name="contentMarkdown"
            rows={24}
            defaultValue={current?.contentMarkdown ?? ""}
          />
        </div>

        <div className="field full">
          <label htmlFor="changeNotes">{t("admin.editor.changeNotesLabel")}</label>
          <input id="changeNotes" name="changeNotes" defaultValue={current?.changeNotes ?? ""} maxLength={500} />
        </div>

        <div className="field full">
          <button type="submit" className="btn btn-primary">{t("admin.editor.saveDraft")}</button>
        </div>
      </form>

      {isDraft && (
        <form action={submitModuleReviewAction} className="card" style={{ marginTop: "1rem" }}>
          <input type="hidden" name="moduleId" value={module.id} />
          <div className="row-between" style={{ alignItems: "center" }}>
            <p className="small muted" style={{ margin: 0 }}>
              {t("admin.editor.sendToReview")}
            </p>
            <button type="submit" className="btn btn-primary">{t("admin.editor.submitReview")}</button>
          </div>
        </form>
      )}

      <div className="grid grid-2" style={{ marginTop: "1rem", alignItems: "start" }}>
        <section className="card">
          <h2 style={{ fontSize: "1.1rem" }}>{t("admin.editor.versionHistory")}</h2>
          <div className="table-wrap">
            <table className="data">
              <thead>
                <tr>
                  <th>{t("admin.editor.version")}</th>
                  <th>{t("admin.editor.versionStatus")}</th>
                  <th>{t("admin.editor.versionAuthor")}</th>
                  <th>{t("admin.editor.versionCreated")}</th>
                  <th>{t("admin.editor.versionPublished")}</th>
                  <th>{t("admin.editor.versionNotes")}</th>
                </tr>
              </thead>
              <tbody>
                {module.versions.map((version) => (
                  <tr key={version.id}>
                    <td>v{version.versionNumber}</td>
                    <td>
                      <span className={`badge ${statusClass(version.status)}`}>{statusLabel(version.status, locale)}</span>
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
          <h2 style={{ fontSize: "1.1rem" }}>{t("admin.editor.contentPreview")}</h2>
          {current ? (
            <details>
              <summary className="small">{t("admin.editor.previewToggle")}</summary>
              <div
                className="markdown"
                style={{ marginTop: "0.75rem", padding: "1rem" }}
                dangerouslySetInnerHTML={{ __html: renderMarkdown(current.contentMarkdown) }}
              />
            </details>
          ) : (
            <p className="muted small">{t("admin.editor.noVersion")}</p>
          )}
        </section>
      </div>

      {user.roles.includes("ADMIN") && (
        <section className="card" style={{ marginTop: "1rem" }}>
          <h2 style={{ fontSize: "1.1rem" }}>{t("admin.editor.assignments")}</h2>
          <p className="small muted">{t("admin.editor.assignmentsDesc")}</p>

          {assignmentMessage && (
            <div className={assignmentMessage.type === "success" ? "success" : "error"} role="status" style={{ margin: "0.5rem 0" }}>
              {assignmentMessage.text}
            </div>
          )}

          <form action={assignModuleAction} className="row" style={{ margin: "0.75rem 0" }}>
            <input type="hidden" name="moduleId" value={module.id} />
            <div className="field" style={{ margin: 0, flex: "1 1 18rem" }}>
              <label htmlFor="assign-user">{t("admin.editor.assignUser")}</label>
              <select id="assign-user" name="userId" required disabled={availableUsers.length === 0}>
                <option value="">{t("admin.editor.selectUser")}</option>
                {availableUsers.map((candidate) => (
                  <option key={candidate.id} value={candidate.id}>
                    {candidate.displayName} · {candidate.email}
                  </option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn btn-primary" disabled={availableUsers.length === 0}>
              {t("admin.editor.assignButton")}
            </button>
          </form>

          {module.assignments.length === 0 ? (
            <p className="muted small" style={{ margin: 0 }}>{t("admin.editor.noAssignments")}</p>
          ) : (
            <div className="table-wrap">
              <table className="data">
                <thead>
                  <tr>
                    <th>{t("admin.editor.user")}</th>
                    <th>{t("admin.editor.email")}</th>
                    <th>{t("admin.editor.assignedAt")}</th>
                    <th>{t("admin.table.action")}</th>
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
                          <button type="submit" className="btn btn-sm btn-secondary">{t("admin.editor.remove")}</button>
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
              {t("admin.editor.archiveDesc")}
            </p>
            <button type="submit" className="btn btn-danger">{t("admin.editor.archiveModule")}</button>
          </div>
        </form>
      )}
    </div>
  );
}
