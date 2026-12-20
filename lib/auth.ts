import { redirect } from "next/navigation";
import { getSessionUser, type AuthUser } from "@/lib/session";

export async function requireUser(): Promise<AuthUser> {
  const user = await getSessionUser();

  if (!user) redirect("/login");
  if (user.status !== "ACTIVE") redirect("/login?error=account");

  return user;
}

export async function requireRoles(allowed: string[]): Promise<AuthUser> {
  const user = await requireUser();

  const permitted = user.roles.some((role) => allowed.includes(role));
  if (!permitted) redirect("/?error=forbidden");

  return user;
}