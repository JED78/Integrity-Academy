"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { findAvailableModule } from "@/lib/modules";
import { prisma } from "@/lib/prisma";

export async function trackModuleView(moduleId: string): Promise<void> {
  const user = await requireUser();

  try {
    const module = await findAvailableModule(user.id, moduleId);
    if (!module) return;

    await prisma.learningProgress.upsert({
      where: { userId_moduleId: { userId: user.id, moduleId } },
      update: {
        status: "in_progress",
      },
      create: {
        userId: user.id,
        moduleId,
        versionId: module.publishedVersionId,
        status: "in_progress",
        startedAt: new Date(),
        completionPercentage: 0,
      },
    });
  } catch {
    // La progresión no debe impedir leer el contenido.
  }
}

export async function completeModule(moduleId: string): Promise<{ ok: boolean; message?: string }> {
  const user = await requireUser();

  try {
    const module = await findAvailableModule(user.id, moduleId);
    if (!module) return { ok: false, message: "moduleNotAvailable" };

    await prisma.learningProgress.upsert({
      where: { userId_moduleId: { userId: user.id, moduleId } },
      update: {
        completionPercentage: 100,
        status: "completed",
        completedAt: new Date(),
        versionId: module.publishedVersionId,
      },
      create: {
        userId: user.id,
        moduleId,
        versionId: module.publishedVersionId,
        completionPercentage: 100,
        status: "completed",
        startedAt: new Date(),
        completedAt: new Date(),
      },
    });

    revalidatePath("/");
    revalidatePath("/modules");
    return { ok: true };
  } catch {
    return { ok: false, message: "error" };
  }
}