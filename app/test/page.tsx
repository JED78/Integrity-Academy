import type { Metadata } from "next";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { TestSection } from "@/components/test-section";
import type { QuizQuestion } from "@/components/quiz-runner";
import { TEST_QUESTION_ORDER } from "@/lib/questions";

export const metadata: Metadata = {
  title: "Test y práctica | Integrity Academy",
};

type QuestionRow = {
  id: string;
  prompt: string;
  explanation: string | null;
  order: number;
  options: { id: string; text: string; isCorrect: boolean; feedback: string | null }[];
};

type ModuleRow = {
  id: string;
  title: string;
  publishedVersion: { questions: QuestionRow[] } | null;
};

function toQuestion(question: QuestionRow, revealAnswers: boolean): QuizQuestion {
  return {
    id: question.id,
    prompt: question.prompt,
    explanation: question.explanation,
    options: question.options.map((option) => ({
      id: option.id,
      text: option.text,
      ...(revealAnswers ? { isCorrect: option.isCorrect } : {}),
      ...(revealAnswers && option.feedback ? { feedback: option.feedback } : {}),
    })),
  };
}

export default async function TestPage() {
  await requireUser();

  const modules = (await prisma.module.findMany({
    where: { archivedAt: null, publishedVersionId: { not: null } },
    orderBy: { order: "asc" },
    select: {
      id: true,
      title: true,
      publishedVersion: {
        select: {
          questions: {
            orderBy: { order: "asc" },
            select: {
              id: true,
              prompt: true,
              explanation: true,
              order: true,
              options: {
                orderBy: { order: "asc" },
                select: { id: true, text: true, isCorrect: true, feedback: true },
              },
            },
          },
        },
      },
    },
  })) as ModuleRow[];

  const practiceQuestions: QuizQuestion[] = [];
  const testQuestions: QuizQuestion[] = [];
  const coverage = modules.map((module) => {
    const questions = module.publishedVersion?.questions ?? [];
    questions.forEach((question) => practiceQuestions.push(toQuestion(question, true)));
    const testQuestion = questions.find((question) => question.order === TEST_QUESTION_ORDER);
    if (testQuestion) testQuestions.push(toQuestion(testQuestion, false));

    return {
      id: module.id,
      title: module.title,
      questionCount: questions.length,
    };
  });

  return (
    <div className="content">
      <h1>Test y práctica</h1>
      <p className="muted">
        Practica con las preguntas de los 20 módulos y realiza el test de una pregunta por módulo. El test se
        registra y se calcula con el umbral del 70%.
      </p>

      <TestSection
        practiceQuestions={practiceQuestions}
        testQuestions={testQuestions}
        modules={coverage}
      />
    </div>
  );
}