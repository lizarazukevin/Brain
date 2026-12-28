/** Average adult silent reading rate for English non-fiction (Brysbaert, 2019). */
const WORDS_PER_MINUTE = 238;

export function readingMinutes(words: number) {
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}
