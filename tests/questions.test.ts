import { describe, expect, it } from "vitest";
import { MODULE_QUESTIONS } from "@/lib/content/questions";
import { PASS_THRESHOLD, evaluateQuiz } from "@/lib/questions";

describe("MODULE_QUESTIONS", () => {
  it("contains 60 questions across the 20 modules with 3 each", () => {
    expect(MODULE_QUESTIONS).toHaveLength(60);

    const counts = new Map<string, number>();
    for (const question of MODULE_QUESTIONS) {
      counts.set(question.moduleId, (counts.get(question.moduleId) ?? 0) + 1);
    }

    expect(counts.size).toBe(20);
    for (const count of counts.values()) expect(count).toBe(3);
  });

  it("has four options and exactly one correct answer per question", () => {
    for (const question of MODULE_QUESTIONS) {
      expect(question.options).toHaveLength(4);
      expect(question.options.filter((option) => option.correct)).toHaveLength(1);
      expect(question.prompt.trim().length).toBeGreaterThan(0);
      expect(question.explanation.trim().length).toBeGreaterThan(0);
    }
  });
});

describe("evaluateQuiz", () => {
  const questions = [
    {
      id: "q1",
      options: [
        { id: "a1", isCorrect: false },
        { id: "b1", isCorrect: true },
      ],
    },
    {
      id: "q2",
      options: [
        { id: "a2", isCorrect: true },
        { id: "b2", isCorrect: false },
      ],
    },
  ];

  it("calculates score and pass threshold", () => {
    const result = evaluateQuiz(questions, { q1: "b1", q2: "a2" });
    expect(result.correct).toBe(2);
    expect(result.total).toBe(2);
    expect(result.score).toBe(100);
    expect(result.passed).toBe(true);
  });

  it("marks incorrect answers and review entries", () => {
    const result = evaluateQuiz(questions, { q1: "a1", q2: "b2" });
    expect(result.correct).toBe(0);
    expect(result.score).toBe(0);
    expect(result.passed).toBe(false);
    expect(result.review).toEqual([
      { questionId: "q1", selectedOptionId: "a1", correctOptionId: "b1", isCorrect: false },
      { questionId: "q2", selectedOptionId: "b2", correctOptionId: "a2", isCorrect: false },
    ]);
  });

  it("handles partial answers without crashing", () => {
    const result = evaluateQuiz(questions, { q1: "b1" });
    expect(result.correct).toBe(1);
    expect(result.score).toBe(50);
    expect(result.passed).toBe(false);
    expect(result.review[1].selectedOptionId).toBeNull();
    expect(result.review[1].isCorrect).toBe(false);
  });

  it("returns a zero score for an empty question set", () => {
    const result = evaluateQuiz([], {});
    expect(result.total).toBe(0);
    expect(result.score).toBe(0);
    expect(result.passed).toBe(false);
  });

  it("uses the configured pass threshold", () => {
    expect(PASS_THRESHOLD).toBe(70);
    const threeQuestions = [
      { id: "a", options: [{ id: "a1", isCorrect: true }] },
      { id: "b", options: [{ id: "b1", isCorrect: true }] },
      { id: "c", options: [{ id: "c1", isCorrect: true }] },
    ];
    expect(evaluateQuiz(threeQuestions, { a: "a1", b: "b1", c: "c1" }).passed).toBe(true);
    expect(evaluateQuiz(threeQuestions, { a: "a1", b: "b1" }).passed).toBe(false);
  });
});