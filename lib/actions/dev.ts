"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/password";
import { createSession } from "@/lib/session";
import { audit } from "@/lib/audit";
import { isDevAdminLoginEnabled } from "@/lib/dev-auth";

const DEV_EMAIL = "admin@hotmail.com";
const DEV_PASSWORD = "1234";

export async function devAutoAdminAction(): Promise<void> {
  if (!isDevAdminLoginEnabled()) redirect("/login?error=dev");

  const role = await prisma.role.findUnique({ where: { name: "ADMIN" } });
  if (!role) redirect("/login?error=invalid");

  const existing = await prisma.user.findUnique({
    where: { email: DEV_EMAIL },
    include: { roles: { include: { role: true } } },
  });

  if (existing && existing.status !== "ACTIVE") redirect("/login?error=account");
  if (existing && !existing.roles.some((entry) => entry.role.name === "ADMIN")) {
    redirect("/login?error=forbidden");
  }

  const user = existing
    ? existing
    : await prisma.user.create({
        data: {
          email: DEV_EMAIL,
          displayName: "Administrador de pruebas",
          passwordHash: hashPassword(DEV_PASSWORD),
          status: "ACTIVE",
          roles: { create: [{ roleId: role.id }] },
        },
      });

  await createSession(user.id);
  await audit(user.id, "auth.dev_login", "user", user.id, { email: DEV_EMAIL });
  redirect("/");
}