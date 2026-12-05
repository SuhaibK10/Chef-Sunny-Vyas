"use client";

import { useRef, useState } from "react";
import type { ShortVideo } from "@/content/shorts";
import { formatViews, thumb } from "@/lib/media";
import ShortPlayer from "./ShortPlayer";
import ShortPreview from "./ShortPreview";
import { ArrowLeft, ArrowRight, PlayIcon } from "./Icons";

type Props = {
  title: string;
  eyebrow?: string;
  shorts: ShortVideo[];
  id: string;
};

/** A YouTube-style row of Shorts. Thumbnails only; the heavy player loads when a card is tapped. */
export default function ShortsRail({ title, eyebrow, shorts, id }: Props) {
  const rail = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const scroll = (dir: number) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.8, behavior: "smooth" });

  if (!shorts.length) return null;

  return (
    <section aria-labelledby={id} className="flex flex-col gap-4">
      <div className="flex items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          {eyebrow && <p className="kicker">{eyebrow}</p>}
          <h2 id={id} className="font-display text-3xl leading-none font-extrabold sm:text-4xl">
            {title}
          </h2>
        </div>
        <div className="flex shrink-0 gap-2">
          {[-1, 1].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => scroll(d)}
              aria-label={`Scroll ${title} ${d < 0 ? "left" : "right"}`}
              className="grid size-10 place-items-center rounded border-[1.5px] border-ink transition-colors hover:bg-ink hover:text-paper"
            >
              {d < 0 ? <ArrowLeft /> : <ArrowRight />}
            </button>
          ))}
        </div>
      </div>

      <div ref={rail} className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pt-1 pb-3 sm:-mx-6 sm:px-6">
        {shorts.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setOpen(i)}
            className="group flex w-[42vw] max-w-[190px] shrink-0 snap-start flex-col gap-2 text-left sm:w-[190px]"
            aria-label={`Play ${s.title}, ${formatViews(s.views)} views`}
          >
            <span className="relative block aspect-[9/16] w-full overflow-hidden rounded-md border-[1.5px] border-ink bg-paper-2 transition-shadow group-hover:shadow-hard-sm">
              <img
                src={thumb(s.id)}
                alt=""
                loading="lazy"
                className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {open === null && <ShortPreview id={s.id} />}
              <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-sm bg-ink/85 px-1.5 py-0.5 text-xs font-bold text-paper">
                <PlayIcon className="size-3" /> {formatViews(s.views)}
              </span>
              {s.recipe && <span className="absolute top-2 right-2 rounded-sm bg-chai px-1.5 py-0.5 text-[11px] font-bold text-paper">Recipe</span>}
              <span className="absolute inset-0 grid place-items-center opacity-0 transition-opacity group-hover:opacity-100">
                <span className="grid size-12 place-items-center rounded-full bg-chai text-paper">
                  <PlayIcon className="size-5" />
                </span>
              </span>
            </span>
            <span className="line-clamp-2 font-display text-[15px] leading-snug font-semibold">{s.title}</span>
          </button>
        ))}
      </div>

      {open !== null && <ShortPlayer shorts={shorts} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}
