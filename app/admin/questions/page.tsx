import Link from "next/link";
import { requireRoles } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { QuestionEditor } from "@/components/question-editor";
import { statusClass, statusLabel } from "@/lib/status";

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

const MESSAGES: Record<string, string> = {
  invalid: "No se pudo guardar la pregunta. Revisa el enunciado, las opciones y que haya exactamente una respuesta correcta.",
  notDraft: "La versión actual no es un borrador. Crea o guarda un borrador nuevo en el editor del módulo para editar preguntas.",
  notFound: "La pregunta o la versión no existe.",
};

export default async function AdminQuestionsPage({
  searchParams,
}: {
  searchParams: Promise<{ moduleId?: string; error?: string; updated?: string; created?: string }>;
}) {
  await requireRoles(["ADMIN", "EDITOR"]);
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
    ? MESSAGES[error] ?? "No se pudo completar la acción."
    : updated
      ? "Pregunta actualizada."
      : created
        ? "Pregunta creada."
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
            <h2 style={{ fontSize: "1.1rem", margin: 0 }}>Preguntas por módulo</h2>
            <p className="small muted" style={{ margin: "0.25rem 0 0" }}>
              Edita solo la versión actual en borrador. Las versiones publicadas no se modifican aquí.
            </p>
          </div>
          <span className="small muted">{modules.length} módulos</span>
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
                      {statusLabel(module.currentVersion.status)}
                    </span>
                  )}
                </div>
                <p className="small muted" style={{ margin: "0.5rem 0 0" }}>
                  {count} {count === 1 ? "pregunta" : "preguntas"} en el borrador · Publicada:{" "}
                  v{module.publishedVersion?.versionNumber ?? "no"} ·{" "}
                  {hasExamQuestion ? "tiene pregunta de test" : "falta pregunta de test"}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {!moduleId && (
        <div className="note" role="status" style={{ marginTop: "1rem" }}>
          Selecciona un módulo para editar o crear preguntas en su versión actual en borrador.
        </div>
      )}

      {moduleId && !selectedModule && (
        <div className="note" role="alert" style={{ marginTop: "1rem" }}>
          El módulo seleccionado no existe.
        </div>
      )}

      {moduleId && selectedModule && !draft && (
        <div className="note" role="alert" style={{ marginTop: "1rem" }}>
          El módulo no tiene una versión actual.
        </div>
      )}

      {moduleId && selectedModule && draft && !canEdit && (
        <div className="note" role="alert" style={{ marginTop: "1rem" }}>
          La versión actual no es un borrador, por lo que no se pueden editar sus preguntas. Guarda un nuevo
          borrador en el editor del módulo para poder editar este contenido.
          <div style={{ marginTop: "0.75rem" }}>
            <Link className="btn btn-sm btn-secondary" href={`/admin/modules/${selectedModule.id}`}>
              Ir al editor del módulo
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
                  {selectedModule.title} · borrador v{draft.versionNumber}
                </h2>
                <p className="small muted" style={{ margin: "0.25rem 0 0" }}>
                  {draft.questions.length} {draft.questions.length === 1 ? "pregunta" : "preguntas"} en este
                  borrador. Las opciones se reemplazan al guardar.
                </p>
              </div>
              <Link className="btn btn-sm btn-secondary" href={`/admin/modules/${selectedModule.id}`}>
                Editar contenido
              </Link>
            </div>

            {draft.questions.length === 0 ? (
              <p className="muted small" style={{ margin: "0.75rem 0 0" }}>
                Este borrador todavía no tiene preguntas. Crea la primera para que el test tenga una
                pregunta de orden 1.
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
            <h2 style={{ fontSize: "1.1rem" }}>Nueva pregunta</h2>
            <p className="small muted">
              Se añade al final del borrador. Si no hay una pregunta de orden 1, la primera creada ocupará
              ese orden.
            </p>
            <QuestionEditor mode="create" moduleId={selectedModule.id} versionId={draft.id} />
          </section>
        </>
      )}
    </div>
  );
}