"use client";

import { useState } from "react";
import { QuizRunner, type QuizQuestion, type QuizTranslations } from "./quiz-runner";

type ModuleCoverage = {
  id: string;
  title: string;
  questionCount: number;
};

type SectionTranslations = QuizTranslations & {
  practice: string;
  practiceIntro: string;
  practiceLabel: string;
  practiceCount: string;
  practiceFeedback: string;
  practiceReview: string;
  practiceNotRecorded: string;
  startPractice: string;
  testLabel: string;
  testCount: string;
  testNoFeedback: string;
  testRecorded: string;
  testThreshold: string;
  startTest: string;
  coverage: string;
  coverageIntro: string;
  practiceQuestions: string;
  testQuestion: string;
};

type Props = {
  practiceQuestions: QuizQuestion[];
  testQuestions: QuizQuestion[];
  modules: ModuleCoverage[];
  translations: SectionTranslations;
};

export function TestSection({ practiceQuestions, testQuestions, modules, translations }: Props) {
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
        translations={translations}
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
        <h2>{translations.practice}</h2>
        <p className="muted">{translations.practiceIntro}</p>

        <div className="grid grid-modules quiz-grid">
          <div className="card quiz-card">
            <h3>{translations.practiceLabel}</h3>
            <p className="small">
              {practiceQuestions.length} {translations.practiceCount}
            </p>
            <ul className="small muted">
              <li>{translations.practiceFeedback}</li>
              <li>{translations.practiceReview}</li>
              <li>{translations.practiceNotRecorded}</li>
            </ul>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => start("practice")}
              disabled={practiceQuestions.length === 0}
            >
              {translations.startPractice}
            </button>
          </div>

          <div className="card quiz-card">
            <h3>{translations.testLabel}</h3>
            <p className="small">
              {testQuestions.length} {translations.testCount}
            </p>
            <ul className="small muted">
              <li>{translations.testNoFeedback}</li>
              <li>{translations.testRecorded}</li>
              <li>{translations.testThreshold}</li>
            </ul>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => start("test")}
              disabled={testQuestions.length === 0}
            >
              {translations.startTest}
            </button>
          </div>
        </div>

        {practiceQuestions.length === 0 && testQuestions.length === 0 && (
          <p className="error" role="alert">
            {translations.noQuestions}
          </p>
        )}
      </section>

      <section className="card">
        <h2>{translations.coverage}</h2>
        <p className="small muted">{translations.coverageIntro}</p>
        <div className="grid grid-modules">
          {modules.map((module) => (
            <div className="module-card" key={module.id}>
              <span className="code">{module.id}</span>
              <h3>{module.title}</h3>
              <p className="small">{module.questionCount} {translations.practiceQuestions}</p>
              <span className="small muted">{translations.testQuestion}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
