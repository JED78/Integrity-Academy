"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireRoles } from "@/lib/auth";
import { audit } from "@/lib/audit";
import { hashPassword } from "@/lib/password";

const CONTENT_EDITORS = ["ADMIN", "EDITOR"];
const REVIEWERS = ["ADMIN", "REVIEWER"];
const ADMIN_ONLY = ["ADMIN"];
const ROLES = ["ADMIN", "EDITOR", "REVIEWER", "STUDENT"] as const;

type Role = (typeof ROLES)[number];

function asRoles(values: string[]): Role[] {
  const valid = values.filter((value): value is Role => ROLES.includes(value as Role));
  return Array.from(new Set(valid));
}

export async function createModuleAction(formData: FormData): Promise<void> {
  const user = await requireRoles(CONTENT_EDITORS);
  const title = String(formData.get("title") ?? "").trim();

  if (!title) redirect("/admin/modules?error=title");

  const nextOrder = (await prisma.module.aggregate({ _max: { order: true } }))._max.order ?? 0;
  const lastModule = await prisma.module.findFirst({
    where: { id: { startsWith: "IA-MOD-" } },
    orderBy: { id: "desc" },
    select: { id: true },
  });
  const lastNumber = lastModule ? Number(lastModule.id.replace("IA-MOD-", "")) : 0;
  const moduleId = `IA-MOD-${String(lastNumber + 1).padStart(2, "0")}`;

  const module = await prisma.module.create({
    data: {
      id: moduleId,
      title,
      order: nextOrder + 1,
    },
  });

  const version = await prisma.moduleVersion.create({
    data: {
      moduleId: module.id,
      versionNumber: 1,
      contentMarkdown: "",
      status: "DRAFT",
      authorId: user.id,
      changeNotes: "Módulo nuevo pendiente de contenido.",
    },
  });

  await prisma.module.update({
    where: { id: module.id },
    data: { currentVersionId: version.id },
  });

  await audit(user.id, "module.create", "module", module.id);
  redirect(`/admin/modules/${module.id}`);
}

export async function saveModuleDraftAction(formData: FormData): Promise<void> {
  const user = await requireRoles(CONTENT_EDITORS);
  const moduleId = String(formData.get("moduleId") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const summary = String(formData.get("summary") ?? "").trim() || null;
  const order = Number(Number(formData.get("order") ?? 0));
  const content = String(formData.get("contentMarkdown") ?? "");
  const changeNotes = String(formData.get("changeNotes") ?? "").trim() || null;

  if (!moduleId || !title) redirect("/admin/modules?error=title");

  const module = await prisma.module.findUnique({
    where: { id: moduleId },
    include: { currentVersion: true },
  });

  if (!module) redirect("/admin/modules?error=notFound");

  if (module.currentVersion && module.currentVersion.status !== "DRAFT") {
    const nextVersion = await prisma.moduleVersion.create({
      data: {
        moduleId,
        versionNumber: module.currentVersion.versionNumber + 1,
        contentMarkdown: content,
        status: "DRAFT",
        authorId: user.id,
        changeNotes: changeNotes ?? "Nuevo borrador a partir de una versión en revisión o publicada.",
      },
    });

    await prisma.module.update({
      where: { id: moduleId },
      data: {
        title,
        summary,
        order: Number.isFinite(order) ? order : module.order,
        currentVersionId: nextVersion.id,
      },
    });
  } else {
    await prisma.moduleVersion.update({
      where: { id: module.currentVersion!.id },
      data: {
        contentMarkdown: content,
        changeNotes,
      },
    });
    await prisma.module.update({
      where: { id: moduleId },
      data: {
        title,
        summary,
        order: Number.isFinite(order) ? order : module.order,
      },
    });
  }

  await audit(user.id, "module.save_draft", "module", moduleId, { hasContent: content.length > 0 });
  redirect(`/admin/modules/${moduleId}?saved=1`);
}

export async function submitModuleReviewAction(formData: FormData): Promise<void> {
  const user = await requireRoles(CONTENT_EDITORS);
  const moduleId = String(formData.get("moduleId") ?? "");

  const module = await prisma.module.findUnique({
    where: { id: moduleId },
    include: { currentVersion: true },
  });

  if (!module?.currentVersion) redirect("/admin/modules?error=notFound");
  if (module.currentVersion.status !== "DRAFT" || !module.currentVersion.contentMarkdown.trim()) {
    redirect(`/admin/modules/${moduleId}?error=notReady`);
  }

  await prisma.moduleVersion.update({
    where: { id: module.currentVersion.id },
    data: { status: "IN_REVIEW", submittedAt: new Date(), reviewNotes: null },
  });

  await audit(user.id, "module.submit_review", "module", moduleId, { versionId: module.currentVersion.id });
  redirect("/admin/review?submitted=1");
}

export async function archiveModuleAction(formData: FormData): Promise<void> {
  const user = await requireRoles(ADMIN_ONLY);
  const moduleId = String(formData.get("moduleId") ?? "");

  await prisma.module.update({
    where: { id: moduleId },
    data: { archivedAt: new Date() },
  });

  await audit(user.id, "module.archive", "module", moduleId);
  redirect("/admin/modules?archived=1");
}

export async function assignModuleAction(formData: FormData): Promise<void> {
  const user = await requireRoles(ADMIN_ONLY);
  const moduleId = String(formData.get("moduleId") ?? "");
  const userId = String(formData.get("userId") ?? "");

  if (!moduleId || !userId) redirect(`/admin/modules/${moduleId || "?"}?error=invalid`);

  const [module, target] = await Promise.all([
    prisma.module.findUnique({ where: { id: moduleId }, select: { id: true } }),
    prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, status: true },
    }),
  ]);

  if (!module) redirect("/admin/modules?error=notFound");
  if (!target || target.status !== "ACTIVE") redirect(`/admin/modules/${moduleId}?error=inactive`);

  try {
    await prisma.assignment.create({ data: { userId, moduleId } });
  } catch {
    redirect(`/admin/modules/${moduleId}?error=assigned`);
  }

  await audit(user.id, "module.assign", "module", moduleId, { userId: target.id, email: target.email });
  redirect(`/admin/modules/${moduleId}?assigned=1`);
}

