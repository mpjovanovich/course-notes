"""One-off dry run for the TOC migration (see auto_toc.md). Changes no content.

Usage, from the project root: python3 planning/toc_dry_run.py REPORT_PATH
"""

import glob
import re
import sys
from collections import Counter

MINIMUM_MATCH_RATIO = 0.7

FENCE = re.compile(r"^\s*(`{3,}|~{3,}(?![.#]))")
HEADING = re.compile(r"^\s{0,3}(#{1,6})\s+(.*?)\s*$")
LIST_ITEM = re.compile(r"^\s*(?:[-*+]|\d+\.)\s+")
ANCHOR_ITEM = re.compile(
    r"^\s*(?:[-*+]|\d+\.)\s+\[(?:[^\[\]]|\[[^\]]*\])*\]\(#[^\s]*\)\s*$"
)
ANCHOR_TARGET = re.compile(r"\]\(#([^\s]*?)\)(?=\s|$)")


def heading_id(text):
    """Mirrors dotmark's textToGitHubId."""
    return re.sub(r"[^\w\s-]+", "", text.lower(), flags=re.ASCII).replace(" ", "-")


def visible_lines(lines):
    """Blanks out fenced code and HTML comments; returns comment spans too."""
    visible, comments = [], []
    fence = comment_start = None
    for number, line in enumerate(lines):
        if fence:
            if line.strip().startswith(fence):
                fence = None
            visible.append(None)
            continue
        if comment_start is None:
            opening = FENCE.match(line)
            if opening:
                fence = opening[1]
                visible.append(None)
                continue
            if line.lstrip().startswith("<!--"):
                comment_start = number
        if comment_start is not None:
            if "-->" in line:
                comments.append((comment_start, number))
                comment_start = None
            visible.append(None)
            continue
        visible.append(line)
    if comment_start is not None:
        comments.append((comment_start, len(lines) - 1))
    return visible, comments


def unique_heading_ids(visible):
    ids = Counter()
    result = set()
    for line in visible:
        match = line is not None and HEADING.match(line)
        if match:
            base = heading_id(match[2])
            result.add(f"{base}-{ids[base]}" if ids[base] else base)
            ids[base] += 1
    return result


def find_wrapped_blocks(visible):
    blocks, number = [], 0
    while number < len(visible):
        line = visible[number]
        if line is not None and line.strip().startswith("~.toc"):
            end = number + 1
            while end < len(visible) and (visible[end] or "").strip() != "/~":
                end += 1
            blocks.append((number, min(end, len(visible) - 1), end < len(visible)))
            number = end
        number += 1
    return blocks


def find_lists(visible, excluded):
    """Runs of list lines, allowing blank lines between items."""
    lists, start, end, after_blank = [], None, None, False
    for number, line in enumerate(visible + [None]):
        usable = line is not None and number not in excluded
        if usable and LIST_ITEM.match(line):
            start = number if start is None else start
            end, after_blank = number, False
        elif start is None:
            continue
        elif usable and not line.strip():
            after_blank = True
        elif usable and not HEADING.match(line) and (
            line.startswith((" ", "\t")) or not after_blank
        ):
            end = number
        else:
            lists.append((start, end))
            start, after_blank = None, False
    return lists


def match_problems(text_lines, heading_ids):
    targets = [t for line in text_lines for t in ANCHOR_TARGET.findall(line)]
    if not targets:
        return ["no in-page links"], []
    unmatched = [t for t in targets if t not in heading_ids]
    ratio = 1 - len(unmatched) / len(targets)
    problems = []
    if ratio < MINIMUM_MATCH_RATIO:
        problems.append(f"only {ratio:.0%} of targets match headings")
    return problems, unmatched


def examine(path):
    with open(path, encoding="utf-8") as file:
        lines = file.read().split("\n")
    visible, comments = visible_lines(lines)
    heading_ids = unique_heading_ids(visible)
    candidates, notes = [], []

    def add(kind, start, end, problems, unmatched):
        candidates.append(
            dict(kind=kind, start=start, end=end, problems=problems,
                 unmatched=unmatched, text=lines[start : end + 1])
        )

    excluded = set()
    for start, end, closed in find_wrapped_blocks(visible):
        excluded.update(range(start, end + 1))
        inner = [l for l in lines[start + 1 : end] if l.strip()]
        problems, unmatched = match_problems(inner, heading_ids)
        if not closed:
            problems.append("block is never closed")
        if any(HEADING.match(l) for l in inner):
            problems.append("heading inside the block")
        if any(not ANCHOR_ITEM.match(l) and not HEADING.match(l) for l in inner):
            problems.append("other text inside the block")
        add("wrapped", start, end, problems, unmatched)

    for start, end in find_lists(visible, excluded):
        items = [l for l in lines[start : end + 1] if l.strip()]
        anchors = [l for l in items if ANCHOR_ITEM.match(l)]
        if not anchors:
            if any("](#" in l for l in items):
                notes.append((start, end, "list mentions in-page links in other text"))
            continue
        problems, unmatched = match_problems(items, heading_ids)
        if len(anchors) != len(items):
            problems.append("list mixes in-page links with other text")
        add("plain", start, end, problems, unmatched)

    for start, end in comments:
        if any("](#" in l for l in lines[start : end + 1]):
            add("commented", start, end, ["commented out"], [])

    if len(candidates) > 1:
        for candidate in candidates:
            candidate["problems"].append("more than one candidate in file")
    return candidates, notes, lines


def main(report_path):
    safe, flagged = [], []
    kinds, files_without = Counter(), 0
    for path in sorted(glob.glob("content/**/*.md", recursive=True)):
        candidates, notes, lines = examine(path)
        if not candidates and not notes:
            files_without += 1
        for c in candidates:
            kinds[c["kind"]] += 1
            (flagged if c["problems"] else safe).append((path, c))
        for start, end, reason in notes:
            flagged.append((path, dict(kind="note", start=start, end=end,
                                       problems=[reason], unmatched=[],
                                       text=lines[start : end + 1])))

    def describe(path, c):
        out = [f"=== {path}:{c['start'] + 1}-{c['end'] + 1} [{c['kind']}]"]
        if c["problems"]:
            out.append("flags: " + "; ".join(c["problems"]))
        if c["unmatched"]:
            out.append("targets without a heading: " + ", ".join(c["unmatched"]))
        return "\n".join(out + ["    " + line for line in c["text"]]) + "\n"

    with open(report_path, "w", encoding="utf-8") as report:
        for title, group in (("FLAGGED", flagged), ("SAFE TO REMOVE", safe)):
            report.write(f"##### {title} ({len(group)})\n\n")
            report.writelines(describe(p, c) + "\n" for p, c in group)

    print("candidates by kind:", dict(kinds))
    print("files with no candidate:", files_without)
    print("safe:", len(safe), dict(Counter(c["kind"] for _, c in safe)))
    print("safe but with stale targets:", sum(bool(c["unmatched"]) for _, c in safe))
    print("flagged:", len(flagged), "in", len({p for p, _ in flagged}), "files")
    for path, c in flagged:
        print(f"  {path}:{c['start'] + 1}-{c['end'] + 1} [{c['kind']}] "
              + "; ".join(c["problems"]))


if __name__ == "__main__":
    main(sys.argv[1])
