const TOC_HEADING_REGEX = /<h([1-3])\s+id="([^"]*)"\s*>([\s\S]*?)<\/h\1\s*>/g;

type Heading = { level: number; id: string; label: string };
type TocEntry = Heading & { children: TocEntry[] };
export type CourseHomeLink = { label: string; href: string };

export function addTableOfContents(
  html: string,
  courseHome?: CourseHomeLink
): string {
  const headings = findHeadings(html);
  if (headings.length === 0) {
    return html;
  }

  const homeItem = courseHome
    ? `<li><a class="toc-home" href="${courseHome.href}">${courseHome.label}</a></li>`
    : "";
  const items = homeItem + renderItems(nestByLevel(headings));

  return `<div class="toc"><ul>${items}</ul></div>\n${html}`;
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

function renderItems(entries: TocEntry[]): string {
  const items = entries.map(({ id, label, children }) => {
    const childList = children.length
      ? `<ul>${renderItems(children)}</ul>`
      : "";
    return `<li><a href="#${id}">${label}</a>${childList}</li>`;
  });
  return items.join("");
}
