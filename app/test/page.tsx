import type { Metadata } from "next";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getLocale, translate } from "@/lib/i18n";
import { TestSection } from "@/components/test-section";
import type { QuizQuestion, QuizTranslations } from "@/components/quiz-runner";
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

type TestTranslations = QuizTranslations & {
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
  noQuestions: string;
  coverage: string;
  coverageIntro: string;
  practiceQuestions: string;
  testQuestion: string;
  back: string;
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
  const locale = await getLocale();
  const t = (key: string) => translate(locale, key);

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

  const translations: TestTranslations = {
    practice: t("test.practice"),
    practiceIntro: t("test.practiceIntro"),
    practiceLabel: t("test.practiceLabel"),
    practiceCount: t("test.practiceCount"),
    practiceFeedback: t("test.practiceFeedback"),
    practiceReview: t("test.practiceReview"),
    practiceNotRecorded: t("test.practiceNotRecorded"),
    startPractice: t("test.startPractice"),
    testLabel: t("test.testLabel"),
    testCount: t("test.testCount"),
    testNoFeedback: t("test.testNoFeedback"),
    testRecorded: t("test.testRecorded"),
    testThreshold: t("test.testThreshold"),
    startTest: t("test.startTest"),
    noQuestions: t("test.noQuestions"),
    coverage: t("test.coverage"),
    coverageIntro: t("test.coverageIntro"),
    practiceQuestions: t("test.practiceQuestions"),
    testQuestion: t("test.testQuestion"),
    noQuestionsAvailable: t("test.noQuestionsAvailable"),
    noQuestionsLoaded: t("test.noQuestionsLoaded"),
    back: t("test.back"),
    practiceResult: t("test.practiceResult"),
    scoreCorrect: (correct, total) => t("test.scoreCorrect").replace("{correct}", String(correct)).replace("{total}", String(total)),
    repeatPractice: t("test.repeatPractice"),
    backToTest: t("test.backToTest"),
    practiceReviewTitle: t("test.practiceReviewTitle"),
    question: (n, prompt) => t("test.question").replace("{n}", String(n)).replace("{prompt}", prompt),
    yourAnswer: (text) => t("test.yourAnswer").replace("{text}", text),
    noAnswer: t("test.noAnswer"),
    correctAnswer: (text) => t("test.correctAnswer").replace("{text}", text),
    explanation: (explanation) => t("test.explanation").replace("{explanation}", explanation),
    completedPassed: t("test.completedPassed"),
    completedFailed: t("test.completedFailed"),
    threshold70: t("test.threshold70"),
    repeatTest: t("test.repeatTest"),
    testReviewTitle: t("test.testReviewTitle"),
    testError: t("test.testError"),
    retry: t("test.retry"),
    practiceMode: t("test.practiceMode"),
    testMode: t("test.testMode"),
    questionOf: (n, total) => t("test.questionOf").replace("{n}", String(n)).replace("{total}", String(total)),
    immediateFeedback: t("test.immediateFeedback"),
    noScoreUntilFinish: t("test.noScoreUntilFinish"),
    quizProgress: t("test.quizProgress"),
    correct: t("test.correct"),
    incorrect: t("test.incorrect"),
    correctAnswerShort: t("test.correctAnswerShort"),
    reviewExplanation: t("test.reviewExplanation"),
    selectOption: t("test.selectOption"),
    exit: t("test.exit"),
    next: t("test.next"),
    finishPractice: t("test.finishPractice"),
    finishTest: t("test.finishTest"),
    registering: t("test.registering"),
    incomplete: t("test.incomplete"),
    invalidAnswers: t("test.invalidAnswers"),
    genericError: t("test.genericError"),
  };

  return (
    <div className="content">
      <h1>{t("test.title")}</h1>
      <p className="muted">{t("test.intro")}</p>

      <TestSection
        practiceQuestions={practiceQuestions}
        testQuestions={testQuestions}
        modules={coverage}
        translations={translations}
      />
    </div>
  );
}