import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { getLocale, translate } from "@/lib/i18n";
import { getProgressMap, getVisibleModules } from "@/lib/modules";
import { ProgressBar } from "@/components/progress-bar";

export default async function ModulesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const user = await requireUser();
  const { q = "" } = await searchParams;
  const locale = await getLocale();
  const t = (key: string) => translate(locale, key);

  const modules = await getVisibleModules(user);
  const progress = await getProgressMap(user.id);
  const query = q.trim().toLowerCase();

  const visible = query
    ? modules.filter((module) => `${module.title} ${module.summary ?? ""}`.toLowerCase().includes(query))
    : modules;

  return (
    <div className="content">
      <h1>{t("modules.title")}</h1>
      <p className="muted">{t("modules.subtitle")}</p>

      <form className="row" action="/modules" method="get" style={{ marginBottom: "1rem" }}>
        <label htmlFor="q" className="sr-only">{t("common.search")}</label>
        <input
          id="q"
          name="q"
          type="search"
          placeholder={t("modules.searchPlaceholder")}
          defaultValue={q}
          style={{ maxWidth: "360px" }}
        />
        <button type="submit" className="btn btn-secondary">{t("common.search")}</button>
      </form>

      {visible.length === 0 ? (
        <section className="card empty">
          <h2>{t("modules.empty")}</h2>
          <p className="muted">{t("home.emptyHint")}</p>
          {q && <Link className="btn btn-secondary" href="/modules">Limpiar búsqueda</Link>}
        </section>
      ) : (
        <div className="grid grid-modules">
          {visible.map((module) => {
            const moduleProgress = progress[module.id];
            const isCompleted = moduleProgress?.status === "completed";

            return (
              <Link className="module-card" href={`/modules/${module.id}`} key={module.id}>
                <span className="code">{module.id}</span>
                <h3>{module.title}</h3>
                <p>{module.summary ?? "Sin descripción"}</p>
                {moduleProgress && (
                  <ProgressBar
                    value={moduleProgress.completionPercentage}
                    label={isCompleted ? "Progreso" : "Progreso del módulo"}
                  />
                )}
                <span className="small muted">
                  {isCompleted ? "Completado" : moduleProgress ? "En curso" : "No iniciado"}
                  {module.publishedVersion ? ` · v${module.publishedVersion.versionNumber}` : ""}
                </span>
                <span className="btn btn-secondary btn-sm">
                  {isCompleted ? "Repasar módulo" : moduleProgress ? "Continuar" : "Abrir módulo"}
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}