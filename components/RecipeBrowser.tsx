"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MEALS, RECIPES, REGIONS, type Meal } from "@/content/recipes";
import RecipeCard from "./RecipeCard";
import { SearchIcon } from "./Icons";

const isMeal = (v: string | null): v is Meal => MEALS.some((m) => m.id === v);

/** How many recipes each region has within the chosen category (and diet), so the list never offers an empty choice. */
function regionCounts(meal: Meal | null, noOnion: boolean) {
  const counts = new Map<string, number>();
  for (const r of RECIPES) {
    if (!r.region || (meal && r.meal !== meal) || (noOnion && !r.diet.includes("no-onion-garlic"))) continue;
    counts.set(r.region, (counts.get(r.region) ?? 0) + 1);
  }
  return REGIONS.filter((r) => counts.has(r)).map((r) => ({ region: r, count: counts.get(r)! }));
}

/** Reads ?meal= from the URL. Must sit inside <Suspense> (Cache Components rule). */
export function RecipeBrowserFromUrl() {
  const meal = useSearchParams().get("meal");
  return <RecipeBrowser key={meal ?? "all"} initialMeal={isMeal(meal) ? meal : null} />;
}

/** Search box + meal chips + region + no onion-garlic filter over the recipe grid. */
export default function RecipeBrowser({ initialMeal = null }: { initialMeal?: Meal | null }) {
  const [meal, setMeal] = useState<Meal | null>(initialMeal);
  const [region, setRegion] = useState("");
  const [noOnion, setNoOnion] = useState(false);
  const [q, setQ] = useState("");

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return RECIPES.filter(
      (r) =>
        (!meal || r.meal === meal) &&
        (!region || r.region === region) &&
        (!noOnion || r.diet.includes("no-onion-garlic")) &&
        (!term ||
          [r.title, r.hindi, r.note, ...(r.ingredients?.flatMap((g) => g.items) ?? [])].join(" ").toLowerCase().includes(term)),
    );
  }, [meal, region, noOnion, q]);

  const regions = regionCounts(meal, noOnion);

  // If the chosen region has nothing in the new category or diet, go back to "All of India".
  const keepRegionIfAvailable = (m: Meal | null, onlyNoOnion: boolean) => {
    if (region && !regionCounts(m, onlyNoOnion).some((x) => x.region === region)) setRegion("");
  };

  const chooseMeal = (m: Meal | null) => {
    setMeal(m);
    keepRegionIfAvailable(m, noOnion);
    // Keep the URL shareable without triggering a navigation.
    const url = new URL(window.location.href);
    if (m) url.searchParams.set("meal", m);
    else url.searchParams.delete("meal");
    window.history.replaceState(null, "", url);
  };

  const chip = (active: boolean) =>
    `rounded border-[1.5px] px-3.5 py-1.5 text-sm font-bold transition-colors ${
      active ? "border-ink bg-ink text-paper" : "border-ink/40 bg-paper-3 text-ink hover:border-ink"
    }`;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <label className="relative block max-w-xl">
          <span className="sr-only">Search recipes</span>
          <SearchIcon className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-ink-soft" />
          <input
            id="recipe-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search: aloo, chutney, moong, papad…"
            className="w-full rounded border-[1.5px] border-ink bg-paper-3 py-3 pr-4 pl-12 text-base placeholder:text-ink-soft/70 focus:shadow-hard-sm focus:outline-none"
          />
        </label>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by meal">
          <button type="button" aria-pressed={!meal} onClick={() => chooseMeal(null)} className={chip(!meal)}>
            All
          </button>
          {MEALS.map((m) => (
            <button key={m.id} type="button" aria-pressed={meal === m.id} onClick={() => chooseMeal(m.id)} className={chip(meal === m.id)}>
              {m.label} <span lang="hi" className="opacity-70">{m.hindi}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-sm">
            <span className="text-ink-soft">Region</span>
            <select
              id="recipe-region"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              disabled={!regions.length}
              title={regions.length ? undefined : "No regional recipes in this category yet"}
              className="rounded border-[1.5px] border-ink/40 bg-paper-3 px-3 py-1.5 text-sm disabled:opacity-50"
            >
              <option value="">All of India</option>
              {regions.map(({ region: r, count }) => (
                <option key={r} value={r}>
                  {r} ({count})
                </option>
              ))}
            </select>
          </label>
          <label className="flex cursor-pointer items-center gap-2 rounded border-[1.5px] border-ink/40 bg-paper-3 px-3 py-1.5 text-sm font-semibold">
            <input id="recipe-no-onion" type="checkbox" checked={noOnion} onChange={(e) => {
                setNoOnion(e.target.checked);
                keepRegionIfAvailable(meal, e.target.checked);
              }} className="accent-[#3f6b25]" />
            No onion, no garlic
          </label>
          <p className="text-sm text-ink-soft" aria-live="polite">
            {results.length} {results.length === 1 ? "recipe" : "recipes"}
          </p>
        </div>
      </div>

      {results.length ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {results.map((r) => (
            <RecipeCard key={r.slug} recipe={r} />
          ))}
        </div>
      ) : (
        <div className="rounded border-[1.5px] border-dashed border-ink/40 p-10 text-center">
          <p className="font-display text-2xl font-bold">Arre, kuch nahi mila!</p>
          <p className="mt-2 text-ink-soft">Try a different word, or clear the filters. New recipes are added every week.</p>
        </div>
      )}
    </div>
  );
}
