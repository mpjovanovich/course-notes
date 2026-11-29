const HEADING_ID_REGEX = /(<h[1-6]\s+id=")([^"]*)(")/g;

export function makeHeadingIdsUnique(html: string): string {
  const originalIds = new Set(
    Array.from(html.matchAll(HEADING_ID_REGEX), (match) => match[2])
  );
  const usedIds = new Set<string>();

  return html.replace(HEADING_ID_REGEX, (_, openingTag, id, closingQuote) => {
    let uniqueId = id;
    if (usedIds.has(id)) {
      let suffix = 1;
      // A suffixed ID must not take over an ID that a later heading owns,
      // or existing links to that heading would break.
      do {
        uniqueId = `${id}-${suffix++}`;
      } while (usedIds.has(uniqueId) || originalIds.has(uniqueId));
    }
    usedIds.add(uniqueId);
    return openingTag + uniqueId + closingQuote;
  });
}
