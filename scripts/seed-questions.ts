import { PrismaClient } from "@prisma/client";
import { MODULE_QUESTIONS } from "../lib/content/questions";
import { seedQuestionsForVersion } from "../lib/questions-seed";

const prisma = new PrismaClient();

async function main() {
  const modules = await prisma.module.findMany({
    where: { archivedAt: null },
    orderBy: { order: "asc" },
    select: { id: true, publishedVersionId: true, currentVersionId: true },
  });

  let questions = 0;
  let updatedModules = 0;

  for (const module of modules) {
    const versionId = module.publishedVersionId ?? module.currentVersionId;
    if (!versionId) continue;

    questions += await seedQuestionsForVersion(prisma, module.id, versionId);
    updatedModules += 1;
  }

  console.log(
    `Preguntas cargadas: ${questions} en ${updatedModules} módulos (${MODULE_QUESTIONS.length} en el banco).`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });