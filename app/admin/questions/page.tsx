import Link from "next/link";
import { requireRoles } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { QuestionEditor } from "@/components/question-editor";
import { statusClass, statusLabel } from "@/lib/status";
import { getLocale, translate } from "@/lib/i18n";

type ModuleSummary = {
  id: string;
  title: string;
  order: number;
  currentVersion: {
    id: string;
    status: string;
    versionNumber: number;
    questions: { id: string; order: number }[];
  } | null;
  publishedVersion: { versionNumber: number } | null;
};

type QuestionOption = {
  id: string;
  text: string;
  feedback: string | null;
  isCorrect: boolean;
  order: number;
};

type Question = {
  id: string;
  prompt: string;
  explanation: string | null;
  order: number;
  options: QuestionOption[];
};

export default async function AdminQuestionsPage({
  searchParams,
}: {
  searchParams: Promise<{ moduleId?: string; error?: string; updated?: string; created?: string }>;
}) {
  await requireRoles(["ADMIN", "EDITOR"]);
  const locale = await getLocale();
  const t = (key: string) => translate(locale, key);
  const { moduleId, error, updated, created } = await searchParams;

  const modules = await prisma.module.findMany({
    orderBy: { order: "asc" },
    select: {
      id: true,
      title: true,
      order: true,
      currentVersion: {
        select: {
          id: true,
          status: true,
          versionNumber: true,
          questions: { select: { id: true, order: true } },
        },
      },
      publishedVersion: { select: { versionNumber: true } },
    },
  }) as ModuleSummary[];

  const selectedModule = moduleId
    ? await prisma.module.findUnique({
        where: { id: moduleId },
        select: {
          id: true,
          title: true,
          order: true,
          currentVersion: {
            select: {
              id: true,
              status: true,
              versionNumber: true,
              questions: {
                orderBy: { order: "asc" },
                include: { options: { orderBy: { order: "asc" } } },
              },
            },
          },
          publishedVersion: { select: { versionNumber: true } },
        },
      })
    : null;

  const draft = selectedModule?.currentVersion ?? null;
  const canEdit = draft?.status === "DRAFT";
  const message = error
    ? t(`admin.messages.${error}`) ?? t("admin.messages.invalid")
    : updated
      ? t("admin.messages.updated")
      : created
        ? t("admin.messages.created")
        : "";

  return (
    <div>
      {message && (
        <div className={error ? "error" : "success"} role="status" style={{ marginBottom: "1rem" }}>
          {message}
        </div>
      )}

      <section className="card">
        <div className="row-between">
          <div>
            <h2 style={{ fontSize: "1.1rem", margin: 0 }}>{t("admin.questions.title")}</h2>
            <p className="small muted" style={{ margin: "0.25rem 0 0" }}>
              {t("admin.questions.editDraft")}
            </p>
          </div>
          <span className="small muted">{modules.length} {t("admin.questions.modules")}</span>
        </div>

        <div className="stack" style={{ marginTop: "0.75rem" }}>
          {modules.map((module) => {
            const selected = module.id === moduleId;
            const count = module.currentVersion?.questions.length ?? 0;
            const hasExamQuestion = module.currentVersion?.questions.some((question) => question.order === 1) ?? false;

            return (
              <Link
                key={module.id}
                href={`/admin/questions?moduleId=${module.id}`}
                className="card-flat"
                style={{ display: "block", padding: "1rem", outline: selected ? "2px solid var(--primary)" : undefined }}
              >
                <div className="row-between" style={{ alignItems: "flex-start" }}>
                  <div>
                    <p style={{ margin: 0, fontWeight: 700 }}>{module.title}</p>
                    <p className="small muted" style={{ margin: "0.15rem 0 0" }}>
                      {module.id} · orden {module.order}
                    </p>
                  </div>
                  {module.currentVersion && (
                    <span className={`badge ${statusClass(module.currentVersion.status)}`}>
                      {statusLabel(module.currentVersion.status, locale)}
                    </span>
                  )}
                </div>
                <p className="small muted" style={{ margin: "0.5rem 0 0" }}>
                  {count} {count === 1 ? t("admin.questions.questionSingular") : t("admin.questions.questionPlural")} en el borrador · Publicada:{" "}
                  v{module.publishedVersion?.versionNumber ?? "no"} ·{" "}
                  {hasExamQuestion ? t("admin.questions.hasExam") : t("admin.questions.missingExam")}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {!moduleId && (
        <div className="note" role="status" style={{ marginTop: "1rem" }}>
          {t("admin.questions.selectModule")}
        </div>
      )}

      {moduleId && !selectedModule && (
        <div className="note" role="alert" style={{ marginTop: "1rem" }}>
          {t("admin.questions.moduleNotExists")}
        </div>
      )}

      {moduleId && selectedModule && !draft && (
        <div className="note" role="alert" style={{ marginTop: "1rem" }}>
          {t("admin.questions.noCurrentVersion")}
        </div>
      )}

      {moduleId && selectedModule && draft && !canEdit && (
        <div className="note" role="alert" style={{ marginTop: "1rem" }}>
          {t("admin.questions.notDraft")}
          <div style={{ marginTop: "0.75rem" }}>
            <Link className="btn btn-sm btn-secondary" href={`/admin/modules/${selectedModule.id}`}>
              {t("admin.questions.goToEditor")}
            </Link>
          </div>
        </div>
      )}

      {moduleId && selectedModule && draft && canEdit && (
        <>
          <section className="card" style={{ marginTop: "1rem" }}>
            <div className="row-between" style={{ alignItems: "flex-start" }}>
              <div>
                <h2 style={{ fontSize: "1.1rem", margin: 0 }}>
                  {t("admin.questions.editorTitle").replace("{title}", selectedModule.title).replace("{version}", String(draft.versionNumber))}
                </h2>
                <p className="small muted" style={{ margin: "0.25rem 0 0" }}>
                  {draft.questions.length} {draft.questions.length === 1 ? t("admin.questions.questionSingular") : t("admin.questions.questionPlural")} en este borrador. Las opciones se reemplazan al guardar.
                </p>
              </div>
              <Link className="btn btn-sm btn-secondary" href={`/admin/modules/${selectedModule.id}`}>
                {t("admin.questions.editContent")}
              </Link>
            </div>

            {draft.questions.length === 0 ? (
              <p className="muted small" style={{ margin: "0.75rem 0 0" }}>
                {t("admin.questions.noQuestions")}
              </p>
            ) : (
              <div className="stack" style={{ marginTop: "0.75rem" }}>
                {draft.questions.map((question) => (
                  <QuestionEditor
                    key={question.id}
                    mode="update"
                    moduleId={selectedModule.id}
                    versionId={draft.id}
                    question={question}
                  />
                ))}
              </div>
            )}
          </section>

          <section className="card" style={{ marginTop: "1rem" }}>
            <h2 style={{ fontSize: "1.1rem" }}>{t("admin.questions.newQuestion")}</h2>
            <p className="small muted">
              {t("admin.questions.newQuestionDesc")} {t("admin.questions.firstQuestion")}
            </p>
            <QuestionEditor mode="create" moduleId={selectedModule.id} versionId={draft.id} />
          </section>
        </>
      )}
    </div>
  );
}
