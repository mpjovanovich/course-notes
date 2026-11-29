# Presentation Mode: Implementation Plan

Behavior is defined in [presentation_mode.md](presentation_mode.md). This plan
covers build order. Each step is proposed, built, checked, and committed before
the next begins. Behavior is tried out by hand as it is built.

## Decisions

| Question                                                         | Answer                                    |
| ---------------------------------------------------------------- | ----------------------------------------- |
| Does a heading with no content of its own share the next screen? | Yes                                       |
| How is the mode entered?                                         | A "Present" button; keyboard shortcut TBD |
| Which headings start a screen?                                   | H1, H2, and H3                            |
| Do Page Up and Page Down (presentation remotes) change screens?  | No, only the left and right arrows        |
| What feedback shows that the mode is on?                         | A control bar while presenting (step 4b)  |

## Design notes

- All logic lives in `assets/scripts/presentation_mode.js`.
- Screens are lists of existing top-level elements in `.content-wrapper`. The
  script doesn't move or wrap them, so current styles keep matching.
- The TOC and its toggle button are excluded from screens.
- Content before the first heading belongs to the first screen.
- Visibility is controlled by CSS classes, so leaving the mode restores the page.

## Checking a step

No unit tests. Build and preview, in this order:

    npm run build && node dist/compile_all.js && npm run build:sass

Then open pages in a browser. Suggested pages:

- `DBMS110/sql_joins.html`: tables, code, and a focus box
- `INFM109/xaas.html`: headings inside focus boxes
- `SDEV120/intro_to_propositional_logic.html`: repeated headings
- `SDEV264/layouts_alignment.html`: images
- A course `index.html`: long lists of links

## Steps

### 1. Focus mode prototype (done)

- Group top-level elements into screens, applying the empty-heading rule.
- A toggle shows only the screen being read; toggling again restores the page in
  place.

Done when a grouping rule is chosen.

### 2. Move between screens (done)

- Left and right arrows change screens, with no animation, starting at the top.
- Do nothing past the first or last screen.
- Up and down arrows scroll as usual.

Done when you can walk through a whole page and back using only the keyboard.

### 3. Keep the URL and links in step (done)

- Update the URL hash on each screen change, without adding history entries.
- TOC and in-page links open the screen containing their target, including deeper
  headings and repeat clicks on the same link. A TOC selection closes the TOC
  panel.
- Opening or reloading a URL with a hash, then entering the mode, starts there.

Done when every TOC link on the suggested pages opens the right screen.

### 4. Refine

Make the mode visible and easy to leave, each as its own small change:

- 4a. "Present" button as the only way in, replacing the `f` key (done).
- 4b. Control bar while presenting: mode label, previous and next buttons, screen
  counter, and exit. `Esc` also exits. Add space so the bar doesn't cover
  content. The bar replaces the button's "Exit" state (done).
- 4c. Screen reader announcements for mode and screen changes (done; not yet
  tried with a screen reader).

Then:

- Fix problems found while using it. Done so far: a smaller, faded control bar
  in the bottom-right corner.
- Deploy with `./deploy.sh full`, since a partial deploy rebuilds only changed
  content.
- Decide whether spotlight mode is still worth building.

### 4.5 (done)

We seem to have lost the "Home" link in the TOC that jumps to the course home page. This is necessary, so it needs added back in.

### 5. Spotlight mode (optional)

- 5a. Dim other screens' content and scroll the current one to the top, reusing
  the same navigation.
- 5b. Add bottom padding so the last screen can reach the top.
- 5c. Add a way to switch styles, so they can be compared. Choose the key then.

Done when both styles work from the same controls and one is chosen as default.

## Not planned yet

Manual breaks, breadcrumb, pinning, and larger text. Highlighting the current
screen in the TOC is another candidate.
