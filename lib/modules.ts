import { prisma } from "@/lib/prisma";
import type { AuthUser } from "@/lib/session";

export type ModuleCard = {
  id: string;
  title: string;
  summary: string | null;
  order: number;
  publishedVersion: { id: string; versionNumber: number } | null;
  currentVersion: { id: string; status: string } | null;
};

export async function getVisibleModules(user: AuthUser): Promise<ModuleCard[]> {
  const assignments = await prisma.assignment.findMany({
    where: { userId: user.id },
    select: { moduleId: true },
  });

  const moduleIds = assignments.map((assignment) => assignment.moduleId);

  const modules = await prisma.module.findMany({
    where: {
      archivedAt: null,
      publishedVersionId: { not: null },
      ...(moduleIds.length > 0 ? { id: { in: moduleIds } } : {}),
    },
    orderBy: { order: "asc" },
    select: {
      id: true,
      title: true,
      summary: true,
      order: true,
      publishedVersion: { select: { id: true, versionNumber: true } },
      currentVersion: { select: { id: true, status: true } },
    },
  });

  return modules;
}

export async function findAvailableModule(
  userId: string,
  moduleId: string,
): Promise<{
  id: string;
  title: string;
  summary: string | null;
  order: number;
  publishedVersionId: string | null;
  currentVersionId: string | null;
} | null> {
  const assignments = await prisma.assignment.findMany({
    where: { userId },
    select: { moduleId: true },
  });
  const assignedIds = assignments.map((assignment) => assignment.moduleId);
  const restricted = assignedIds.length > 0;

  const module = await prisma.module.findFirst({
    where: {
      AND: [
        { id: moduleId },
        { archivedAt: null },
        { publishedVersionId: { not: null } },
        ...(restricted ? [{ id: { in: assignedIds } }] : []),
      ],
    },
    select: {
      id: true,
      title: true,
      summary: true,
      order: true,
      publishedVersionId: true,
      currentVersionId: true,
    },
  });

  return module;
}

export async function getProgressMap(
  userId: string,
): Promise<Record<string, { completionPercentage: number; status: string }>> {
  const progress = await prisma.learningProgress.findMany({
    where: { userId },
    select: { moduleId: true, completionPercentage: true, status: true },
  });

  return Object.fromEntries(
    progress.map((entry) => [
      entry.moduleId,
      { completionPercentage: entry.completionPercentage, status: entry.status },
    ]),
  );
}