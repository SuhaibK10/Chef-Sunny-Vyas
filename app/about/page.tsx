import type { Metadata } from "next";
import Link from "next/link";
import PressOutlet from "@/components/PressOutlet";
import { PRESS, SITE, SOCIAL, STATS } from "@/lib/site";
import { ArrowRight, InstagramIcon, YouTubeIcon } from "@/components/Icons"

export const metadata: Metadata = {
  title: "About Sunnyy",
  description: "From 15+ years on radio to the Brown Chef: the story of Sunnyy Vyas and his simple, veg, unique and dehati recipes.",
};

// CONFIRM: all story copy below with Sunnyy before launch.
export default function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rule-double-b grid items-center gap-10 py-14 lg:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col gap-5">
            <p className="kicker">About Sunnyy</p>
            <h1 className="font-display text-6xl leading-[0.95] font-extrabold sm:text-7xl">
              Mic se <span className="text-chai">kadhai tak.</span>
            </h1>
            <p className="text-xl text-ink-soft">From the mic to the kadhai. Meet Sunnyy Vyas, the Brown Chef.</p>
            <p className="font-display text-2xl font-bold text-chai">&ldquo;{SITE.tagline}.&rdquo;</p>
          </div>
          <div className="relative mx-auto aspect-[900/1075] w-full max-w-[360px] rotate-2 overflow-hidden rounded-md border-[1.5px] border-ink shadow-hard">
            {/* A frame from his own Short (8hfiDWu0Jvs). CONFIRM: swap for a professional portrait if Sunnyy has one. */}
            <img src="/sunnyy-vyas.jpg" alt="Sunnyy Vyas in his Brown Chef whites, in his kitchen in Mumbai" className="absolute inset-0 size-full object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-16 text-lg leading-relaxed sm:px-6">
        <p className="dropcap">
          For more than fifteen years, Sunnyy Vyas was a voice on the radio. He knew how to hold a listener&apos;s attention, tell a story and make
          strangers feel like friends. Then he took that voice into the kitchen.
        </p>
        <p>
          As <b>Brown Chef India</b>, he cooks the food you will not find on any restaurant menu: simple, vegetarian, unique and dehati. A Bengali
          bhapa begun one day, a Tirupati prasadam the next, a Sindhi papad ki sabji when nothing else comes to mind. More than 500 recipes, all
          his own, all made in a real home kitchen.
        </p>
        <p>
          He also asks the questions most food creators skip. Is your paneer real? Is your cookware safe? When the Times of India wrote about
          synthetic paneer, they asked him how to tell the difference.
        </p>
        <p className="font-display text-2xl font-bold text-chai">Every recipe ends the same way: &ldquo;Banakar batana kaisi bani, thik hai?&rdquo;</p>
      </section>

      <section className="border-y border-ink bg-paper-2">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col">
              <dt className="order-2 inline-flex items-center gap-1.5 text-ink-soft">
                {s.instagram && <InstagramIcon className="size-[18px] shrink-0" />}
                {s.label}
              </dt>
              <dd className="font-display text-4xl font-extrabold tabular-nums">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-16 sm:px-6 md:grid-cols-2">
        <h2 className="font-display text-4xl font-extrabold md:col-span-2">In the news</h2>
        {PRESS.map((p) => (
          <a key={p.outlet} href={p.url} target="_blank" rel="noopener" className="flex flex-col gap-2 border-[1.5px] border-ink bg-paper-3 p-6 shadow-hard transition-transform hover:-translate-y-1">
            <PressOutlet outlet={p.outlet} logo={p.logo} instagram={p.instagram} />
            <p className="font-display text-2xl leading-snug font-bold">{p.title}</p>
            <p className="text-ink-soft">&ldquo;{p.quote}&rdquo;</p>
          </a>
        ))}
      </section>

      <section className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-4 pb-20 sm:px-6">
        <p className="font-display text-3xl font-extrabold">Come cook with him.</p>
        <div className="flex flex-wrap gap-3">
          <a href={SOCIAL.instagram} target="_blank" rel="noopener" className="btn btn-line">
            <InstagramIcon /> Instagram
          </a>
          <a href={SOCIAL.youtubeSubscribe} target="_blank" rel="noopener" className="btn btn-chai">
            <YouTubeIcon /> YouTube
          </a>
          <Link href="/recipes" className="btn btn-ink">
            Recipes <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
