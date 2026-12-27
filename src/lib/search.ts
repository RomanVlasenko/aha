/** Lower-cases text and unifies apostrophes, which Ukrainian keyboards type in several ways. */
export function normalise(text: string): string {
  return text
    .toLocaleLowerCase()
    .replace(/[’ʼ‘`´]/g, "'")
    .replace(/\*\*/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** True when every word of the query appears somewhere in the already normalised text. */
export function matches(haystack: string, query: string): boolean {
  return normalise(query)
    .split(' ')
    .every((word) => haystack.includes(word));
}
