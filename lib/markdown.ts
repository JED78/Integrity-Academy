import MarkdownIt from "markdown-it";
import sanitizeHtml from "sanitize-html";

export type TocEntry = {
  level: number;
  text: string;
  id: string;
};

function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function createRenderer() {
  const md = new MarkdownIt({ html: false, linkify: true, breaks: false });
  const counts = new Map<string, number>();

  md.renderer.rules.heading_open = (tokens, index) => {
    const token = tokens[index];
    const level = token.markup.length;
    const next = tokens[index + 1];
    const baseId = slugify(next ? next.content : "");
    const seen = counts.get(baseId) ?? 0;
    counts.set(baseId, seen + 1);
    const id = seen === 0 ? baseId : `${baseId}-${seen + 1}`;

    return `<h${level} id="${id}">`;
  };

  return md;
}

export function renderMarkdown(source: string): string {
  const md = createRenderer();
  const rawHtml = md.render(source);

  return sanitizeHtml(rawHtml, {
    allowedTags: [
      "p", "br", "strong", "em", "del", "ul", "ol", "li", "blockquote",
      "code", "pre", "h1", "h2", "h3", "h4", "h5", "h6", "a",
      "table", "thead", "tbody", "tr", "th", "td", "hr",
    ],
    allowedAttributes: {
      a: ["href", "title", "rel", "target"],
      "*": ["id"],
      code: ["class"],
      th: ["scope"],
      td: ["rowspan", "colspan"],
    },
    allowedSchemes: ["http", "https", "mailto"],
    disallowedTagsMode: "discard",
    transformTags: {
      a: (_tagName, attribs) => ({
        tagName: "a",
        attribs: {
          ...attribs,
          rel: "noopener noreferrer nofollow",
          target: "_blank",
        },
      }),
    },
  });
}

export function extractToc(source: string): TocEntry[] {
  const entries: TocEntry[] = [];
  const counts = new Map<string, number>();

  for (const line of source.split(/\r?\n/)) {
    const match = line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (!match) continue;

    const level = match[1].length;
    const text = match[2].replace(/[*_`]/g, "").trim();
    const baseId = slugify(text);
    const seen = counts.get(baseId) ?? 0;
    counts.set(baseId, seen + 1);
    const id = seen === 0 ? baseId : `${baseId}-${seen + 1}`;

    entries.push({ level, text, id });
  }

  return entries;
}