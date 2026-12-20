import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { getLocale, translate } from "@/lib/i18n";
import { getProgressMap, getVisibleModules } from "@/lib/modules";
import { prisma } from "@/lib/prisma";
import { ProgressBar } from "@/components/progress-bar";

export default async function HomePage() {
  const user = await requireUser();
  const locale = await getLocale();
  const t = (key: string) => translate(locale, key);

  const modules = await getVisibleModules(user);
  const progress = await getProgressMap(user.id);
  const attempts = await prisma.quizAttempt.count({ where: { userId: user.id } });

  const completed = modules.filter((module) => progress[module.id]?.status === "completed").length;
  const inProgress = modules.filter((module) => progress[module.id] && progress[module.id].status !== "completed").length;
  const continueTarget = modules.find((module) => progress[module.id]?.status !== "completed") ?? modules[0];
  const staff = user.roles.some((role) => ["ADMIN", "EDITOR", "REVIEWER"].includes(role));

  return (
    <div className="content">
      <h1>{t("home.welcome")}</h1>
      <p className="muted">
        Sigue tu ruta de aprendizaje. El progreso se guarda en esta cuenta y no se comparte con otros alumnos.
      </p>

      <div className="row" style={{ marginBottom: "1rem" }}>
        {staff && (
          <Link className="btn btn-secondary" href="/admin">
            Panel de administración
          </Link>
        )}
        <Link className="btn btn-primary" href="/modules">
          Ver catálogo
        </Link>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2 style={{ fontSize: "1rem" }}>{t("home.published")}</h2>
          <p style={{ fontSize: "2rem", fontWeight: 700, margin: 0 }}>{modules.length}</p>
        </div>
        <div className="card">
          <h2 style={{ fontSize: "1rem" }}>{t("home.inProgress")}</h2>
          <p style={{ fontSize: "2rem", fontWeight: 700, margin: 0 }}>{inProgress}</p>
        </div>
        <div className="card">
          <h2 style={{ fontSize: "1rem" }}>{t("home.completed")}</h2>
          <p style={{ fontSize: "2rem", fontWeight: 700, margin: 0 }}>{completed}</p>
        </div>
        <div className="card">
          <h2 style={{ fontSize: "1rem" }}>{t("home.attempts")}</h2>
          <p style={{ fontSize: "2rem", fontWeight: 700, margin: 0 }}>{attempts}</p>
        </div>
      </div>

      <div style={{ marginTop: "1rem" }}>
        {continueTarget ? (
          <section className="card">
            <div className="row-between" style={{ alignItems: "flex-start" }}>
              <div>
                <p className="small muted" style={{ margin: 0 }}>{continueTarget.id}</p>
                <h2 style={{ margin: "0.2rem 0" }}>{continueTarget.title}</h2>
                <p className="muted small" style={{ margin: 0 }}>
                  {progress[continueTarget.id]?.status === "completed"
                    ? "Módulo completado"
                    : "Continúa donde lo dejaste"}
                </p>
              </div>
              <Link className="btn btn-primary" href={`/modules/${continueTarget.id}`}>
                {t("home.continue")}
              </Link>
            </div>
            <div style={{ marginTop: "1rem" }}>
              <ProgressBar
                value={progress[continueTarget.id]?.completionPercentage ?? 0}
                label="Progreso del módulo"
              />
            </div>
          </section>
        ) : (
          <section className="card empty">
            <h2>{t("home.empty")}</h2>
            <p className="muted">{t("home.emptyHint")}</p>
            {staff && <Link className="btn btn-primary" href="/admin">Revisar contenidos</Link>}
          </section>
        )}
      </div>
    </div>
  );
}