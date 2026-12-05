import type { MetadataRoute } from "next";
import { RECIPES } from "@/content/recipes";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/recipes", "/watch", "/about", "/work-with-me"].map((p) => ({
    url: `${SITE.url}${p}`,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  const recipes = RECIPES.map((r) => ({
    url: `${SITE.url}/recipes/${r.slug}`,
    lastModified: r.published,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));
  return [...pages, ...recipes];
}