export async function unassignModuleAction(formData: FormData): Promise<void> {
  const user = await requireRoles(ADMIN_ONLY);
  const moduleId = String(formData.get("moduleId") ?? "");
  const userId = String(formData.get("userId") ?? "");

  if (!moduleId || !userId) redirect(`/admin/modules/${moduleId || "?"}?error=invalid`);

  const assignment = await prisma.assignment.findUnique({
    where: { userId_moduleId: { userId, moduleId } },
    include: { user: { select: { id: true, email: true } } },
  });

  if (!assignment) redirect(`/admin/modules/${moduleId}?error=notAssigned`);

  await prisma.assignment.delete({ where: { userId_moduleId: { userId, moduleId } } });
  await audit(user.id, "module.unassign", "module", moduleId, { userId: assignment.user.id, email: assignment.user.email });
  redirect(`/admin/modules/${moduleId}?unassigned=1`);
}

export async function publishVersionAction(formData: FormData): Promise<void> {
  const user = await requireRoles(ADMIN_ONLY);
  const versionId = String(formData.get("versionId") ?? "");

  const version = await prisma.moduleVersion.findUnique({
    where: { id: versionId },
    include: { module: { include: { currentVersion: true } } },
  });

  if (!version || version.status !== "APPROVED") redirect("/admin/review?error=state");
  if (version.module.currentVersionId !== version.id) redirect("/admin/review?error=stale");

  await prisma.$transaction([
    prisma.moduleVersion.update({
      where: { id: versionId },
      data: { status: "PUBLISHED", publishedAt: new Date() },
    }),
    prisma.module.update({
      where: { id: version.moduleId },
      data: { publishedVersionId: version.id },
    }),
  ]);

  await audit(user.id, "version.publish", "moduleVersion", versionId, { moduleId: version.moduleId });
  redirect("/admin/review?published=1");
}

export async function bulkPublishAllAction(): Promise<void> {
  const user = await requireRoles(ADMIN_ONLY);

  const modules = await prisma.module.findMany({
    where: { archivedAt: null },
    orderBy: { order: "asc" },
    include: { currentVersion: true },
  });

  let published = 0;
  let skipped = 0;
  let failed = 0;

  for (const module of modules) {
    let version = module.currentVersion;

    if (!version) {
      skipped++;
      continue;
    }

    try {
      if (version.status === "DRAFT") {
        if (!version.contentMarkdown.trim()) {
          skipped++;
          continue;
        }

        version = await prisma.moduleVersion.update({
          where: { id: version.id },
          data: { status: "IN_REVIEW", submittedAt: new Date(), reviewNotes: null },
        });
        await audit(user.id, "module.submit_review", "module", module.id, { versionId: version.id, bulk: true });
      }

      if (version.status === "IN_REVIEW") {
        if (version.authorId === user.id) {
          skipped++;
          continue;
        }

        version = await prisma.moduleVersion.update({
          where: { id: version.id },
          data: {
            status: "APPROVED",
            reviewerId: user.id,
            approverId: user.id,
            reviewedAt: new Date(),
            approvedAt: new Date(),
            reviewNotes: "Aprobación masiva por administrador.",
          },
        });
        await audit(user.id, "version.approve", "moduleVersion", version.id, { moduleId: module.id, bulk: true });
      }

      if (version.status === "APPROVED") {
        if (module.currentVersionId !== version.id) {
          skipped++;
          continue;
        }

        await prisma.$transaction([
          prisma.moduleVersion.update({
            where: { id: version.id },
            data: { status: "PUBLISHED", publishedAt: new Date() },
          }),
          prisma.module.update({
            where: { id: module.id },
            data: { publishedVersionId: version.id },
          }),
        ]);
        await audit(user.id, "version.publish", "moduleVersion", version.id, { moduleId: module.id, bulk: true });
        published++;
        continue;
      }

      skipped++;
    } catch {
      failed++;
    }
  }

  redirect(`/admin/review?bulk=1&published=${published}&skipped=${skipped}&failed=${failed}`);
}

