import Link from "next/link";
import { SITE } from "@/lib/site";
import { ArrowRight } from "./Icons";
import SocialLinks from "./SocialLinks";

/**
 * "About me" on the home page: portrait on one side, Sunnyy's story in first person on the other.
 * CONFIRM: the copy with Sunnyy. The portrait is a frame from his own Short (8hfiDWu0Jvs), cropped above
 * the caption; swap in a professional photo when he has one.
 */
export default function AboutMe() {
  return (
    <section aria-labelledby="about-me" className="border-y border-ink bg-paper-2">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-[minmax(0,420px)_1fr] md:gap-14">
        <figure className="flex flex-col gap-2">
          <div className="relative aspect-[900/1075] overflow-hidden rounded-md border-[1.5px] border-ink bg-paper shadow-hard">
            <img
              src="/sunnyy-vyas.jpg"
              alt="Sunnyy Vyas in his Brown Chef whites, in his kitchen in Mumbai"
              loading="lazy"
              className="absolute inset-0 size-full object-cover"
            />
          </div>
          <figcaption className="font-display text-sm text-ink-soft">Sunnyy in his kitchen, {SITE.city}.</figcaption>
        </figure>

        <div className="flex flex-col gap-5">
          <p className="kicker">About me</p>
          <h2 id="about-me" className="font-display text-5xl leading-[0.95] font-extrabold sm:text-6xl">
            Mic se <span className="text-chai">kadhai tak.</span>
          </h2>
          <p className="dropcap text-lg leading-relaxed">
            For more than 15 years I was a voice on the radio. Today I talk from my kitchen. I cook the food you won&apos;t find on any
            restaurant menu: simple, veg, unique aur dehati. A Bengali bhapa begun one day, a Sindhi papad ki sabzi the next.
          </p>
          <p className="text-lg leading-relaxed text-ink-soft">
            500+ recipes, all my own, all made in a real home kitchen. And every one ends the same way: banakar batana kaisi bani, thik hai? 😇
          </p>

          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-bold">
            <li>
              <Link href="/about" className="ink-link inline-flex items-center gap-1.5">
                <ArrowRight /> My story
              </Link>
            </li>
            <li>
              <Link href="/recipes" className="ink-link inline-flex items-center gap-1.5">
                <ArrowRight /> All recipes
              </Link>
            </li>
            <li>
              <a href={`mailto:${SITE.collabEmail}`} className="ink-link inline-flex items-center gap-1.5">
                <ArrowRight /> Email me
              </a>
            </li>
          </ul>

          <div className="flex flex-col gap-3 border-t border-ink pt-5">
            <p className="font-display text-xl font-bold">Follow &amp; connect</p>
            <SocialLinks />
          </div>
        </div>
      </div>
    </section>
  );
}
