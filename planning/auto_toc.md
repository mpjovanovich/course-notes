# Automatic Table of Contents

Status: generation built; migration pending

## Goal

Build each page's table of contents (TOC) from its headings, so it never has to
be written or updated by hand.

## Current state

- The compiler generates a TOC for pages without a handwritten one.
- Handwritten TOCs take two forms: `~.toc` blocks (205 files) and plain lists of
  in-page links without a wrapper (66 files). Plain lists aren't always at the
  top of the file.
- A temporary check in `src/tocUtility.ts` skips generation for either form. It
  treats any list that starts with an in-page link as a TOC.
- `assets/scripts/table_of_contents.js` turns the `.toc` element into a slide-out
  panel and adds a "Home" link to its first list.

## Behavior

- The compiler generates the TOC at build time.
- It uses the markup `<div class="toc">` containing nested `<ul>`, which the
  existing script and styles expect.
- It lists H1 through H3, nested by level.
- Headings inside wrappers are included.
- A page with no listed headings gets no TOC.
- Repeated heading IDs get a numeric suffix (`example`, `example-1`,
  `example-2`). The first keeps its ID, so existing links still work.
- Headings are plain text, except code keywords in backticks, which show as
  inline code in both the heading and the TOC (dotmark 1.0.4 or later).

## Decisions

- No per-page opt-out or depth setting for now; add one later if needed.
- Headings never contain links, so there's no special handling for them.

## Migration

- Remove both forms of handwritten TOC.
- Remove the temporary check in the same change.
- Before removing a plain list, confirm that it is a TOC and not page content.
- Check by hand:
  - `content/SDEV120/syntax_expressions.md` has a heading inside its TOC block.
  - `content/SDEV264/layouts_alignment.md` has a commented-out TOC.
- Deploy with `./deploy.sh full`. A partial deploy rebuilds only changed content.

## Done when

- Every page with H1–H3 headings has exactly one TOC that matches them.
- Every TOC link reaches its own heading.
- No handwritten TOCs remain in the content.
