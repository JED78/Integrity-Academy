"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { prisma } from "@/lib/prisma";
import { verifyPassword } from "@/lib/password";
import { createSession, destroySession, getSessionUser } from "@/lib/session";
import { audit } from "@/lib/audit";
import { clearLoginAttempts, isLoginRateLimited } from "@/lib/rateLimit";

function safeNext(value: string | undefined): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return "/";
  return value;
}

export async function loginAction(formData: FormData): Promise<void> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const next = safeNext(String(formData.get("next") ?? "/"));

  const headersList = await headers();
  const ip = headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const key = `${email}:${ip}`;

  if (isLoginRateLimited(key)) redirect("/login?error=locked");

  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || !verifyPassword(password, user.passwordHash) || user.status !== "ACTIVE") {
    audit(null, "auth.login_failed", "user", user?.id, { email });
    redirect("/login?error=invalid");
  }

  clearLoginAttempts(key);
  await createSession(user.id);
  await audit(user.id, "auth.login", "user", user.id);

  redirect(next);
}

export async function logoutAction(): Promise<void> {
  const user = await getSessionUser();
  if (user) await audit(user.id, "auth.logout", "user", user.id);
  await destroySession();
  redirect("/login");
}