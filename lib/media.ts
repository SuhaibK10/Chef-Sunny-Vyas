// Small helpers that are safe in both server and client components.

/**
 * YouTube keeps three full-HD vertical frames of every Short: oar1, oar2 (its usual cover) and oar3.
 * List a Short here to use a different frame wherever it appears on the site.
 */
const COVER_FRAME: Record<string, "oar1" | "oar3"> = {
  "4_XFSxZYNRo": "oar1", // Marichi Annam: the usual cover catches Sunnyy mid-word
};

/** Vertical 9:16 cover of a Short (his thumbnails already carry the Devanagari title). */
export const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/${COVER_FRAME[id] ?? "oar2"}.jpg`;
/** 4:3 thumbnail, used for search and share metadata. */
export const thumbWide = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const shortUrl = (id: string) => `https://www.youtube.com/shorts/${id}`;
export const embedUrl = (id: string) =>
  `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0&modestbranding=1`;

/** 45911 → "45.9K", 13600000 → "13.6M" */
export function formatViews(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}K`;
  return String(n);
}
