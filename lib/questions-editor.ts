export const MIN_QUESTION_OPTIONS = 2;
export const MAX_QUESTION_OPTIONS = 6;
export const MAX_PROMPT_LENGTH = 500;
export const MAX_EXPLANATION_LENGTH = 2000;
export const MAX_OPTION_TEXT_LENGTH = 500;
export const MAX_FEEDBACK_LENGTH = 500;

export type QuestionDraftOption = {
  text: string;
  feedback: string | null;
  correct: boolean;
};

export type QuestionDraft = {
  prompt: string;
  explanation: string;
  options: QuestionDraftOption[];
};

export type QuestionDraftValidation =
  | { ok: true; value: QuestionDraft }
  | { ok: false; error: string };

function readText(value: unknown, maxLength: number): { ok: true; value: string } | { ok: false } {
  if (typeof value !== "string") return { ok: false };
  const trimmed = value.trim();
  if (trimmed.length > maxLength) return { ok: false };
  return { ok: true, value: trimmed };
}

export function validateQuestionDraft(input: {
  prompt: unknown;
  explanation: unknown;
  options: unknown;
}): QuestionDraftValidation {
  const prompt = readText(input.prompt, MAX_PROMPT_LENGTH);
  if (!prompt.ok || prompt.value.length === 0) {
    return { ok: false, error: "El enunciado es obligatorio y no puede superar 500 caracteres." };
  }

  const explanation = readText(input.explanation, MAX_EXPLANATION_LENGTH);
  if (!explanation.ok) {
    return { ok: false, error: "La explicación no puede superar 2000 caracteres." };
  }

  if (!Array.isArray(input.options) || input.options.length < MIN_QUESTION_OPTIONS || input.options.length > MAX_QUESTION_OPTIONS) {
    return {
      ok: false,
      error: `Debe haber entre ${MIN_QUESTION_OPTIONS} y ${MAX_QUESTION_OPTIONS} opciones.`,
    };
  }

  const options: QuestionDraftOption[] = [];
  let correctCount = 0;

  for (const [index, rawOption] of input.options.entries()) {
    if (!rawOption || typeof rawOption !== "object") {
      return { ok: false, error: `La opción ${index + 1} no es válida.` };
    }

    const option = rawOption as { text?: unknown; feedback?: unknown; correct?: unknown };
    const text = readText(option.text, MAX_OPTION_TEXT_LENGTH);
    if (!text.ok || text.value.length === 0) {
      return { ok: false, error: `La opción ${index + 1} debe tener texto de hasta 500 caracteres.` };
    }

    const feedback = readText(option.feedback ?? "", MAX_FEEDBACK_LENGTH);
    if (!feedback.ok) {
      return { ok: false, error: `La retroalimentación de la opción ${index + 1} no puede superar 500 caracteres.` };
    }

    if (typeof option.correct !== "boolean") {
      return { ok: false, error: `Marca una respuesta correcta en la opción ${index + 1}.` };
    }

    if (option.correct) correctCount += 1;
    options.push({ text: text.value, feedback: feedback.value || null, correct: option.correct });
  }

  if (correctCount !== 1) {
    return { ok: false, error: "Debe haber exactamente una respuesta correcta." };
  }

  return { ok: true, value: { prompt: prompt.value, explanation: explanation.value, options } };
}