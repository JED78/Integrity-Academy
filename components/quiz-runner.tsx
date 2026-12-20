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

export type QuizTranslations = {
  noQuestionsAvailable: string;
  noQuestionsLoaded: string;
  back: string;
  practiceResult: string;
  scoreCorrectTpl: string;
  repeatPractice: string;
  backToTest: string;
  practiceReviewTitle: string;
  questionTpl: string;
  yourAnswerTpl: string;
  noAnswer: string;
  correctAnswerTpl: string;
  explanationTpl: string;
  completedPassed: string;
  completedFailed: string;
  threshold70: string;
  repeatTest: string;
  testReviewTitle: string;
  testError: string;
  retry: string;
  practiceMode: string;
  testMode: string;
  questionOfTpl: string;
  immediateFeedback: string;
  noScoreUntilFinish: string;
  quizProgress: string;
  correct: string;
  incorrect: string;
  correctAnswerShort: string;
  reviewExplanation: string;
  selectOption: string;
  exit: string;
  next: string;
  finishPractice: string;
  finishTest: string;
  registering: string;
  incomplete: string;
  noQuestions: string;
  invalidAnswers: string;
  genericError: string;
};

type Props = {
  mode: "practice" | "test";
  questions: QuizQuestion[];
  onExit: () => void;
  translations: QuizTranslations;
};

function letter(index: number): string {
  return String.fromCharCode(65 + index);
}

function interpolate(tpl: string, values: Record<string, string>): string {
  let result = tpl;
  for (const [key, val] of Object.entries(values)) {
    result = result.replace(new RegExp(`\\{${key}\\}`, "g"), val);
  }
  return result;
}

function errorMessage(message: string, t: QuizTranslations): string {
  if (message === "incomplete") return t.incomplete;
  if (message === "noQuestions") return t.noQuestions;
  if (message === "invalidAnswers") return t.invalidAnswers;
  return t.genericError;
}

