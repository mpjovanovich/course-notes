"""One-off removal of handwritten TOCs (see auto_toc.md). Edits content files.

Usage, from the project root: python3 planning/toc_remove.py
"""

import glob
import sys
from collections import Counter

sys.dont_write_bytecode = True

from toc_dry_run import examine

# Commented-out lists stay: they are invisible and mixed with the author's notes.
REMOVABLE_KINDS = {"wrapped", "plain"}


def remove_range(lines, start, end):
    del lines[start : end + 1]
    # Avoid leaving a doubled blank line where the TOC was.
    if start == 0 or not lines[start - 1].strip():
        while start < len(lines) - 1 and not lines[start].strip():
            del lines[start]


def main():
    removed, changed_files = Counter(), 0
    for path in sorted(glob.glob("content/**/*.md", recursive=True)):
        candidates = [c for c in examine(path)[0] if c["kind"] in REMOVABLE_KINDS]
        if not candidates:
            continue
        # newline="" keeps each file's existing line endings.
        with open(path, encoding="utf-8", newline="") as file:
            lines = file.read().split("\n")
        for c in sorted(candidates, key=lambda c: c["start"], reverse=True):
            remove_range(lines, c["start"], c["end"])
            removed[c["kind"]] += 1
        with open(path, "w", encoding="utf-8", newline="") as file:
            file.write("\n".join(lines))
        changed_files += 1
    print("removed:", dict(removed), "from", changed_files, "files")


if __name__ == "__main__":
    main()
