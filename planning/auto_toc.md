# Automatic Table of Contents

Status: draft

## Goal

Build each page's table of contents (TOC) from its headings, so it never has to
be written or updated by hand.

## Current state

- 205 Markdown files have a handwritten `~.toc` block; 85 have none.
- `assets/scripts/table_of_contents.js` turns the `.toc` element into a slide-out
  panel and adds a "Home" link to its first list.
- dotmark builds heading IDs from heading text alone. 28 files have repeated
  headings, so their IDs collide and links reach only the first.

## Proposed behavior

- The compiler generates the TOC at build time.
- It keeps the current markup (`<div class="toc">` containing nested `<ul>`), so
  the existing script and styles keep working.
- It lists H1 through H3, nested by level (decided).
- Headings inside wrappers are included.
- A page with no listed headings gets no TOC.
- Repeated IDs get a numeric suffix (`example`, `example-1`, `example-2`). The
  first keeps its ID, so existing links still work.
- IDs are fixed in this project's compiler, after dotmark runs.

## Migration

- Remove all handwritten `~.toc` blocks in the same change, so no page gets two.
- `content/SDEV120/syntax_expressions.md` has a heading inside its TOC block;
  check it by hand.
- Deploy with `./deploy.sh full`. A partial deploy rebuilds only changed content.

## Done when

- Every page with headings has a TOC that matches them.
- Every TOC link reaches its own heading.
- No `~.toc` blocks remain in the content.

## Open questions

- Do any pages need to opt out, or change the depth, through frontmatter?
  - Yes, I believe there are some pages that have frontmatter telling them to not generate a TOC.
- Do any handwritten TOCs omit headings or use custom labels worth keeping?
  - No, this was previously using a VS Code extension to generate the TOC. Some of the current behavior may have had to do with that.
- dotmark inserts heading text without parsing inline Markdown. Does any heading rely on formatting that should be fixed at the same time?
  - Not sure what this is asking.
