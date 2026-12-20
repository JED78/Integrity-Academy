"use client";

import { useMemo, useState } from "react";
import { submitTestAction, type TestSubmitResult } from "@/lib/actions/test";

export type QuizOption = {
  id: string;
  text: string;
  isCorrect?: boolean;
  feedback?: string | null;
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  explanation: string | null;
  options: QuizOption[];
};

type Props = {
  mode: "practice" | "test";
  questions: QuizQuestion[];
  onExit: () => void;
};

function letter(index: number): string {
  return String.fromCharCode(65 + index);
}

function errorMessage(message: string): string {
  if (message === "incomplete") return "Debes responder todas las preguntas para finalizar.";
  if (message === "noQuestions") return "No hay preguntas disponibles para el test.";
  if (message === "invalidAnswers") return "Las respuestas no son válidas. Recarga la página e inténtalo de nuevo.";
  return "No se pudo registrar el test. Inténtalo de nuevo.";
}

export function QuizRunner({ mode, questions, onExit }: Props) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [finished, setFinished] = useState(false);
  const [result, setResult] = useState<TestSubmitResult | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const question = questions[index];
  const selectedOptionId = question ? answers[question.id] : undefined;
  const selectedOption = question ? question.options.find((option) => option.id === selectedOptionId) : undefined;
  const revealed = mode === "practice" && Boolean(selectedOptionId);
  const isLast = index === questions.length - 1;

  const practiceScore = useMemo(() => {
    let correct = 0;
    for (const item of questions) {
      const selected = answers[item.id];
      const correctOption = item.options.find((option) => option.isCorrect);
      if (selected && correctOption && selected === correctOption.id) correct += 1;
    }
    const total = questions.length;
    return { correct, total, score: total === 0 ? 0 : (correct / total) * 100 };
  }, [answers, questions]);

  const reset = () => {
    setIndex(0);
    setAnswers({});
    setFinished(false);
    setResult(null);
    setError(null);
    setSubmitting(false);
  };

  const finishTest = async () => {
    setSubmitting(true);
    setError(null);
    const formData = new FormData();
    formData.set("answers", JSON.stringify(answers));
    const next = await submitTestAction(formData);
    setSubmitting(false);

    if (next.ok) setResult(next);
    else setError(errorMessage(next.message));
  };

  if (questions.length === 0) {
    return (
      <section className="card empty">
        <h2>No hay preguntas disponibles</h2>
        <p className="muted">Aún no se han cargado preguntas para esta actividad.</p>
        <button type="button" className="btn btn-secondary" onClick={onExit}>
          Volver
        </button>
      </section>
    );
  }

  if (mode === "practice" && finished) {
    return (
      <section className="stack">
        <div className="card">
          <h2>Resultado de la práctica</h2>
          <p style={{ fontSize: "2rem", fontWeight: 700, margin: "0.25rem 0" }}>
            {practiceScore.score.toFixed(0)}%
          </p>
          <p className="muted">
            Has acertado {practiceScore.correct} de {practiceScore.total} preguntas.
          </p>
          <div className="row">
            <button type="button" className="btn btn-primary" onClick={reset}>
              Repetir práctica
            </button>
            <button type="button" className="btn btn-secondary" onClick={onExit}>
              Volver al Test
            </button>
          </div>
        </div>

        <div className="card">
          <h2>Repaso de preguntas</h2>
          <div className="stack">
            {questions.map((item, itemIndex) => {
              const selected = answers[item.id];
              const correctOption = item.options.find((option) => option.isCorrect);
              const isCorrect = Boolean(selected && correctOption && selected === correctOption.id);
              return (
                <article
                  key={item.id}
                  className={isCorrect ? "quiz-review-item correct" : "quiz-review-item incorrect"}
                >
                  <p className="small muted" style={{ margin: 0 }}>
                    Pregunta {itemIndex + 1} · {item.prompt}
                  </p>
                  <p className="small" style={{ margin: 0 }}>
                    Tu respuesta:{" "}
                    {item.options.find((option) => option.id === selected)?.text ?? "Sin responder"}
                  </p>
                  <p className="small" style={{ margin: 0 }}>
                    Correcta: {correctOption?.text ?? "—"}
                  </p>
                  {item.explanation && (
                    <p className="small muted" style={{ margin: 0 }}>
                      {item.explanation}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  if (mode === "test" && result?.ok) {
    return (
      <section className="stack">
        <div className="card">
          <h2>{result.passed ? "Test completado: aprobado" : "Test completado: necesitas más práctica"}</h2>
          <p style={{ fontSize: "2rem", fontWeight: 700, margin: "0.25rem 0" }}>{result.score.toFixed(0)}%</p>
          <p className="muted">
            Has acertado {result.correct} de {result.total} preguntas. El umbral de aprobación es del 70%.
          </p>
          <div className="row">
            <button type="button" className="btn btn-primary" onClick={reset}>
              Repetir test
            </button>
            <button type="button" className="btn btn-secondary" onClick={onExit}>
              Volver al Test
            </button>
          </div>
        </div>

        <div className="card">
          <h2>Repaso de respuestas</h2>
          <div className="stack">
            {result.review.map((item, itemIndex) => {
              const question = questions.find((entry) => entry.id === item.questionId);
              const selected = question?.options.find((option) => option.id === item.selectedOptionId);
              const correct = question?.options.find((option) => option.id === item.correctOptionId);
              return (
                <article key={item.questionId} className={item.isCorrect ? "quiz-review-item correct" : "quiz-review-item incorrect"}>
                  <p className="small muted" style={{ margin: 0 }}>
                    Pregunta {itemIndex + 1} · {question?.prompt ?? "Pregunta"}
                  </p>
                  <p className="small" style={{ margin: 0 }}>
                    Tu respuesta: {selected?.text ?? "Sin responder"}
                  </p>
                  <p className="small" style={{ margin: 0 }}>
                    Correcta: {correct?.text ?? "—"}
                  </p>
                  {question?.explanation && (
                    <p className="small muted" style={{ margin: 0 }}>
                      {question.explanation}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  if (mode === "test" && result && !result.ok) {
    return (
      <section className="card">
        <h2>No se pudo registrar el test</h2>
        <p className="error" role="alert">
          {errorMessage(result.message)}
        </p>
        <div className="row">
          <button type="button" className="btn btn-primary" onClick={reset}>
            Reintentar
          </button>
          <button type="button" className="btn btn-secondary" onClick={onExit}>
            Volver al Test
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="stack">
      <div className="card">
        <div className="quiz-meta">
          <div>
            <p className="small muted" style={{ margin: 0 }}>
              {mode === "practice" ? "Práctica" : "Test"} · Pregunta {index + 1} de {questions.length}
            </p>
            <h2 style={{ margin: "0.2rem 0 0" }}>{question.prompt}</h2>
          </div>
          <span className="badge review">
            {mode === "practice" ? "Retroalimentación inmediata" : "Sin puntuación hasta finalizar"}
          </span>
        </div>

        <div
          className="progress"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={questions.length}
          aria-valuenow={index + 1}
          aria-label="Progreso del cuestionario"
        >
          <div className="progress-bar" style={{ width: `${((index + 1) / questions.length) * 100}%` }} />
        </div>

        <div className="quiz-options">
          {question.options.map((option, optionIndex) => {
            const checked = selectedOptionId === option.id;
            const stateClass =
              mode === "practice" && revealed
                ? option.isCorrect
                  ? "is-correct"
                  : option.id === selectedOptionId
                    ? "is-incorrect"
                    : ""
                : checked
                  ? "is-selected"
                  : "";

            return (
              <label key={option.id} className={`quiz-option ${stateClass}`}>
                <input
                  type="radio"
                  name={`question-${question.id}`}
                  value={option.id}
                  checked={checked}
                  disabled={mode === "practice" && revealed}
                  onChange={() => setAnswers((current) => ({ ...current, [question.id]: option.id }))}
                />
                <span>
                  <strong>{letter(optionIndex)}.</strong> {option.text}
                </span>
              </label>
            );
          })}
        </div>

        {mode === "practice" && revealed && (
          <div className={`quiz-feedback ${selectedOption?.isCorrect ? "success" : "error"}`} role="status">
            <strong>{selectedOption?.isCorrect ? "Correcta" : "Incorrecta"}</strong>{" "}
            {selectedOption?.feedback ?? (selectedOption?.isCorrect ? "Respuesta correcta." : "Revisa la explicación.")}
            {question.explanation && (
              <p className="small" style={{ margin: "0.4rem 0 0" }}>
                {question.explanation}
              </p>
            )}
          </div>
        )}

        {mode === "practice" && !revealed && (
          <p className="hint" style={{ marginTop: "0.75rem" }}>
            Selecciona una opción para ver la retroalimentación inmediata.
          </p>
        )}

        {error && (
          <p className="error" role="alert" style={{ marginTop: "0.75rem" }}>
            {error}
          </p>
        )}

        <div className="form-actions" style={{ marginTop: "1rem" }}>
          <button type="button" className="btn btn-secondary" onClick={onExit}>
            Salir
          </button>
          {!isLast ? (
            <button
              type="button"
              className="btn btn-primary"
              disabled={!selectedOptionId}
              onClick={() => setIndex((current) => current + 1)}
            >
              Siguiente
            </button>
          ) : mode === "practice" ? (
            <button
              type="button"
              className="btn btn-primary"
              disabled={!selectedOptionId}
              onClick={() => setFinished(true)}
            >
              Finalizar práctica
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-primary"
              disabled={!selectedOptionId || submitting}
              onClick={finishTest}
            >
              {submitting ? "Registrando..." : "Finalizar test"}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}