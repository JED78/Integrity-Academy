"use client";

import { useState } from "react";
import { createDraftQuestionAction, updateDraftQuestionAction } from "@/lib/actions/questions";
import type { QuestionDraftOption } from "@/lib/questions-editor";

type Option = {
  id: string;
  text: string;
  feedback: string | null;
  isCorrect: boolean;
  order: number;
};

type Props = {
  mode: "create" | "update";
  moduleId: string;
  versionId: string;
  question?: {
    id: string;
    prompt: string;
    explanation: string | null;
    options: Option[];
  };
};

function emptyOption(): QuestionDraftOption {
  return { text: "", feedback: null, correct: false };
}

export function QuestionEditor({ mode, moduleId, versionId, question }: Props) {
  const [prompt, setPrompt] = useState(question?.prompt ?? "");
  const [explanation, setExplanation] = useState(question?.explanation ?? "");
  const [options, setOptions] = useState<QuestionDraftOption[]>(
    question?.options.map((option) => ({
      text: option.text,
      feedback: option.feedback,
      correct: option.isCorrect,
    })) ?? [emptyOption(), emptyOption(), emptyOption(), emptyOption()],
  );
  const [submitting, setSubmitting] = useState(false);

  function updateOption(index: number, patch: Partial<QuestionDraftOption>): void {
    setOptions((current) =>
      current.map((option, optionIndex) => (optionIndex === index ? { ...option, ...patch } : option)),
    );
  }

  function setCorrect(index: number): void {
    setOptions((current) =>
      current.map((option, optionIndex) => ({ ...option, correct: optionIndex === index })),
    );
  }

  function addOption(): void {
    setOptions((current) => (current.length >= 6 ? current : [...current, emptyOption()]));
  }

  function removeOption(index: number): void {
    setOptions((current) => {
      if (current.length <= 2) return current;

      const next = current.filter((_, optionIndex) => optionIndex !== index);
      if (!next.some((option) => option.correct)) {
        next[0] = { ...next[0], correct: true };
      }
      return next;
    });
  }

  async function submit(formData: FormData): Promise<void> {
    formData.set("prompt", prompt);
    formData.set("explanation", explanation);
    formData.set("options", JSON.stringify(options));
    setSubmitting(true);

    if (mode === "update" && question) {
      await updateDraftQuestionAction(formData);
    } else {
      await createDraftQuestionAction(formData);
    }
  }

  return (
    <form action={submit} className="card-flat" style={{ padding: "1rem" }}>
      <input type="hidden" name="moduleId" value={moduleId} />
      <input type="hidden" name="versionId" value={versionId} />
      {mode === "update" && question && <input type="hidden" name="questionId" value={question.id} />}

      <div className="stack">
        <div className="field">
          <label htmlFor={`prompt-${mode}-${question?.id ?? "new"}`}>Enunciado</label>
          <textarea
            id={`prompt-${mode}-${question?.id ?? "new"}`}
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            required
            maxLength={500}
            rows={3}
          />
        </div>

        <div className="field">
          <label htmlFor={`explanation-${mode}-${question?.id ?? "new"}`}>Explicación</label>
          <textarea
            id={`explanation-${mode}-${question?.id ?? "new"}`}
            value={explanation}
            onChange={(event) => setExplanation(event.target.value)}
            maxLength={2000}
            rows={3}
          />
        </div>

        <div className="stack" style={{ gap: "0.75rem" }}>
          {options.map((option, index) => (
            <div key={`${mode}-${question?.id ?? "new"}-${index}`} className="card-flat" style={{ padding: "0.75rem" }}>
              <div className="row-between" style={{ alignItems: "center", marginBottom: "0.5rem" }}>
                <p className="small" style={{ margin: 0, fontWeight: 700 }}>
                  Opción {String.fromCharCode(65 + index)}
                </p>
                <div className="row" style={{ gap: "0.75rem" }}>
                  <label className="small" style={{ display: "flex", gap: "0.3rem", alignItems: "center" }}>
                    <input
                      type="radio"
                      name={`correct-${mode}-${question?.id ?? "new"}`}
                      checked={option.correct}
                      onChange={() => setCorrect(index)}
                    />
                    Correcta
                  </label>
                  <button
                    type="button"
                    className="btn btn-sm btn-secondary"
                    onClick={() => removeOption(index)}
                    disabled={options.length <= 2}
                  >
                    Quitar
                  </button>
                </div>
              </div>

              <div className="field">
                <label htmlFor={`option-${mode}-${question?.id ?? "new"}-${index}`}>Texto</label>
                <input
                  id={`option-${mode}-${question?.id ?? "new"}-${index}`}
                  value={option.text}
                  onChange={(event) => updateOption(index, { text: event.target.value })}
                  required
                  maxLength={500}
                />
              </div>

              <div className="field">
                <label htmlFor={`option-feedback-${mode}-${question?.id ?? "new"}-${index}`}>
                  Retroalimentación (opcional)
                </label>
                <input
                  id={`option-feedback-${mode}-${question?.id ?? "new"}-${index}`}
                  value={option.feedback ?? ""}
                  onChange={(event) => updateOption(index, { feedback: event.target.value })}
                  maxLength={500}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="row" style={{ gap: "0.75rem" }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={addOption}
            disabled={options.length >= 6}
          >
            Añadir opción
          </button>
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? "Guardando..." : mode === "update" ? "Guardar pregunta" : "Crear pregunta"}
          </button>
        </div>
      </div>
    </form>
  );
}