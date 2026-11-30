# Visual Polish

Status: draft. Values below are starting points to try, not decisions.

## Goal

Make the site look finished while keeping it easy to read, both on the large display in
class and when students study from it.

## Constraints

- Style changes only: no Markdown edits and no new dependencies.
- Text must stay readable on a large mounted display.
- Presentation mode must keep working.

## Current type sizes

`scss/main.scss` changes the root size by window width, and most sizes scale with
it.

| Text            | 576px and narrower | 577–992px | 993px and wider |
| --------------- | ------------------ | --------- | --------------- |
| Root            | 14px               | 16px      | 24px            |
| Body            | 17.5px             | 20px      | 30px            |
| H1              | 31.5px             | 36px      | 54px            |
| Table cells     | 21px               | 24px      | 36px            |
| Figure captions | 21px               | 24px      | 36px            |

The comment on `$font-size-base` says 18px, which is out of date.

## 1. Narrow the reading column (skipped)

**Skipped:** a narrower column conflicts with the presentational nature of the
notes. The details below are kept for reference.

**Now:** the column grows to 1320px. On wide screens a line of body text holds
roughly 85–90 characters. Common guidance is about 45–80.

**Change:**

- Limit paragraphs and lists to about 75 characters.
- Let tables, code blocks, figures, and focus boxes use a wider column.
- Keep headings aligned with the text below them.

**Decided:** the large wide-screen text is there for presenting on a large, wide
mounted display (not a projector). Applying it only in presentation mode, with
smaller text for studying, is a possible separate change.

**Done when:** text lines stay within the limit on wide screens, wide content
isn't squeezed, and headings, text, and blocks share a consistent left edge.

## 2. Simplify heading styles (done)

**Before:** H2 had a grey band, H3 a thick top rule, and every heading had `5rem`
of space above it.

**Change:**

- Show rank mainly through size and weight.
- Headings use Arimo; body text and tables stay in Roboto.
- H1: keep the solid teal bar (decided).
- H2: regular weight, 1.3 times body size, on a full-width grey band, so section
  starts stand out while scrolling.
- H3: bold, 1.2 times body size, with a `3px` light grey rule above, except
  directly after an H2.
- H4–H6: bold at body size.
- Space above: `2.5rem` for H2 and `1.5rem` for H3 and below.
- Space below H2: `2rem`.
- H2–H6 text lines up with the left edge of body paragraphs.

**Done when:** the three levels are distinct at a glance, including in
presentation mode where an H2 and H3 share a screen.

## 3. Tighten table and caption sizing (done)

**Before:** table cells and captions were larger than body text, cells had `3rem`
side padding, and many tables spilled past their container.

**Change:**

- Table cells and headers: body size, with tighter line spacing.
- Cell padding: `0.5rem` by `1rem`. `mathTable` keeps its own padding, with a
  smaller minimum column width.
- Table margins: `1.5rem`, with the left edge aligned with the text. Inside focus
  boxes there is no side margin.
- A table that can't fit even after wrapping scrolls sideways, at any width.
- Captions: slightly smaller than body text.
- Removed the duplicated `img` rule.

**Check:** the table variations (`hideHeaderRow`, `firstColLabels`,
`lastColResult`, `lastRowResult`, `mathTable`) still look right.

**Done when:** typical tables fit the column without crowding, and no caption or
cell is larger than body text.

## 4. Restyle focus boxes as callouts (skipped)

**Skipped:** the callout style was tried and discarded, so focus boxes stay as
they are. The details below are kept for reference.

**Now:** all five types share a `3px` teal border and a filled title bar. Only the
icon and title tell them apart.

**Change:** a light tinted background, a left accent bar, and a colored title
with the existing icon.

| Type      | Class      | Color (decided) |
| --------- | ---------- | --------------- |
| Demo      | `.demo`    | Purple          |
| Example   | `.example` | Teal            |
| Exercise  | `.exercise`| Green           |
| Look Out! | `.lookout` | Amber           |
| Side Note | `.note`    | Grey            |

- Keep the icon and title, so type never depends on color alone.
- Text and titles need a contrast ratio of at least 4.5:1.
- Tints must remain visible on the mounted display.
- Tables and code inside a box must stay legible against the tint.

**Files:** `scss/main.scss`. `assets/scripts/focus_content.js` already adds the
titles and shouldn't need changes.

**Done when:** each type is recognizable at a glance, including boxes that also
use table classes.

## 5. Stop link text shifting on hover (done)

**Before:** links turned bold on hover. Bold text is wider, so the line could
reflow and the pointer could end up off the link.

**Change:** a faint underline at all times, since links are otherwise marked only
by color. It turns solid and thicker on hover and keyboard focus.

**Check:** TOC links and the course home link keep their own styles.

**Done when:** hovering moves no text, and links are easy to spot.

## Suggested order

| Order | Item          | Why                                      |
| ----- | ------------- | ---------------------------------------- |
| 1     | Links         | Smallest change                          |
| 2     | Headings      | Most visible                             |
| 3     | Column width  | Skipped                                  |
| 4     | Tables        | Uses the current column width            |
| 5     | Focus boxes   | Skipped                                  |

Each is a separate change, checked and committed before the next.

## Checking a change

    npm run build:sass

Compare before and after at a wide and a narrow window, and in presentation mode.
Suggested pages:

- `DBMS110/sql_joins.html`: headings, tables, code, and a focus box
- `INFM109/xaas.html`: headings inside focus boxes
- `SDEV264/layouts_alignment.html`: images
- A course `index.html`: many links
- A page using `mathTable`, and one with figure captions
