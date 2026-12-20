import { describe, expect, it } from "vitest";
import { validateQuestionDraft } from "../lib/questions-editor";

function draft(options: Array<{ text: string; correct: boolean }>, prompt = "Pregunta de prueba") {
  return {
    prompt,
    explanation: "Explicación de prueba.",
    options: options.map((option) => ({ ...option, feedback: null })),
  };
}

describe("validateQuestionDraft", () => {
  it("accepts a valid question with one correct option", () => {
    const result = validateQuestionDraft(
      draft([
        { text: "Correcta", correct: true },
        { text: "Incorrecta A", correct: false },
        { text: "Incorrecta B", correct: false },
      ]),
    );

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.prompt).toBe("Pregunta de prueba");
      expect(result.value.options).toHaveLength(3);
      expect(result.value.options.filter((option) => option.correct)).toHaveLength(1);
      expect(result.value.options[0].feedback).toBeNull();
    }
  });

  it("trims text and converts empty feedback to null", () => {
    const result = validateQuestionDraft({
      prompt: "  Pregunta  ",
      explanation: "  Explicación  ",
      options: [
        { text: "  A  ", feedback: "  ", correct: true },
        { text: "B", feedback: null, correct: false },
      ],
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.prompt).toBe("Pregunta");
      expect(result.value.explanation).toBe("Explicación");
      expect(result.value.options[0].text).toBe("A");
      expect(result.value.options[0].feedback).toBeNull();
    }
  });

  it("rejects a question without a correct option", () => {
    const result = validateQuestionDraft(
      draft([
        { text: "A", correct: false },
        { text: "B", correct: false },
      ]),
    );

    expect(result.ok).toBe(false);
  });

  it("rejects multiple correct options", () => {
    const result = validateQuestionDraft(
      draft([
        { text: "A", correct: true },
        { text: "B", correct: true },
      ]),
    );

    expect(result.ok).toBe(false);
  });

  it("rejects fewer than two options or more than six", () => {
    expect(validateQuestionDraft(draft([{ text: "A", correct: true }])).ok).toBe(false);
    expect(
      validateQuestionDraft(
        draft(
          Array.from({ length: 7 }, (_, index) => ({ text: `Opción ${index}`, correct: index === 0 })),
        ),
      ).ok,
    ).toBe(false);
  });

  it("rejects empty prompt, empty option text and overlong values", () => {
    expect(validateQuestionDraft(draft([{ text: "A", correct: true }], "   ")).ok).toBe(false);
    expect(validateQuestionDraft(draft([{ text: "A", correct: true }, { text: "   ", correct: false }])).ok).toBe(false);
    expect(
      validateQuestionDraft({
        prompt: "x".repeat(501),
        explanation: "",
        options: [
          { text: "A", correct: true },
          { text: "B", correct: false },
        ],
      }).ok,
    ).toBe(false);
    expect(
      validateQuestionDraft({
        prompt: "x",
        explanation: "x".repeat(2001),
        options: [
          { text: "A", correct: true },
          { text: "B", correct: false },
        ],
      }).ok,
    ).toBe(false);
  });
});