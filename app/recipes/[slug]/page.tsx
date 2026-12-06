import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RECIPES, getRecipe, mealOf, relatedRecipes, type Recipe } from "@/content/recipes";
import { SITE, SOCIAL } from "@/lib/site";
import { shortUrl, thumbWide, embedUrl } from "@/lib/media";
import LiteShort from "@/components/LiteShort";
import IngredientList from "@/components/IngredientList";
import CookMode from "@/components/CookMode";
import CopyCode from "@/components/CopyCode";
import RecipeCard from "@/components/RecipeCard";
import { ArrowRight, WhatsAppIcon, YouTubeIcon } from "@/components/Icons";

export function generateStaticParams() {
  return RECIPES.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/recipes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const r = getRecipe(slug);
  if (!r) return {};
  const title = `${r.title} (${r.hindi})`;
  const description = r.note.length > 155 ? `${r.note.slice(0, 152)}…` : r.note;
  return {
    title,
    description,
    alternates: { canonical: `/recipes/${r.slug}` },
    openGraph: { title, description, images: [thumbWide(r.shortId)], type: "article" },
    twitter: { card: "summary_large_image", title, description, images: [thumbWide(r.shortId)] },
  };
}

/** Recipe + VideoObject markup for Google rich results. Only includes what is visible on the page. */
function jsonLd(r: Recipe) {
  return {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: r.title,
    alternateName: r.hindi,
    description: r.note,
    image: [thumbWide(r.shortId)],
    author: { "@type": "Person", name: SITE.person, url: SITE.url },
    datePublished: r.published,
    recipeCategory: mealOf(r.meal).label,
    recipeCuisine: r.region ? `Indian (${r.region})` : "Indian",
    suitableForDiet: "https://schema.org/VegetarianDiet",
    keywords: [r.title, r.hindi, "veg recipe", "Brown Chef India", ...(r.diet.includes("no-onion-garlic") ? ["no onion no garlic"] : [])].join(", "),
    ...(r.ingredients && { recipeIngredient: r.ingredients.flatMap((g) => g.items) }),
    ...(r.steps && {
      recipeInstructions: r.steps.map((s) => ({ "@type": "HowToStep", ...(s.title && { name: s.title }), text: s.text })),
    }),
    video: {
      "@type": "VideoObject",
      name: `${r.title} | Brown Chef India`,
      description: r.note,
      thumbnailUrl: [thumbWide(r.shortId)],
      uploadDate: r.published,
      contentUrl: shortUrl(r.shortId),
      embedUrl: embedUrl(r.shortId).split("?")[0],
    },
  };
}

