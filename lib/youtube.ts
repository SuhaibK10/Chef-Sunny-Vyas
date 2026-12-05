import "server-only";
import { cacheLife } from "next/cache";
import { SHORTS_SEED, type ShortVideo } from "@/content/shorts";
import { RECIPES } from "@/content/recipes";
import { YT_CHANNEL_ID } from "@/lib/site";

const recipeByShort = new Map(RECIPES.map((r) => [r.shortId, r.slug]));

function cleanTitle(t: string) {
  return t
    .replace(/\|\s*Brown Chef India.*$/i, "")
    .replace(/#\S+/g, "")
    .replace(/\s*recipe\s*$/i, "")
    .replace(/\s+/g, " ")
    .trim();
}

function decodeXml(s: string) {
  return s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}

/** All uploads via the YouTube Data API (needs YOUTUBE_API_KEY). Up to 50 newest. */
async function fromApi(key: string): Promise<ShortVideo[]> {
  const uploads = "UU" + YT_CHANNEL_ID.slice(2); // uploads playlist = channel id with UC → UU
  const list = await fetch(
    `https://www.googleapis.com/youtube/v3/playlistItems?part=contentDetails&maxResults=50&playlistId=${uploads}&key=${key}`,
  );
  if (!list.ok) throw new Error(`YouTube playlistItems ${list.status}`);
  const ids: string[] = (await list.json()).items.map((i: { contentDetails: { videoId: string } }) => i.contentDetails.videoId);

  const vids = await fetch(`https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${ids.join(",")}&key=${key}`);
  if (!vids.ok) throw new Error(`YouTube videos ${vids.status}`);
  type V = { id: string; snippet: { title: string; publishedAt: string }; statistics: { viewCount?: string } };
  return ((await vids.json()).items as V[]).map((v) => ({
    id: v.id,
    title: cleanTitle(v.snippet.title),
    views: Number(v.statistics.viewCount ?? 0),
    published: v.snippet.publishedAt.slice(0, 10),
    recipe: recipeByShort.get(v.id),
  }));
}

/** Public RSS feed: latest 15 uploads, no key needed. */
async function fromRss(): Promise<ShortVideo[]> {
  const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${YT_CHANNEL_ID}`);
  if (!res.ok) throw new Error(`RSS ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => {
    const id = e.match(/<yt:videoId>([^<]+)/)?.[1] ?? "";
    return {
      id,
      title: cleanTitle(decodeXml(e.match(/<title>([^<]+)/)?.[1] ?? "")),
      views: Number(e.match(/views="(\d+)"/)?.[1] ?? 0),
      published: e.match(/<published>([^<]{10})/)?.[1],
      recipe: recipeByShort.get(id),
    };
  });
}

/**
 * Every Short, newest first: live data merged over the bundled snapshot.
 * Cached for about an hour, so one YouTube request serves every visitor. Never throws.
 */
export async function getShorts(): Promise<ShortVideo[]> {
  "use cache";
  cacheLife("hours");

  let live: ShortVideo[] = [];
  try {
    const key = process.env.YOUTUBE_API_KEY;
    live = key ? await fromApi(key) : await fromRss();
  } catch (err) {
    console.error("[youtube] falling back to bundled Shorts:", err);
  }

  const seed = new Map(SHORTS_SEED.map((s) => [s.id, s]));
  const seen = new Set<string>();
  const merged: ShortVideo[] = [];
  for (const v of live) {
    const base = seed.get(v.id);
    // Keep our hand-written titles and kinds; take live views and dates.
    merged.push({ ...v, title: base?.title ?? v.title, kind: base?.kind, recipe: v.recipe ?? base?.recipe });
    seen.add(v.id);
  }
  for (const s of SHORTS_SEED) if (!seen.has(s.id)) merged.push(s);

  const dated = merged.filter((m) => m.published).sort((a, b) => b.published!.localeCompare(a.published!));
  const undated = merged.filter((m) => !m.published);
  return [...dated, ...undated];
}