export async function reviewVersionAction(formData: FormData): Promise<void> {
  const user = await requireRoles(REVIEWERS);
  const versionId = String(formData.get("versionId") ?? "");
  const decision = String(formData.get("decision") ?? "");
  const notes = String(formData.get("reviewNotes") ?? "").trim();

  const version = await prisma.moduleVersion.findUnique({ where: { id: versionId } });

  if (!version || version.status !== "IN_REVIEW") redirect("/admin/review?error=state");
  if (version.authorId === user.id) redirect("/admin/review?error=selfApproval");
  if (decision !== "APPROVE" && !notes) redirect("/admin/review?error=notes");

  if (decision === "APPROVE") {
    await prisma.moduleVersion.update({
      where: { id: versionId },
      data: {
        status: "APPROVED",
        reviewerId: user.id,
        approverId: user.id,
        reviewedAt: new Date(),
        approvedAt: new Date(),
        reviewNotes: notes || null,
      },
    });
  } else if (decision === "REJECT") {
    await prisma.moduleVersion.update({
      where: { id: versionId },
      data: {
        status: "REJECTED",
        reviewerId: user.id,
        reviewedAt: new Date(),
        reviewNotes: notes,
      },
    });
  } else {
    await prisma.moduleVersion.update({
      where: { id: versionId },
      data: {
        status: "CHANGES_REQUESTED",
        reviewerId: user.id,
        reviewedAt: new Date(),
        reviewNotes: notes,
      },
    });
  }

  const action = decision === "APPROVE" ? "version.approve" : decision === "REJECT" ? "version.reject" : "version.request_changes";
  await audit(user.id, action, "moduleVersion", versionId, { moduleId: version.moduleId });

  redirect(`/admin/review?${decision === "APPROVE" ? "approved=1" : decision === "REJECT" ? "rejected=1" : "changes=1"}`);
}

export async function createUserAction(formData: FormData): Promise<void> {
  const user = await requireRoles(ADMIN_ONLY);
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const displayName = String(formData.get("displayName") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const roles = asRoles(formData.getAll("roles").map((value) => String(value)));

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || displayName.length < 2 || password.length < 12 || roles.length === 0) {
    redirect("/admin/users?error=invalid");
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) redirect("/admin/users?error=exists");

  const created = await prisma.user.create({
    data: {
      email,
      displayName,
      passwordHash: hashPassword(password),
      roles: { create: roles.map((role) => ({ role: { connect: { name: role } } })) },
    },
  });

  await audit(user.id, "user.create", "user", created.id, { email, roles });
  redirect("/admin/users?created=1");
}

export async function updateUserRolesAction(formData: FormData): Promise<void> {
  const user = await requireRoles(ADMIN_ONLY);
  const userId = String(formData.get("userId") ?? "");
  const roles = asRoles(formData.getAll("roles").map((value) => String(value)));

  if (userId === user.id) redirect("/admin/users?error=self");
  if (roles.length === 0) redirect("/admin/users?error=invalid");

  const target = await prisma.user.findUnique({ where: { id: userId } });
  if (!target) redirect("/admin/users?error=notFound");

  const roleRecords = await prisma.role.findMany({ where: { name: { in: roles } } });

  await prisma.$transaction([
    prisma.userRole.deleteMany({ where: { userId } }),
    ...roleRecords.map((role) =>
      prisma.userRole.create({ data: { userId, roleId: role.id } }),
    ),
  ]);

  await audit(user.id, "user.roles", "user", userId, { roles });
  redirect("/admin/users?updated=1");
}

export async function toggleUserStatusAction(formData: FormData): Promise<void> {
  const user = await requireRoles(ADMIN_ONLY);
  const userId = String(formData.get("userId") ?? "");
  const nextStatus = String(formData.get("status") ?? "");

  if (userId === user.id) redirect("/admin/users?error=self");
  if (nextStatus !== "ACTIVE" && nextStatus !== "DISABLED") redirect("/admin/users?error=invalid");

  await prisma.$transaction([
    prisma.user.update({
      where: { id: userId },
      data: { status: nextStatus },
    }),
    prisma.session.deleteMany({ where: { userId } }),
  ]);

  await audit(user.id, "user.status", "user", userId, { status: nextStatus });
  redirect("/admin/users?updated=1");
}