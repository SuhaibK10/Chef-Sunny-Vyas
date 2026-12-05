import "server-only";
import { cacheLife } from "next/cache";
import { RECIPES } from "@/content/recipes";

// With Cache Components on, the current date may only be read inside "use cache".
// These refresh about once a day.

/** Slug of today's recipe; cycles through the whole library one day at a time. */
export async function getRecipeOfTheDaySlug(): Promise<string> {
  "use cache";
  cacheLife("days");
  const day = Math.floor(Date.now() / 86_400_000);
  return RECIPES[day % RECIPES.length].slug;
}

export async function getYear(): Promise<number> {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
