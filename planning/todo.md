# Todo

A whiteboard of proposed changes. Order is not final.

## Separate content from compiler

Rationale: compiler work and lecture edits have different histories and risks.
Previously too time-consuming; now likely feasible. Candidate to do first.

To decide:

- Two repositories, or clearer separation within this one?
- Which one publishes the site? Published URLs should not change.
- Keep content history when moving it?

Known coupling:

- `src/config.ts` and `src/parseUtility.ts` assume `content/` and `output/`
  paths, including page depth.
- `deploy.sh` finds changed files with `git diff` on `content/`, and publishes
  from the `site` branch of this repository.
- `.claude/` holds content-oriented tools (notes analyst, image insert).

## Automatic table of contents

Rationale: removes routine hand editing. See [auto_toc.md](auto_toc.md).

## Presentation mode

Rationale: less scrolling and clearer topic changes in class.
See [presentation_mode.md](presentation_mode.md).

## Visual polish

Rationale: the site works well but looks unfinished.

- Narrow the reading column.
- Simplify heading styles.
- Tighten table and caption sizing.
- Restyle focus boxes as callouts, one color per type.
- Stop link text shifting on hover.

## Smaller items

- Add test coverage, including presentation mode.
- `prettier` is imported by `src/parseUtility.ts` but not listed in `package.json`.
- Explore the possibility of extracting the notes presentation compiler application to its own npm application. This would allow better isolation of functionality and test coverage, and keep this repo focused on notes.
