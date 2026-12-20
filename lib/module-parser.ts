import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

export type ParsedModule = {
  id: string;
  sourceId: string;
  title: string;
  summary: string;
  contentMarkdown: string;
  version: string;
  language: string;
};

const MODULES_DIR = path.join(process.cwd(), "docs", "Integrity_Academy_Normativa_MD");

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function getSection(content: string, name: string): string {
  const pattern = new RegExp(`^##\\s+${escapeRegExp(name)}\\s*$\\n([\\s\\S]*?)(?=^##\\s+|\\Z)`, "m");
  const match = content.match(pattern);
  return match ? match[1].trim() : "";
}

function getControlValues(content: string): Map<string, string> {
  const section = getSection(content, "Control documental");
  const values = new Map<string, string>();

  for (const line of section.split(/\r?\n/)) {
    const cells = line.split("|").slice(1, -1).map((cell) => cell.trim());
    if (cells.length < 2) continue;
    if (cells[0] === "Campo" || cells[0].startsWith("---")) continue;
    values.set(cells[0], cells[1] ?? "");
  }

  return values;
}

function deriveSourceId(fileName: string, control: Map<string, string>): string {
  const controlled = control.get("Identificador");
  if (controlled) return controlled;
  const number = path.basename(fileName, ".md").split("-")[0];
  return `IA-${number}`;
}

function toCanonicalId(sourceId: string): string {
  const match = sourceId.match(/IA-(\d{1,2})/i);
  if (!match) return sourceId;
  return `IA-MOD-${Number(match[1]).toString().padStart(2, "0")}`;
}

export async function parseModuleFiles(language: string = "es"): Promise<ParsedModule[]> {
  const dir = language === "es" ? MODULES_DIR : path.join(MODULES_DIR, language);

  let files: string[];
  try {
    files = await readdir(dir);
  } catch {
    return [];
  }

  files = files.filter(
    (file) => file.endsWith(".md") && /^\d{2}-/.test(file) && file !== "PLANTILLA_MODULO.md",
  );

  const parsed = await Promise.all(
    files.map(async (file) => {
      const contentMarkdown = await readFile(path.join(dir, file), "utf8");
      const control = getControlValues(contentMarkdown);
      const sourceId = deriveSourceId(file, control);
      const title =
        contentMarkdown.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? file.replace(/^\d{2}-/, "").replace(/\.md$/, "");
      const description = getSection(contentMarkdown, "Descripción");
      const version =
        control.get("Versión") ??
        contentMarkdown.match(/\*\*Versión:\*\*\s*(\S+)/)?.[1] ??
        "1.0";

      return {
        id: toCanonicalId(sourceId),
        sourceId,
        title,
        summary: description.slice(0, 400),
        contentMarkdown,
        version,
        language,
      };
    }),
  );

  return parsed.sort((a, b) => a.id.localeCompare(b.id));
}
