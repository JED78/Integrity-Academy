"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PASS_THRESHOLD, TEST_QUESTION_ORDER, evaluateQuiz } from "@/lib/questions";

export type TestReviewItem = {
  questionId: string;
  selectedOptionId: string | null;
  correctOptionId: string | null;
  isCorrect: boolean;
};

export type TestSubmitResult =
  | {
      ok: true;
      attemptId: string;
      total: number;
      correct: number;
      score: number;
      passed: boolean;
      review: TestReviewItem[];
    }
  | { ok: false; message: "incomplete" | "noQuestions" | "invalidAnswers" };

export async function submitTestAction(formData: FormData): Promise<TestSubmitResult> {
  const user = await requireUser();

  let answers: Record<string, string>;
  try {
    const parsed: unknown = JSON.parse(String(formData.get("answers") ?? ""));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("invalid answers");
    }
    answers = parsed as Record<string, string>;
    if (Object.values(answers).some((optionId) => typeof optionId !== "string")) {
      return { ok: false, message: "invalidAnswers" };
    }
  } catch {
    return { ok: false, message: "invalidAnswers" };
  }

  const modules = await prisma.module.findMany({
    where: { archivedAt: null, publishedVersionId: { not: null } },
    orderBy: { order: "asc" },
    select: {
      publishedVersion: {
        select: {
          questions: {
            where: { order: TEST_QUESTION_ORDER },
            orderBy: { order: "asc" },
            select: { id: true, options: { select: { id: true, isCorrect: true } } },
          },
        },
      },
    },
  });

  const questions = modules.flatMap((module) =>
    module.publishedVersion?.questions.map((question) => ({
      id: question.id,
      options: question.options,
    })) ?? [],
  );

  if (questions.length === 0) return { ok: false, message: "noQuestions" };
  if (questions.some((question) => !answers[question.id])) {
    return { ok: false, message: "incomplete" };
  }

  const evaluation = evaluateQuiz(questions, answers);

  const attempt = await prisma.testAttempt.create({
    data: {
      userId: user.id,
      mode: "test",
      totalQuestions: evaluation.total,
      correctAnswers: evaluation.correct,
      score: evaluation.score,
      passed: evaluation.passed,
      answers,
      submittedAt: new Date(),
    },
  });

  revalidatePath("/test");
  revalidatePath("/");

  return {
    ok: true,
    attemptId: attempt.id,
    total: evaluation.total,
    correct: evaluation.correct,
    score: evaluation.score,
    passed: evaluation.passed,
    review: evaluation.review,
  };
}