export function QuizRunner({ mode, questions, onExit, translations }: Props) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [finished, setFinished] = useState(false);
  const [result, setResult] = useState<TestSubmitResult | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const t = translations;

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
    else setError(errorMessage(next.message, t));
  };

  if (questions.length === 0) {
    return (
      <section className="card empty">
        <h2>{t.noQuestionsAvailable}</h2>
        <p className="muted">{t.noQuestionsLoaded}</p>
        <button type="button" className="btn btn-secondary" onClick={onExit}>
          {t.back}
        </button>
      </section>
    );
  }

  if (mode === "practice" && finished) {
    return (
      <section className="stack">
        <div className="card">
          <h2>{t.practiceResult}</h2>
          <p style={{ fontSize: "2rem", fontWeight: 700, margin: "0.25rem 0" }}>
            {practiceScore.score.toFixed(0)}%
          </p>
          <p className="muted">
            {interpolate(t.scoreCorrectTpl, { correct: String(practiceScore.correct), total: String(practiceScore.total) })}
          </p>
          <div className="row">
            <button type="button" className="btn btn-primary" onClick={reset}>
              {t.repeatPractice}
            </button>
            <button type="button" className="btn btn-secondary" onClick={onExit}>
              {t.backToTest}
            </button>
          </div>
        </div>

        <div className="card">
          <h2>{t.practiceReviewTitle}</h2>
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
                    {interpolate(t.questionTpl, { n: String(itemIndex + 1), prompt: item.prompt })}
                  </p>
                  <p className="small" style={{ margin: 0 }}>
                    Tu respuesta:{" "}
                    {item.options.find((option) => option.id === selected)?.text ?? t.noAnswer}
                  </p>
                  <p className="small" style={{ margin: 0 }}>
                    Correcta: {correctOption?.text ?? "—"}
                  </p>
                  {item.explanation && (
                    <p className="small muted" style={{ margin: 0 }}>
                      {interpolate(t.explanationTpl, { explanation: item.explanation })}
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
          <h2>{result.passed ? t.completedPassed : t.completedFailed}</h2>
          <p style={{ fontSize: "2rem", fontWeight: 700, margin: "0.25rem 0" }}>{result.score.toFixed(0)}%</p>
          <p className="muted">
            {interpolate(t.scoreCorrectTpl, { correct: String(result.correct), total: String(result.total) })}. {t.threshold70}
          </p>
          <div className="row">
            <button type="button" className="btn btn-primary" onClick={reset}>
              {t.repeatTest}
            </button>
            <button type="button" className="btn btn-secondary" onClick={onExit}>
              {t.backToTest}
            </button>
          </div>
        </div>

        <div className="card">
          <h2>{t.testReviewTitle}</h2>
          <div className="stack">
            {result.review.map((item, itemIndex) => {
              const question = questions.find((entry) => entry.id === item.questionId);
              const selected = question?.options.find((option) => option.id === item.selectedOptionId);
              const correct = question?.options.find((option) => option.id === item.correctOptionId);
              return (
                <article key={item.questionId} className={item.isCorrect ? "quiz-review-item correct" : "quiz-review-item incorrect"}>
                  <p className="small muted" style={{ margin: 0 }}>
                    {interpolate(t.questionTpl, { n: String(itemIndex + 1), prompt: question?.prompt ?? t.noAnswer })}
                  </p>
                  <p className="small" style={{ margin: 0 }}>
                    Tu respuesta: {selected?.text ?? t.noAnswer}
                  </p>
                  <p className="small" style={{ margin: 0 }}>
                    Correcta: {correct?.text ?? "—"}
                  </p>
                  {question?.explanation && (
                    <p className="small muted" style={{ margin: 0 }}>
                      {interpolate(t.explanationTpl, { explanation: question.explanation })}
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
        <h2>{t.testError}</h2>
        <p className="error" role="alert">
          {error}
        </p>
        <div className="row">
          <button type="button" className="btn btn-primary" onClick={reset}>
            {t.retry}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onExit}>
            {t.backToTest}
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
              {mode === "practice" ? t.practiceMode : t.testMode} · {interpolate(t.questionOfTpl, { n: String(index + 1), total: String(questions.length) })}
            </p>
            <h2 style={{ margin: "0.2rem 0 0" }}>{question.prompt}</h2>
          </div>
          <span className="badge review">
            {mode === "practice" ? t.immediateFeedback : t.noScoreUntilFinish}
          </span>
        </div>

        <div
          className="progress"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={questions.length}
          aria-valuenow={index + 1}
          aria-label={t.quizProgress}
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
            <strong>{selectedOption?.isCorrect ? t.correct : t.incorrect}</strong>{" "}
            {selectedOption?.feedback ?? (selectedOption?.isCorrect ? t.correctAnswerShort : t.reviewExplanation)}
            {question.explanation && (
              <p className="small" style={{ margin: "0.4rem 0 0" }}>
                {interpolate(t.explanationTpl, { explanation: question.explanation })}
              </p>
            )}
          </div>
        )}

        {mode === "practice" && !revealed && (
          <p className="hint" style={{ marginTop: "0.75rem" }}>
            {t.selectOption}
          </p>
        )}

        {error && (
          <p className="error" role="alert" style={{ marginTop: "0.75rem" }}>
            {error}
          </p>
        )}

        <div className="form-actions" style={{ marginTop: "1rem" }}>
          <button type="button" className="btn btn-secondary" onClick={onExit}>
            {t.exit}
          </button>
          {!isLast ? (
            <button
              type="button"
              className="btn btn-primary"
              disabled={!selectedOptionId}
              onClick={() => setIndex((current) => current + 1)}
            >
              {t.next}
            </button>
          ) : mode === "practice" ? (
            <button
              type="button"
              className="btn btn-primary"
              disabled={!selectedOptionId}
              onClick={() => setFinished(true)}
            >
              {t.finishPractice}
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-primary"
              disabled={!selectedOptionId || submitting}
              onClick={finishTest}
            >
              {submitting ? t.registering : t.finishTest}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