export default async function RecipePage({ params }: PageProps<"/recipes/[slug]">) {
  const { slug } = await params;
  const r = getRecipe(slug);
  if (!r) notFound();

  const meal = mealOf(r.meal);
  const share = `https://wa.me/?text=${encodeURIComponent(`${r.title} by Brown Chef India: ${SITE.url}/recipes/${r.slug}`)}`;

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(r)).replace(/</g, "\\u003c") }} />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,360px)_1fr] lg:gap-14">
        {/* Short */}
        <div className="mx-auto flex w-full max-w-[280px] flex-col gap-4 sm:max-w-[320px] lg:sticky lg:top-24 lg:max-w-none lg:self-start">
          <LiteShort id={r.shortId} title={r.title} />
          <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
            <a href={SOCIAL.youtubeSubscribe} target="_blank" rel="noopener" className="btn btn-chai btn-sm">
              <YouTubeIcon className="size-4" /> Subscribe
            </a>
            <a href={share} target="_blank" rel="noopener" className="btn btn-line btn-sm bg-paper-3">
              <WhatsAppIcon /> Share
            </a>
          </div>
        </div>

        {/* Recipe */}
        <div className="flex min-w-0 flex-col gap-8">
          <header className="flex flex-col gap-3">
            <nav aria-label="Breadcrumb" className="text-sm font-bold text-ink-soft">
              <Link href="/recipes" className="hover:text-chai">
                Recipes
              </Link>{" "}
              /{" "}
              <Link href={`/recipes?meal=${r.meal}`} className="text-chai hover:underline">
                {meal.label}
              </Link>
            </nav>
            <h1 className="pb-[0.25em] font-display text-6xl leading-[1.2] font-extrabold text-chai sm:text-7xl" lang="hi">
              {r.hindi}
            </h1>
            <p className="font-display text-3xl font-bold">{r.title}</p>
            <div className="flex flex-wrap gap-2 text-sm font-semibold">
              <span className="rounded-sm bg-ink px-2.5 py-1 font-bold text-paper">{meal.label}</span>
              <span className="rounded-sm border border-ink px-2.5 py-1">{r.region ?? "Ghar ka khana"}</span>
              <span className="rounded-sm border border-ink px-2.5 py-1">Veg</span>
              {r.diet.includes("no-onion-garlic") && <span className="rounded-sm bg-pudina px-2.5 py-1 font-bold text-paper">No onion, no garlic</span>}
            </div>
          </header>

          <blockquote className="rule-double-t rule-double-b py-5">
            <p className="dropcap text-lg leading-relaxed">{r.note}</p>
            <footer className="mt-2 font-display text-sm font-bold text-chai">Sunnyy</footer>
          </blockquote>

          {!!r.tips?.length && (
            <div className="salaah flex flex-col gap-2">
              <span className="salaah-label">RJ Sunnyy ki salaah</span>
              {r.tips.map((t) => (
                <p key={t} className="text-lg leading-snug">
                  {t}
                </p>
              ))}
            </div>
          )}

          {r.serveWith && (
            <p>
              <b>Serve with:</b> {r.serveWith}
            </p>
          )}

          {r.coupon && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded border-[1.5px] border-ink bg-paper-3 p-4 shadow-hard-sm">
              <p>
                <b>{r.coupon.offer}</b>
              </p>
              <CopyCode code={r.coupon.code} />
            </div>
          )}

          {r.ingredients && <IngredientList groups={r.ingredients} />}

          {r.steps && (
            <section aria-labelledby="method" className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 id="method" className="font-display text-3xl font-extrabold">
                  Method
                </h2>
                <CookMode title={r.title} steps={r.steps} />
              </div>
              <ol className="flex flex-col gap-4">
                {r.steps.map((s, i) => (
                  <li key={i} className="grid grid-cols-[2.75rem_1fr] gap-3 border-b border-rule pb-4">
                    <span className="font-display text-4xl leading-none font-extrabold text-chai">{i + 1}</span>
                    <p className="leading-relaxed">
                      {s.title && <b>{s.title}: </b>}
                      {s.text}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {r.status !== "full" && (
            <div className="rounded border-[1.5px] border-dashed border-ink/40 p-5">
              <p className="font-display text-lg font-bold">{r.status === "ingredients" ? "The method is in the Short." : "The full written recipe is coming soon."}</p>
              <p className="mt-1 text-ink-soft">
                {r.status === "ingredients"
                  ? "Play the Short to see every step. A written method will be added soon."
                  : "Play the Short to cook along step by step. The written ingredients and method will be added here soon."}
              </p>
            </div>
          )}

          <p className="font-display text-2xl font-bold text-chai">Banakar batana kaisi bani, thik hai? 😇</p>
        </div>
      </div>

      <section aria-labelledby="more" className="border-t border-ink bg-paper-2">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-14 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <h2 id="more" className="font-display text-4xl font-extrabold">
              Aur kya banayein?
            </h2>
            <Link href="/recipes" className="ink-link inline-flex items-center gap-1 text-sm">
              All recipes <ArrowRight />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
            {relatedRecipes(r).map((x) => (
              <RecipeCard key={x.slug} recipe={x} />
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
