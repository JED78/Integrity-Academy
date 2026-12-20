import { describe, expect, it } from "vitest";
import { extractToc, renderMarkdown } from "../lib/markdown";

describe("renderMarkdown", () => {
  it("sanitizes scripts and active content", () => {
    const html = renderMarkdown('<script>alert("x")</script><p onclick="alert(1)">Hola</p>');

    expect(html).not.toContain("<script");
    expect(html).not.toContain("<p onclick");
    expect(html).toContain("&lt;script&gt;");
    expect(html).toContain("Hola");
  });

  it("adds stable heading ids", () => {
    const html = renderMarkdown("## Objetivo\n\nContenido.");

    expect(html).toContain('<h2 id="objetivo">')
  });
});

describe("extractToc", () => {
  it("extracts headings with matching ids", () => {
    const toc = extractToc("# Título\n\n## Objetivo\n\n### Detalle\n");

    expect(toc).toHaveLength(3);
    expect(toc[0].id).toBe("titulo");
    expect(toc[1].id).toBe("objetivo");
    expect(toc[2].id).toBe("detalle");
  });
});