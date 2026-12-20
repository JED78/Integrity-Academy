"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireRoles } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { audit } from "@/lib/audit";
import { validateQuestionDraft } from "@/lib/questions-editor";

const EDITORS = ["ADMIN", "EDITOR"];

type OptionInput = {
  text: string;
  feedback: string | null;
  correct: boolean;
};

type QuestionInput = {
  prompt: string;
  explanation: string;
  options: OptionInput[];
};

function redirectTo(moduleId: string, params: Record<string, string>): never {
  const search = new URLSearchParams(params);
  redirect(`/admin/questions?${search.toString()}`);
}

function parseOption(raw: unknown): OptionInput | null {
  if (!raw || typeof raw !== "object") return null;

  const option = raw as { text?: unknown; feedback?: unknown; correct?: unknown };
  if (typeof option.text !== "string" || typeof option.correct !== "boolean") return null;
  if (option.feedback !== undefined && typeof option.feedback !== "string") return null;

  return {
    text: option.text,
    feedback: option.feedback ?? null,
    correct: option.correct,
  };
}

function readQuestionInput(formData: FormData): QuestionInput | null {
  const rawOptions = String(formData.get("options") ?? "");

  try {
    const parsed: unknown = JSON.parse(rawOptions);
    if (!Array.isArray(parsed)) return null;

    const options = parsed.map(parseOption);
    if (options.some((option) => option === null)) return null;

    return {
      prompt: String(formData.get("prompt") ?? ""),
      explanation: String(formData.get("explanation") ?? ""),
      options: options as OptionInput[],
    };
  } catch {
    return null;
  }
}

async function getDraftVersion(moduleId: string, versionId: string): Promise<string | null> {
  const module = await prisma.module.findUnique({
    where: { id: moduleId },
    select: { id: true, currentVersion: { select: { id: true, status: true } } },
  });
  const currentVersion = module?.currentVersion;

  if (!module || !currentVersion) return null;
  if (currentVersion.id !== versionId || currentVersion.status !== "DRAFT") return null;

  return module.id;
}

export async function updateDraftQuestionAction(formData: FormData): Promise<void> {
  const user = await requireRoles(EDITORS);
  const moduleId = String(formData.get("moduleId") ?? "");
  const versionId = String(formData.get("versionId") ?? "");
  const questionId = String(formData.get("questionId") ?? "");
  const input = readQuestionInput(formData);

  if (!moduleId || !versionId || !questionId || !input) {
    redirectTo(moduleId || "?", { error: "invalid" });
  }

  const draft = validateQuestionDraft(input);
  if (!draft.ok) redirectTo(moduleId, { error: "invalid" });

  const resolvedModuleId = await getDraftVersion(moduleId, versionId);
  if (!resolvedModuleId) redirectTo(moduleId, { error: "notDraft" });

  const question = await prisma.question.findUnique({
    where: { id: questionId },
    select: { id: true, moduleVersionId: true },
  });

  if (!question || question.moduleVersionId !== versionId) {
    redirectTo(moduleId, { error: "notFound" });
  }

  await prisma.$transaction([
    prisma.question.update({
      where: { id: questionId },
      data: {
        prompt: draft.value.prompt,
        explanation: draft.value.explanation || null,
      },
    }),
    prisma.answerOption.deleteMany({ where: { questionId } }),
    prisma.answerOption.createMany({
      data: draft.value.options.map((option, index) => ({
        questionId,
        text: option.text,
        feedback: option.feedback,
        isCorrect: option.correct,
        order: index,
      })),
    }),
  ]);

  await audit(user.id, "question.update", "question", questionId, { moduleId: resolvedModuleId, versionId });
  revalidatePath("/admin/questions");
  revalidatePath("/test");
  redirect(`/admin/questions?moduleId=${encodeURIComponent(moduleId)}&updated=1`);
}

export async function createDraftQuestionAction(formData: FormData): Promise<void> {
  const user = await requireRoles(EDITORS);
  const moduleId = String(formData.get("moduleId") ?? "");
  const versionId = String(formData.get("versionId") ?? "");
  const input = readQuestionInput(formData);

  if (!moduleId || !versionId || !input) {
    redirectTo(moduleId || "?", { error: "invalid" });
  }

  const draft = validateQuestionDraft(input);
  if (!draft.ok) redirectTo(moduleId, { error: "invalid" });

  const resolvedModuleId = await getDraftVersion(moduleId, versionId);
  if (!resolvedModuleId) redirectTo(moduleId, { error: "notDraft" });

  const orders = await prisma.question.findMany({
    where: { moduleVersionId: versionId },
    select: { order: true },
  });
  const hasOrderOne = orders.some((order) => order.order === 1);
  const nextOrder = hasOrderOne ? Math.max(...orders.map((order) => order.order)) + 1 : 1;

  const question = await prisma.question.create({
    data: {
      moduleVersionId: versionId,
      type: "single_choice",
      prompt: draft.value.prompt,
      explanation: draft.value.explanation || null,
      order: nextOrder,
      options: {
        create: draft.value.options.map((option, index) => ({
          text: option.text,
          feedback: option.feedback,
          isCorrect: option.correct,
          order: index,
        })),
      },
    },
    select: { id: true },
  });

  await audit(user.id, "question.create", "question", question.id, { moduleId: resolvedModuleId, versionId });
  revalidatePath("/admin/questions");
  revalidatePath("/test");
  redirect(`/admin/questions?moduleId=${encodeURIComponent(moduleId)}&created=1`);
}