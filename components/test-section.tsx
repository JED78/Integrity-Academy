"use client";

import { useState } from "react";
import { QuizRunner, type QuizQuestion } from "./quiz-runner";

type ModuleCoverage = {
  id: string;
  title: string;
  questionCount: number;
};

type Props = {
  practiceQuestions: QuizQuestion[];
  testQuestions: QuizQuestion[];
  modules: ModuleCoverage[];
};

export function TestSection({ practiceQuestions, testQuestions, modules }: Props) {
  const [attempt, setAttempt] = useState<{
    key: number;
    mode: "practice" | "test";
    questions: QuizQuestion[];
  } | null>(null);

  if (attempt) {
    return (
      <QuizRunner
        key={attempt.key}
        mode={attempt.mode}
        questions={attempt.questions}
        onExit={() => setAttempt(null)}
      />
    );
  }

  const start = (mode: "practice" | "test") => {
    const questions = mode === "practice" ? practiceQuestions : testQuestions;
    if (questions.length === 0) return;
    setAttempt({ key: Date.now(), mode, questions });
  };

  return (
    <div className="stack">
      <section className="card">
        <h2>Práctica y test</h2>
        <p className="muted">
          La práctica usa las 60 preguntas de los 20 módulos (3 por módulo) y da retroalimentación inmediata.
          El test usa 20 preguntas (una por módulo) y se registra en tu cuenta. Para aprobar necesitas el 70%.
        </p>

        <div className="grid grid-modules quiz-grid">
          <div className="card quiz-card">
            <h3>Práctica</h3>
            <p className="small">
              {practiceQuestions.length} preguntas · 3 por módulo
            </p>
            <ul className="small muted">
              <li>Retroalimentación inmediata por pregunta.</li>
              <li>Repaso de todas las respuestas al finalizar.</li>
              <li>No se registra en tu cuenta.</li>
            </ul>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => start("practice")}
              disabled={practiceQuestions.length === 0}
            >
              Comenzar práctica
            </button>
          </div>

          <div className="card quiz-card">
            <h3>Test</h3>
            <p className="small">
              {testQuestions.length} preguntas · 1 por módulo
            </p>
            <ul className="small muted">
              <li>Una pregunta por módulo, sin retroalimentación intermedia.</li>
              <li>Se registra en tu cuenta con puntuación y resultado.</li>
              <li>Umbral de aprobación: 70%.</li>
            </ul>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => start("test")}
              disabled={testQuestions.length === 0}
            >
              Comenzar test
            </button>
          </div>
        </div>

        {practiceQuestions.length === 0 && testQuestions.length === 0 && (
          <p className="error" role="alert">
            No hay preguntas disponibles. Contacta con el administrador de la formación.
          </p>
        )}
      </section>

      <section className="card">
        <h2>Cobertura por módulo</h2>
        <p className="small muted">
          Cada módulo publicado tiene preguntas de práctica y una pregunta para el test.
        </p>
        <div className="grid grid-modules">
          {modules.map((module) => (
            <div className="module-card" key={module.id}>
              <span className="code">{module.id}</span>
              <h3>{module.title}</h3>
              <p className="small">{module.questionCount} preguntas de práctica</p>
              <span className="small muted">1 pregunta para el test</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}