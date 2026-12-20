import { describe, expect, it } from "vitest";
import { parseModuleFiles } from "../lib/module-parser";

describe("parseModuleFiles", () => {
  it("imports the 20 available modules with stable identifiers", async () => {
    const modules = await parseModuleFiles();

    expect(modules).toHaveLength(20);
    expect(modules.map((module) => module.id)).toEqual(
      Array.from({ length: 20 }, (_, index) => `IA-MOD-${String(index + 1).padStart(2, "0")}`),
    );
  });

  it("extracts title, summary and full markdown", async () => {
    const [first] = await parseModuleFiles();

    expect(first.title).toBe("Fundamentos de integridad");
    expect(first.summary.length).toBeGreaterThan(20);
    expect(first.contentMarkdown).toContain("## Caso práctico");
    expect(first.contentMarkdown).toContain("Control documental");
  });

  it("does not treat the template or readme as modules", async () => {
    const modules = await parseModuleFiles();

    expect(modules.some((module) => module.contentMarkdown.includes("[Nombre del módulo]"))).toBe(false);
    expect(modules.some((module) => module.id === "README")).toBe(false);
  });
});