import Link from "next/link";
import { requireRoles } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { reviewVersionAction, publishVersionAction } from "@/lib/actions/admin";
import { BulkPublishButton } from "@/components/bulk-publish-button";
import { renderMarkdown } from "@/lib/markdown";
import { statusClass, statusLabel } from "@/lib/status";
import { getLocale, translate } from "@/lib/i18n";

const MESSAGES: Record<string, string> = {
  approved: "admin.review.approved",
  rejected: "admin.review.rejected",
  changes: "admin.review.changes",
  submitted: "admin.review.submitted",
  state: "admin.review.state",
  notes: "admin.review.notes",
  selfApproval: "admin.review.selfApproval",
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
  const locale = await getLocale();
  const t = (key: string) => translate(locale, key);
  const params = await searchParams;

  const rawMessage = params.error
    ? MESSAGES[params.error]
    : params.bulk
      ? null
      : params.approved
        ? MESSAGES.approved
        : params.rejected
          ? MESSAGES.rejected
          : params.changes
            ? MESSAGES.changes
            : params.submitted
              ? MESSAGES.submitted
              : "";

  let message = "";
  if (params.bulk) {
    message = t("admin.review.bulkResult")
      .replace("{published}", String(Number(params.published ?? 0)))
      .replace("{skipped}", String(Number(params.skipped ?? 0)))
      .replace("{failed}", String(Number(params.failed ?? 0)));
  } else if (rawMessage) {
    message = t(rawMessage);
  }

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
            <h2 style={{ fontSize: "1.1rem", margin: 0 }}>{t("admin.review.bulkPublish")}</h2>
            <p className="small muted" style={{ margin: "0.25rem 0 0" }}>
              {t("admin.review.bulkPublishDesc")}
            </p>
          </div>
          {user.roles.includes("ADMIN") ? (
            <BulkPublishButton />
          ) : (
            <span className="small muted">{t("admin.review.requiresAdmin")}</span>
          )}
        </div>
      </section>

      <div className="note" role="note" style={{ marginBottom: "1rem" }}>
        {t("admin.review.selfReview")}
      </div>

      {versions.length === 0 ? (
        <section className="card empty">
          <h2 style={{ fontSize: "1.1rem" }}>{t("admin.review.noPendingVersions")}</h2>
          <p className="muted small">{t("admin.review.noPendingVersionsDesc")}</p>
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
                      {t("admin.review.moduleSent")
                        .replace("{moduleId}", version.module.id)
                        .replace("{versionNumber}", String(version.versionNumber))
                        .replace("{date}", formatDate(version.submittedAt))}
                    </p>
                    <h2 style={{ margin: "0.2rem 0" }}>{version.module.title}</h2>
                    <p className="small muted" style={{ margin: 0 }}>
                      {t("admin.review.authorLabel")}: {version.author.displayName}
                    </p>
                  </div>
                  <span className={`badge ${statusClass(version.status)}`}>{statusLabel(version.status, locale)}</span>
                </div>

                {isAuthor && (
                  <div className="note" role="alert" style={{ marginTop: "0.75rem" }}>
                    {t("admin.review.cannotApproveOwn")}
                  </div>
                )}

                <details style={{ marginTop: "0.75rem" }}>
                  <summary className="small">{t("admin.review.viewContent")}</summary>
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
                      <label htmlFor={`notes-${version.id}`}>{t("admin.review.reviewNotes")}</label>
                      <textarea
                        id={`notes-${version.id}`}
                        name="reviewNotes"
                        rows={4}
                        placeholder={t("admin.review.reviewNotesPlaceholder")}
                      />
                    </div>
                    <div className="form-actions" style={{ marginTop: "0.6rem" }}>
                      <button type="submit" name="decision" value="APPROVE" className="btn btn-primary">
                        {t("admin.approve")}
                      </button>
                      <button type="submit" name="decision" value="CHANGES" className="btn btn-secondary">
                        {t("admin.requestChanges")}
                      </button>
                      <button type="submit" name="decision" value="REJECT" className="btn btn-danger">
                        {t("admin.reject")}
                      </button>
                    </div>
                    <p className="hint" style={{ margin: "0.5rem 0 0" }}>
                      {t("admin.review.publishInfo")}
                    </p>
                  </form>
                )}
              </article>
            );
          })}
        </div>
      )}

      <p style={{ marginTop: "1rem" }}>
        <Link className="btn btn-secondary btn-sm" href="/admin">
          {t("admin.review.backToPanel")}
        </Link>
      </p>

      <section className="card" style={{ marginTop: "1rem" }}>
        <div className="row-between">
          <h2 style={{ fontSize: "1.1rem", margin: 0 }}>{t("admin.review.approvedPending")}</h2>
          <span className="small muted">{approved.length}</span>
        </div>
        <p className="small muted" style={{ margin: "0.5rem 0 0" }}>
          {t("admin.review.approvedDesc")}
        </p>
        {approved.length === 0 ? (
          <p className="muted small" style={{ marginBottom: 0 }}>
            {t("admin.review.noApproved")}
          </p>
        ) : (
          <div className="table-wrap" style={{ marginTop: "0.75rem" }}>
            <table className="data">
              <thead>
                <tr>
                  <th>{t("admin.table.module")}</th>
                  <th>{t("admin.table.version")}</th>
                  <th>{t("admin.review.approvedBy")}</th>
                  <th>{t("admin.review.dateLabel")}</th>
                  <th>{t("admin.table.actions")}</th>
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
                          <button type="submit" className="btn btn-sm btn-primary">{t("admin.review.publishButton")}</button>
                        </form>
                      ) : (
                        <span className="small muted">{t("admin.review.requiresAdmin")}</span>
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
