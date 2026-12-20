export const PASS_THRESHOLD = 70;
export const TEST_QUESTION_ORDER = 1;

export type QuizOptionForEvaluation = {
  id: string;
  isCorrect: boolean;
};

export type QuizQuestionForEvaluation = {
  id: string;
  options: QuizOptionForEvaluation[];
};

export type QuizReviewItem = {
  questionId: string;
  selectedOptionId: string | null;
  correctOptionId: string | null;
  isCorrect: boolean;
};

export type QuizEvaluation = {
  correct: number;
  total: number;
  score: number;
  passed: boolean;
  review: QuizReviewItem[];
};

export function evaluateQuiz(
  questions: readonly QuizQuestionForEvaluation[],
  answers: Record<string, string>,
): QuizEvaluation {
  let correct = 0;

  const review = questions.map((question) => {
    const selectedOptionId = answers[question.id] ?? null;
    const selected = question.options.find((option) => option.id === selectedOptionId);
    const correctOption = question.options.find((option) => option.isCorrect);
    const isCorrect = Boolean(selected && correctOption && selected.id === correctOption.id);

    if (isCorrect) correct += 1;

    return {
      questionId: question.id,
      selectedOptionId,
      correctOptionId: correctOption?.id ?? null,
      isCorrect,
    };
  });

  const total = questions.length;
  const score = total === 0 ? 0 : (correct / total) * 100;

  return {
    correct,
    total,
    score,
    passed: total > 0 && score >= PASS_THRESHOLD,
    review,
  };
}