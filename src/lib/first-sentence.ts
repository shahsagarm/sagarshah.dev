// Cuts a paragraph after its first sentence, so that sentence can wear its own
// colour. A full stop counts only before a space: "Next.js" does not end one.
export function cutFirstSentence<Link>(
  paragraph: readonly (string | Link)[],
): [(string | Link)[], (string | Link)[]] {
  for (const [index, segment] of paragraph.entries()) {
    const end = typeof segment === "string" ? segment.search(/[.!?]\s/) + 1 : 0;
    if (typeof segment !== "string" || end === 0) continue;
    return [
      [...paragraph.slice(0, index), segment.slice(0, end)],
      [segment.slice(end), ...paragraph.slice(index + 1)],
    ];
  }
  return [[...paragraph], []];
}
