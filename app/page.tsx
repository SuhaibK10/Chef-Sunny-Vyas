import Link from "next/link";
import PressOutlet from "@/components/PressOutlet";
import { RECIPES, getRecipe, mealOf } from "@/content/recipes";
import { PRESS, SITE, STATS } from "@/lib/site";
import { getShorts } from "@/lib/youtube";
import { getRecipeOfTheDaySlug } from "@/lib/daily";
import { thumb } from "@/lib/media";
import RadioTuner from "@/components/RadioTuner";
import LiveMumbaiTime from "@/components/LiveMumbaiTime";
import ShortPreview from "@/components/ShortPreview";
import ShortsRail from "@/components/ShortsRail";
import RecipeCard from "@/components/RecipeCard";
import BrandWall from "@/components/BrandWall";
import AboutMe from "@/components/AboutMe";
import { ArrowRight, InstagramIcon } from "@/components/Icons"

const TODAY_STATUS = { full: "Full recipe + video", ingredients: "Ingredients + video", video: "Video recipe" } as const;

export default async function Home() {
  const [shorts, todaySlug] = await Promise.all([getShorts(), getRecipeOfTheDaySlug()]);
  const loved = [...shorts].sort((a, b) => b.views - a.views);
  const latest = shorts.slice(0, 16);
  const today = getRecipe(todaySlug) ?? RECIPES[0];
  const fresh = RECIPES.filter((r) => r.slug !== today.slug).slice(0, 4);

  return (
    <>
      {/*
        Hero: the book's title page on the left, the radio on the right.
        On phones the order is title, radio, then intro and buttons, so the radio is on screen on landing.
      */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid border-b border-ink lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
          <div className="flex flex-col gap-2 pt-6 pb-5 sm:gap-4 sm:pt-10 lg:col-start-1 lg:row-start-1 lg:border-r lg:border-ink lg:pt-14 lg:pr-10 lg:pb-5">
            <p className="kicker">
              Rasoi FM · {SITE.city} · Sirf shakahari<span className="hidden sm:inline"> · 🏆 {SITE.award}</span>
            </p>
            <h1 className="flex flex-col gap-1 sm:gap-3">
              <span className="font-display text-[clamp(48px,10vw,104px)] leading-[1.2] font-extrabold text-chai" lang="hi">
                ब्राउन शेफ
              </span>
              <span className="font-display text-[clamp(28px,4.6vw,50px)] leading-[1.05] font-extrabold">Sunnyy Vyas ki rasoi.</span>
            </h1>
          </div>

          <div className="pb-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:flex lg:flex-col lg:justify-center lg:py-10 lg:pl-10">
            <RadioTuner />
          </div>

          <div className="flex flex-col gap-5 pb-8 lg:col-start-1 lg:row-start-2 lg:border-r lg:border-ink lg:pr-10 lg:pb-14">
            <p className="dropcap max-w-[36ch] text-lg leading-relaxed sm:text-xl">
              Radio pe 15 saal bola, ab kitchen se bolta hoon. Simple, veg, unique aur dehati recipes you won&apos;t find on any menu.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/recipes" className="btn btn-ink">
                <span className="sm:hidden">Recipe book</span>
                <span className="hidden sm:inline">Open the recipe book</span> <ArrowRight />
              </Link>
              <Link href="/watch" className="btn btn-line">
                Watch Shorts
              </Link>
            </div>
          </div>
        </div>

        <dl className="rule-double-b grid grid-cols-2 border-x border-ink md:grid-cols-4">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col items-center px-3 py-4 text-center ${i % 2 === 0 ? "border-r border-ink" : ""} ${
                i < 2 ? "border-b border-ink md:border-b-0" : ""
              } ${i === 1 ? "md:border-r" : ""}`}
            >
              <dt className="order-2 inline-flex items-center justify-center gap-1.5 text-sm text-ink-soft">
                {s.instagram && <InstagramIcon className="size-[18px] shrink-0" />}
                {s.label}
              </dt>
              <dd className="font-display text-4xl font-extrabold tabular-nums">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Most loved */}
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-6 sm:px-6">
        <ShortsRail id="loved" eyebrow="Sabse zyada dekhe gaye" title="Most loved Shorts" shorts={loved.slice(0, 16)} />
      </div>

      {/* Recipe of the day, set like a feature page in a cookbook */}
      <section aria-labelledby="today" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Link href={`/recipes/${today.slug}`} className="group rule-double-t grid items-stretch gap-8 pt-8 md:grid-cols-[minmax(0,300px)_1fr] md:gap-12">
          <figure className="flex flex-col gap-2">
            <div className="relative aspect-[9/16] w-full max-w-[300px] overflow-hidden rounded-md border-[1.5px] border-ink bg-paper-2 shadow-hard">
              <img
                src={thumb(today.shortId)}
                alt=""
                className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Silent looping preview while on screen, like the Shorts rows */}
              <ShortPreview id={today.shortId} />
            </div>
            <figcaption className="font-display text-sm text-ink-soft">
              Fig.: {today.title}, {today.region ?? mealOf(today.meal).label}
            </figcaption>
          </figure>
          {/* Text starts level with the top of the video; the details and button sit at the bottom */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <p className="kicker">Aaj ki recipe · Recipe of the day</p>
              <LiveMumbaiTime />
            </div>
            {/* pb leaves room for below-letter vowel signs like the ू in लड्डू */}
            <h2 id="today" className="pb-[0.25em] font-display text-6xl leading-[1.2] font-extrabold text-chai sm:text-7xl" lang="hi">
              {today.hindi}
            </h2>
            <p className="font-display text-3xl font-bold">{today.title}</p>
            <p className="max-w-prose text-lg text-ink-soft">{today.note}</p>
            {today.tips?.[0] && (
              <p className="salaah mt-2 max-w-prose">
                <span className="salaah-label">RJ Sunnyy ki salaah</span>
                {today.tips[0]}
              </p>
            )}
            <div className="mt-auto flex flex-col gap-5 pt-2">
              <dl className="grid grid-cols-2 border-[1.5px] border-ink bg-paper-3 sm:grid-cols-3">
                <div className="border-r border-b border-ink px-4 py-3 sm:border-b-0">
                  <dt className="text-xs font-bold text-ink-soft">Category</dt>
                  <dd className="font-display text-lg font-bold">{mealOf(today.meal).label}</dd>
                </div>
                <div className="border-b border-ink px-4 py-3 sm:border-r sm:border-b-0">
                  <dt className="text-xs font-bold text-ink-soft">From</dt>
                  <dd className="font-display text-lg font-bold">{today.region ?? "Ghar ka khana"}</dd>
                </div>
                <div className="col-span-2 px-4 py-3 sm:col-span-1">
                  <dt className="text-xs font-bold text-ink-soft">On the page</dt>
                  <dd className="font-display text-lg font-bold">{TODAY_STATUS[today.status]}</dd>
                </div>
              </dl>
              <span className="btn btn-ink w-fit">
                Cook this today <ArrowRight />
              </span>
            </div>
          </div>
        </Link>
      </section>

      {/* This week's recipes */}
      <section aria-labelledby="fresh" className="mx-auto max-w-6xl px-4 pt-4 pb-16 sm:px-6">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 id="fresh" className="font-display text-4xl leading-none font-extrabold sm:text-5xl">
              Is hafte ki recipes
            </h2>
            <p className="mt-2 text-ink-soft">Fresh from the kitchen this week.</p>
          </div>
          <Link href="/recipes" className="ink-link text-sm whitespace-nowrap">
            All {RECIPES.length} recipes
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {fresh.map((r, i) => (
            <RecipeCard key={r.slug} recipe={r} n={i + 1} />
          ))}
        </div>
      </section>

      <AboutMe />

      {/* Latest Shorts */}
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <ShortsRail id="latest" eyebrow="Naya naya" title="Latest Shorts" shorts={latest} />
      </div>

      {/* Kitchen truths / press, as newspaper clippings */}
      <section aria-labelledby="truths" className="border-y border-ink bg-paper-2">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col gap-4">
            <p className="kicker">Kitchen truths</p>
            <h2 id="truths" className="font-display text-5xl leading-[1.02] font-extrabold">
              Asli kya hai, <span className="text-chai">nakli kya hai.</span>
            </h2>
            <p className="max-w-prose text-lg text-ink-soft">
              From fake paneer to aluminium cookware, Sunnyy tells you what is really going into your food. The Times of India quoted him on how to
              spot fake paneer.
            </p>
          </div>
          <div className="flex flex-col gap-5">
            {PRESS.map((p, i) => (
              <a
                key={p.outlet}
                href={p.url}
                target="_blank"
                rel="noopener"
                className={`flex flex-col gap-2 border-[1.5px] border-ink bg-paper-3 p-6 shadow-hard transition-transform hover:-translate-y-1 ${
                  i % 2 ? "rotate-[0.6deg]" : "rotate-[-0.6deg]"
                }`}
              >
                <PressOutlet outlet={p.outlet} logo={p.logo} instagram={p.instagram} />
                <p className="font-display text-2xl leading-snug font-bold">{p.title}</p>
                <p className="text-ink-soft">&ldquo;{p.quote}&rdquo;</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Brands */}
      <section aria-labelledby="brands" className="bg-chai text-paper">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-16 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex max-w-2xl flex-col gap-2">
              <p className="text-sm font-bold text-paper/80">For brands</p>
              <h2 id="brands" className="font-display text-4xl leading-tight font-extrabold sm:text-5xl">
                Brands that have cooked with Sunnyy.
              </h2>
            </div>
            <Link href="/work-with-me" className="btn border-paper bg-paper text-ink">
              Work with Sunnyy <ArrowRight />
            </Link>
          </div>
          <div className="border-t border-paper/30 pt-6">
            <BrandWall />
          </div>
        </div>
      </section>
    </>
  );
}
