"use client";

import { useState } from "react";
import { thumb } from "@/lib/media";
import YouTubePlayer from "./YouTubePlayer";
import { PlayIcon } from "./Icons";

/** Shows the Short's cover; swaps in the real YouTube player only when tapped. */
export default function LiteShort({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-[9/16] w-full overflow-hidden rounded-lg border-[1.5px] border-ink bg-ink shadow-hard">
      {playing ? (
        <YouTubePlayer id={id} title={title} />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0" aria-label={`Play the ${title} Short`}>
          <img src={thumb(id)} alt="" className="absolute inset-0 size-full object-cover" />
          <span className="absolute inset-0 bg-ink/5 transition-colors group-hover:bg-ink/20" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid size-16 place-items-center rounded-full bg-chai text-paper shadow-lg transition-transform group-hover:scale-110">
              <PlayIcon className="size-7" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
