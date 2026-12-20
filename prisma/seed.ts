import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../lib/password";
import { parseModuleFiles } from "../lib/module-parser";
import { seedQuestionsForVersion } from "../lib/questions-seed";

const prisma = new PrismaClient();

const DEMO_USERS = [
  { email: "admin@integrity.local", displayName: "Administrador", roles: ["ADMIN"] },
  { email: "editor@integrity.local", displayName: "Content Editor", roles: ["EDITOR"] },
  { email: "reviewer@integrity.local", displayName: "Reviewer", roles: ["REVIEWER"] },
  { email: "student@integrity.local", displayName: "Demo Student", roles: ["STUDENT"] },
] as const;

async function main() {
  const password = process.env.SEED_PASSWORD;
  if (!password || password.length < 12) {
    throw new Error("Define SEED_PASSWORD with at least 12 characters before running the seed.");
  }

  for (const name of ["ADMIN", "EDITOR", "REVIEWER", "STUDENT"] as const) {
    await prisma.role.upsert({ where: { name }, update: {}, create: { name } });
  }

  const users: Record<string, { id: string; roles: string[] }> = {};

  for (const entry of DEMO_USERS) {
    const existing = await prisma.user.findUnique({ where: { email: entry.email } });
    const user = await prisma.user.upsert({
      where: { email: entry.email },
      update: {
        displayName: entry.displayName,
        passwordHash: hashPassword(password),
        status: "ACTIVE",
      },
      create: {
        email: entry.email,
        displayName: entry.displayName,
        passwordHash: hashPassword(password),
        status: "ACTIVE",
      },
    });

    await prisma.userRole.deleteMany({ where: { userId: user.id } });
    for (const role of entry.roles) {
      const roleRecord = await prisma.role.findUniqueOrThrow({ where: { name: role as "ADMIN" | "EDITOR" | "REVIEWER" | "STUDENT" } });
      await prisma.userRole.create({ data: { userId: user.id, roleId: roleRecord.id } });
    }

    users[entry.email] = { id: user.id, roles: [...entry.roles] };
  }

  await prisma.module.deleteMany({ where: { id: { startsWith: "IA-MOD-" } } });
  await prisma.moduleVersion.deleteMany({ where: {} });

  const languages = ["es", "en"] as const;
  const authorId = users["editor@integrity.local"].id;
  let imported = 0;

  const versionNumberByLanguage: Record<string, number> = { es: 1, en: 2 };

  for (const language of languages) {
    const modules = await parseModuleFiles(language);
    if (modules.length === 0) throw new Error(`No Markdown modules found for language "${language}".`);

    for (const [index, entry] of modules.entries()) {
      const module = await prisma.module.upsert({
        where: { id: entry.id },
        update: {
          title: entry.title,
          summary: entry.summary || null,
          order: index + 1,
          language,
        },
        create: {
          id: entry.id,
          title: entry.title,
          summary: entry.summary || null,
          order: index + 1,
          language,
        },
      });

      const versionNumber = versionNumberByLanguage[language];
      const version = await prisma.moduleVersion.create({
        data: {
          moduleId: module.id,
          versionNumber,
          language,
          contentMarkdown: entry.contentMarkdown,
          status: "DRAFT",
          authorId,
          sourceReferences: `Initial import from Markdown (${language}).`,
          changeNotes: `Initial import from Markdown. Pending review and approval.`,
        },
      });

      await prisma.module.update({
        where: { id: module.id },
        data: { currentVersionId: version.id },
      });

      await seedQuestionsForVersion(prisma, module.id, version.id, language);

      imported += 1;
    }
  }

  await prisma.auditEvent.create({
    data: {
      action: "content.seed_import",
      resourceType: "module",
      resourceId: "bilingual_seed",
      metadata: JSON.stringify({ imported, languages: ["es", "en"] }),
    },
  });

  console.log(`Seed completed: ${imported} modules imported as drafts per language (es + en).`);
  console.log("Demo accounts (same password):");
  for (const entry of DEMO_USERS) console.log(`  ${entry.email}`);
  console.log("Change passwords before any real environment.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
