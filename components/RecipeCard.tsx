import Link from "next/link";
import { mealOf, type Recipe } from "@/content/recipes";
import { thumb } from "@/lib/media";

const STATUS = { full: "Full recipe", ingredients: "Ingredients + video", video: "Watch & cook" } as const;

/** A recipe-book entry: optional number, the Short's cover, then the name in English and Hindi. */
export default function RecipeCard({ recipe, n }: { recipe: Recipe; n?: number }) {
  const meal = mealOf(recipe.meal);
  return (
    <Link href={`/recipes/${recipe.slug}`} className="group flex flex-col gap-2.5 border-t border-ink pt-3 focus-visible:outline-offset-4">
      <div className="flex items-baseline justify-between gap-2">
        {n !== undefined ? (
          <span className="font-display text-3xl leading-none font-extrabold text-chai">{String(n).padStart(2, "0")}</span>
        ) : (
          <span className="text-sm font-bold text-chai">{meal.label}</span>
        )}
        {recipe.diet.includes("no-onion-garlic") && <span className="text-xs font-bold text-pudina">No onion-garlic</span>}
      </div>
      {/* His thumbnails already carry the Devanagari title, so nothing is printed over them. */}
      <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-paper-2">
        <img
          src={thumb(recipe.shortId)}
          alt=""
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col">
        <h3 className="font-display text-xl leading-tight font-bold transition-colors group-hover:text-chai">{recipe.title}</h3>
        <p className="text-sm text-ink-soft">
          <span lang="hi">{recipe.hindi}</span> · {recipe.region ?? (n !== undefined ? meal.label : "Ghar ka khana")}
        </p>
        <p className="text-xs font-semibold text-ink-soft">{STATUS[recipe.status]}</p>
      </div>
    </Link>
  );
}
