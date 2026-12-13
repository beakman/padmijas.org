/*
 * The headings inside the pages of Directus. Their levels, 1 to 6, become the
 * tags below the h1 of the page, without gaps: the biggest level of a text is
 * always an h2, even when its author only used small headings.
 * */
const TAGS = ["h2", "h3", "h4"] as const;
export type HeadingTag = (typeof TAGS)[number];

/** `levels` are the levels of all the headings of the text */
export function getHeadingTag(level: number, levels: number[]): HeadingTag {
  const biggerLevels = new Set(levels.filter((other) => other < level));
  return TAGS[Math.min(biggerLevels.size, TAGS.length - 1)];
}
