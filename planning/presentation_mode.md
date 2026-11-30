# Presentation Mode

Status: draft

## Problem

Projecting a scrolling page in class causes two problems that slides avoid:

- Eyestrain from scrolling, including scrolling back to earlier items.
- Weak focus: unrelated content stays visible, and students can't easily tell
  when the instructor has moved to the next topic.

## Goals

- Make the current concept, and each change of concept, obvious.
- Keep the web page as the single source of truth.
- Require no Markdown edits.

Non-goals: slides, handouts, and new dependencies.

## Shared behavior

- The default view is the normal scrolling page.
- An icon button with hover text ("Present") enters presentation mode. It sits
  in the bottom-right corner, styled like the control bar, and is hidden on
  phone-sized screens. A keyboard shortcut for activation is TBD.
- While presenting, a small, faded bar in the bottom-right corner replaces that
  button. It shows the presentation icon (hover text "Presentation mode"),
  previous and next buttons, a screen counter, and an exit button. It turns solid
  on hover or keyboard focus.
- The exit button or `Esc` leaves the mode, keeping the current place.
- Screen readers are told when the mode turns on or off, and the number and title
  of each new screen.
- A new section starts at each top-level H1, H2, or H3. Headings inside wrappers
  don't start sections, so focus boxes stay intact.
- The TOC is not part of any section.
- Left and right arrows move between sections, with no scroll animation.
- Up and down arrows scroll as usual. Page Up and Page Down don't change
  sections.
- A heading with no content of its own shares a screen with the deeper heading
  that follows it.
- The URL hash tracks the current section. TOC and in-page links open the
  section that contains their target, including H4 and deeper headings.
- Keys are ignored while typing in a form field or holding a modifier key.

## Display styles

Both use the same section navigation.

### Focus mode (build first)

- Only the current section is shown, starting at the top, with a small gap above
  it.
- Long sections scroll and stop at their own end.

### Spotlight mode (later, for comparison)

- The whole page stays; other sections are dimmed.
- Changing sections scrolls the current one to the top.
- The page needs bottom padding so the last section can reach the top.
- First version: only keys and links move the highlight, not manual scrolling.

## Implementation sketch

- New script: `assets/scripts/presentation_mode.js`
- Styles: `scss/main.scss`
- Script tag: `src/parseUtility.ts`
- Rough size: 80 lines for focus mode, about 120 with spotlight (estimates).

## Later ideas

- Manual section breaks for sections that are too long.
- A breadcrumb, such as "SQL Joins › Inner Joins".
- Pinning a table or code block. Look-back is usually within the same section,
  so this isn't needed at first.
- Larger text while presenting.
- Keeping keyboard focus when the "Present" button or control bar is hidden, or
  an arrow button becomes disabled.

## Open questions

- Which keyboard shortcut toggles the mode? TBD. A single character is too easy
  to press by accident (WCAG 2.1.4); `Alt+Shift+P` was suggested.
