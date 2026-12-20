import { prisma } from "@/lib/prisma";

export async function audit(
  actorId: string | null,
  action: string,
  resourceType: string,
  resourceId?: string,
  metadata?: unknown,
): Promise<void> {
  await prisma.auditEvent.create({
    data: {
      actorId: actorId ?? null,
      action,
      resourceType,
      resourceId: resourceId ?? null,
      metadata: metadata ? JSON.stringify(metadata) : null,
    },
  });
}