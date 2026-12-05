import type { Metadata } from "next";
import { COUPONS, FORMATS, SITE, STATS } from "@/lib/site";
import { getShorts } from "@/lib/youtube";
import ShortsRail from "@/components/ShortsRail";
import CollabForm from "@/components/CollabForm";
import { InstagramIcon } from "@/components/Icons"
import BrandWall from "@/components/BrandWall";

export const metadata: Metadata = {
  title: "Work with Sunnyy",
  description: "Brand collaborations, media and events with Sunnyy Vyas (Brown Chef India): 637K home cooks who trust what he cooks with.",
};

export default async function WorkWithMePage() {
  const shorts = await getShorts();
  const collabIds = new Set(["roHvERVFPU8", "4_XFSxZYNRo", "Pzpp0T7mN8g"]); // Disano, Anveshan, House of Instagram
  const collabs = shorts.filter((s) => collabIds.has(s.id) || s.kind === "collab");

  return (
    <>
      <section className="bg-chai text-paper">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-16 sm:px-6">
          <p className="text-sm font-bold text-paper/80">Work with me</p>
          <h1 className="max-w-4xl font-display text-5xl leading-[1] font-extrabold sm:text-6xl">Your product, in a recipe people actually cook.</h1>
          <p className="max-w-2xl text-xl">
            Sunnyy&apos;s audience is home cooks across India who make what he makes. A recipe with your product in it does not get scrolled past: it
            gets saved, cooked and talked about.
          </p>
          <dl className="mt-4 grid grid-cols-2 gap-6 border-t border-paper/30 pt-6 md:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col">
                <dt className="order-2 inline-flex items-center gap-1.5 text-paper/80">
                  {s.instagram && <InstagramIcon className="size-[18px] shrink-0" />}
                  {s.label}
                </dt>
                <dd className="font-display text-4xl font-extrabold tabular-nums">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="formats" className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-16 sm:px-6">
        <h2 id="formats" className="font-display text-4xl font-extrabold">
          Ways to work together
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {FORMATS.map((f, i) => (
            <div key={f.title} className="flex flex-col gap-2 border-t-[1.5px] border-ink pt-4">
              <span className="font-display text-4xl leading-none font-extrabold text-chai">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-display text-2xl font-bold">{f.title}</h3>
              <p className="text-ink-soft">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="brands" className="border-y border-ink bg-paper-2">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-14 sm:px-6">
          <h2 id="brands" className="font-display text-4xl font-extrabold">
            Brands he has cooked with
          </h2>
          <BrandWall />
          {COUPONS.length > 0 && (
            <p className="text-ink-soft">
              Live code: <b className="font-mono">{COUPONS[0].code}</b> ({COUPONS[0].offer}).
            </p>
          )}
        </div>
      </section>

      {collabs.length > 0 && (
        <div>
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <ShortsRail id="collab-shorts" eyebrow="Recent work" title="Collabs and moments" shorts={collabs} />
          </div>
        </div>
      )}

      <section aria-labelledby="enquire" className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-4">
          <h2 id="enquire" className="font-display text-4xl font-extrabold">
            Let&apos;s cook something up
          </h2>
          <p className="text-lg text-ink-soft">
            Tell us about your brand and idea. The team replies to every genuine enquiry. Prefer email? Write to:
            <a href={`mailto:${SITE.collabEmail}`} className="ink-link mt-1 block w-fit whitespace-nowrap text-ink">
              {SITE.collabEmail}
            </a>
          </p>
          <p className="font-display text-xl font-bold text-chai">Media kit available on request.</p>
        </div>
        <CollabForm />
      </section>
    </>
  );
}
