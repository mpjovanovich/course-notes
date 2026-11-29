const HANDWRITTEN_TOC_REGEX = /<div[^>]*\sclass="(?:[^"]*\s)?toc(?:\s[^"]*)?"/;
// Some pages have a handwritten TOC as a plain list without the toc wrapper.
const UNWRAPPED_TOC_REGEX = /<ul>\s*<li>\s*<a\s+href="#/;
const TOC_HEADING_REGEX = /<h([1-3])\s+id="([^"]*)"\s*>([\s\S]*?)<\/h\1\s*>/g;

type Heading = { level: number; id: string; label: string };
type TocEntry = Heading & { children: TocEntry[] };

export function addTableOfContents(html: string): string {
  // Temporary: pages keep a handwritten TOC until it is removed from the content.
  if (HANDWRITTEN_TOC_REGEX.test(html) || UNWRAPPED_TOC_REGEX.test(html)) {
    return html;
  }

  const headings = findHeadings(html);
  if (headings.length === 0) {
    return html;
  }

  return `<div class="toc">${renderList(nestByLevel(headings))}</div>\n${html}`;
}

function findHeadings(html: string): Heading[] {
  return Array.from(
    html.matchAll(TOC_HEADING_REGEX),
    ([, level, id, content]) => ({
      level: Number(level),
      id,
      // Links can't nest inside a TOC link, so only code formatting is kept.
      label: content.replace(/<(?!\/?code>)[^>]*>/g, "").trim(),
    })
  );
}

// A heading nests under the nearest earlier heading of a higher rank, so pages
// that skip a level or start below H1 don't produce empty list items.
function nestByLevel(headings: Heading[]): TocEntry[] {
  const topEntries: TocEntry[] = [];
  const ancestors: TocEntry[] = [];

  for (const heading of headings) {
    const entry: TocEntry = { ...heading, children: [] };
    while (ancestors.length && ancestors.at(-1)!.level >= entry.level) {
      ancestors.pop();
    }
    (ancestors.at(-1)?.children ?? topEntries).push(entry);
    ancestors.push(entry);
  }

  return topEntries;
}

function renderList(entries: TocEntry[]): string {
  const items = entries.map(({ id, label, children }) => {
    const childList = children.length ? renderList(children) : "";
    return `<li><a href="#${id}">${label}</a>${childList}</li>`;
  });
  return `<ul>${items.join("")}</ul>`;
}
