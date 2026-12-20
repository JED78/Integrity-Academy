import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { getLocale, translate } from "@/lib/i18n";
import { findAvailableModule, getProgressMap } from "@/lib/modules";
import { prisma } from "@/lib/prisma";
import { extractToc, renderMarkdown } from "@/lib/markdown";
import { TrackView } from "@/components/track-view";
import { CompleteModule } from "@/components/complete-module";
import { ProgressBar } from "@/components/progress-bar";

export const metadata: Metadata = {
  title: "Módulo · Academia de Integridad",
};

export default async function ModulePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await requireUser();
  const module = await findAvailableModule(user.id, id);

  if (!module) notFound();

  const version = module.publishedVersionId
    ? await prisma.moduleVersion.findUnique({ where: { id: module.publishedVersionId } })
    : null;

  if (!version) notFound();

  const progress = (await getProgressMap(user.id))[module.id];
  const completed = progress?.status === "completed";
  const toc = extractToc(version.contentMarkdown);
  const locale = await getLocale();
  const t = (key: string) => translate(locale, key);

  return (
    <div className="content">
      <TrackView moduleId={module.id} />
      <Link className="btn btn-secondary btn-sm" href="/modules">
        {t("module.back")}
      </Link>

      <p className="code small" style={{ color: "var(--primary-dark)", fontWeight: 700, margin: "1rem 0 0.2rem" }}>
        {module.id} · Versión pública v{version.versionNumber}
      </p>
      <h1>{module.title}</h1>
      <p className="muted">{module.summary ?? ""}</p>

      <div className="split" style={{ marginTop: "1rem" }}>
        <aside className="toc">
          <strong>Índice</strong>
          {toc.length > 0 ? (
            <ol>
              {toc.map((entry) => (
                <li key={entry.id} style={{ marginLeft: `${(entry.level - 1) * 0.75}rem` }}>
                  <a href={`#${entry.id}`}>{entry.text}</a>
                </li>
              ))}
            </ol>
          ) : (
            <p className="small muted">Sin índice.</p>
          )}
        </aside>

        <article className="markdown">
          <div dangerouslySetInnerHTML={{ __html: renderMarkdown(version.contentMarkdown) }} />
        </article>
      </div>

      <section className="card" style={{ marginTop: "1rem" }}>
        <div className="row-between" style={{ alignItems: "flex-start" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "1.1rem" }}>{t("module.progress")}</h2>
            <p className="small muted" style={{ margin: "0.2rem 0 0" }}>
              {completed ? "Módulo completado" : "El progreso se guarda en tu cuenta"}
            </p>
          </div>
          <CompleteModule moduleId={module.id} completed={completed} />
        </div>
        <div style={{ marginTop: "1rem" }}>
          <ProgressBar value={progress?.completionPercentage ?? 0} label="Progreso del módulo" />
        </div>
      </section>
    </div>
  );
}