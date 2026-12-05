import type { Metadata } from "next";
import { Suspense } from "react";
import { RECIPES } from "@/content/recipes";
import RecipeBrowser, { RecipeBrowserFromUrl } from "@/components/RecipeBrowser";

export const metadata: Metadata = {
  title: "Recipes",
  description: "Sunnyy Vyas's own veg recipes from every corner of India: sabzi, dal, snacks, chutney, mithai and more. Simple, unique and dehati.",
};

export default function RecipesPage() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-14 sm:px-6">
      <header className="rule-double-b flex flex-col gap-3 pb-8">
        <p className="kicker">Sunnyy ki recipes</p>
        <h1 className="font-display text-6xl leading-none font-extrabold sm:text-7xl">
          Recipes <span lang="hi" className="text-chai">· रेसिपी</span>
        </h1>
        <p className="max-w-2xl text-lg text-ink-soft">
          {RECIPES.length} recipes so far, with 500+ on the way. All veg, all his own. Every recipe comes with its Short, so you can watch and cook.
        </p>
      </header>
      {/* The URL's ?meal= filter is only known at request time, so it streams in behind a full, unfiltered grid. */}
      <Suspense fallback={<RecipeBrowser />}>
        <RecipeBrowserFromUrl />
      </Suspense>
    </div>
  );
}
