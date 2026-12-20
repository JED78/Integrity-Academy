import type { PrismaClient } from "@prisma/client";
import { MODULE_QUESTIONS } from "./content/questions";
import { MODULE_QUESTIONS_EN } from "./content/questions.en";

export async function seedQuestionsForVersion(
  prisma: PrismaClient,
  moduleId: string,
  moduleVersionId: string,
  language: string = "es",
): Promise<number> {
  const questions =
    language === "en"
      ? MODULE_QUESTIONS_EN.filter((question) => question.moduleId === moduleId)
      : MODULE_QUESTIONS.filter((question) => question.moduleId === moduleId);

  await prisma.question.deleteMany({ where: { moduleVersionId } });

  for (const [index, question] of questions.entries()) {
    await prisma.question.create({
      data: {
        moduleVersionId,
        type: "single_choice",
        prompt: question.prompt,
        explanation: question.explanation,
        order: index + 1,
        options: {
          create: question.options.map((option, optionIndex) => ({
            text: option.text,
            isCorrect: option.correct,
            feedback: option.feedback ?? null,
            order: optionIndex,
          })),
        },
      },
    });
  }

  return questions.length;
}
