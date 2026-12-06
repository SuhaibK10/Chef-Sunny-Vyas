import "server-only";
import { cacheLife } from "next/cache";
import { RECIPES } from "@/content/recipes";

// With Cache Components on, the current date may only be read inside "use cache".
// These refresh about once a day.

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000; // India has no daylight saving, so this is fixed

/**
 * Slug of today's recipe; cycles through the whole library one day at a time.
 * The day turns over at midnight Mumbai time, matching the live Mumbai clock beside it.
 * Re-checked every 5 minutes so the switch shows up within minutes of midnight.
 */
export async function getRecipeOfTheDaySlug(): Promise<string> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 3600 });
  const day = Math.floor((Date.now() + IST_OFFSET_MS) / 86_400_000);
  return RECIPES[day % RECIPES.length].slug;
}

export async function getYear(): Promise<number> {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
