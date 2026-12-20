import Link from "next/link";
import { requireRoles } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createModuleAction } from "@/lib/actions/admin";
import { statusClass, statusLabel } from "@/lib/status";
import { getLocale, translate } from "@/lib/i18n";

export default async function AdminModulesPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; archived?: string }>;
}) {
  await requireRoles(["ADMIN", "EDITOR"]);
  const locale = await getLocale();
  const t = (key: string) => translate(locale, key);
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
          <h2 style={{ fontSize: "1.1rem" }}>{t("admin.modules.newModule")}</h2>
          <p className="small muted">{t("admin.modules.newModuleDesc")}</p>
          <form action={createModuleAction} className="form-grid">
            <div className="field full">
              <label htmlFor="new-title">{t("admin.modules.provisionalTitle")}</label>
              <input id="new-title" name="title" required maxLength={160} />
            </div>
            <div className="field full">
              <button type="submit" className="btn btn-primary">{t("admin.modules.createDraft")}</button>
            </div>
          </form>
        </section>

        <section className="card">
          <h2 style={{ fontSize: "1.1rem" }}>{t("admin.modules.editorialFlow")}</h2>
          <ol className="small">
            <li>{t("admin.modules.flow1")}</li>
            <li>{t("admin.modules.flow2")}</li>
            <li>{t("admin.modules.flow3")}</li>
            <li>{t("admin.modules.flow4")}</li>
          </ol>
          <p className="hint" style={{ marginBottom: 0 }}>
            {t("admin.modules.flowHint")}
          </p>
        </section>
      </div>

      {error === "title" && <div className="error" role="alert" style={{ marginTop: "1rem" }}>{t("admin.modules.titleRequired")}</div>}
      {archived && <div className="success" role="status" style={{ marginTop: "1rem" }}>{t("admin.modules.archived")}</div>}

      <section className="card" style={{ marginTop: "1rem" }}>
        <div className="row-between">
          <h2 style={{ fontSize: "1.1rem", margin: 0 }}>{t("admin.modules.allModules")}</h2>
          <span className="small muted">{modules.length} módulos</span>
        </div>

        {modules.length === 0 ? (
          <p className="muted">{t("admin.modules.noModules")}</p>
        ) : (
          <div className="table-wrap" style={{ marginTop: "0.75rem" }}>
            <table className="data">
              <thead>
                <tr>
                  <th>{t("admin.table.id")}</th>
                  <th>{t("admin.table.module")}</th>
                  <th>{t("admin.table.order")}</th>
                  <th>{t("admin.table.currentVersion")}</th>
                  <th>{t("admin.table.status")}</th>
                  <th>{t("admin.table.published")}</th>
                  <th>{t("admin.table.pending")}</th>
                  <th>{t("admin.table.actions")}</th>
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
                        <span className={`badge ${statusClass(currentStatus)}`}>{statusLabel(currentStatus, locale)}</span>
                      </td>
                      <td>{module.publishedVersion ? `v${module.publishedVersion.versionNumber}` : t("admin.table.noPublished")}</td>
                      <td>{pending ? t("admin.table.yes") : t("admin.table.no")}</td>
                      <td>
                        <Link className="btn btn-sm btn-secondary" href={`/admin/modules/${module.id}`}>
                          {t("admin.table.edit")}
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
