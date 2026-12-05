/**
 * Marks placeholder copy ("for placement only"). Returns the text unchanged.
 * npm run fpo lists every fpo() call in src/content in docs/FPO.md, so wrap any
 * copy that still needs real text: fpo('Over 10 years of experience').
 */
export function fpo<T extends string>(text: T): T {
  return text;
}
