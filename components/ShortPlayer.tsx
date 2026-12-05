"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";
import type { ShortVideo } from "@/content/shorts";
import { SOCIAL } from "@/lib/site";
import { formatViews } from "@/lib/media";
import YouTubePlayer from "./YouTubePlayer";
import { ArrowLeft, ArrowRight, CloseIcon, YouTubeIcon } from "./Icons";

type Props = { shorts: ShortVideo[]; index: number; onIndex: (i: number) => void; onClose: () => void };

/** Full-screen vertical player, Shorts-style: swipe or arrow keys to move, Esc to close. */
export default function ShortPlayer({ shorts, index, onIndex, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchY = useRef<number | null>(null);
  const s = shorts[index];
  const prev = useCallback(() => index > 0 && onIndex(index - 1), [index, onIndex]);
  const next = useCallback(() => index < shorts.length - 1 && onIndex(index + 1), [index, onIndex, shorts.length]);

  // Lock page scroll and move focus into the dialog; restore both on close.
  useEffect(() => {
    const last = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      last?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowDown" || e.key === "ArrowRight") next();
      else if (e.key === "ArrowUp" || e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, onClose]);

  if (!s) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${s.title}, Short ${index + 1} of ${shorts.length}`}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (touchY.current = e.touches[0].clientY)}
      onTouchEnd={(e) => {
        if (touchY.current == null) return;
        const dy = e.changedTouches[0].clientY - touchY.current;
        if (dy < -60) next();
        if (dy > 60) prev();
        touchY.current = null;
      }}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close player"
        className="absolute top-[max(12px,env(safe-area-inset-top))] right-3 z-10 grid size-11 place-items-center rounded bg-paper/10 text-paper hover:bg-paper/20"
      >
        <CloseIcon />
      </button>

      <div className="flex h-full items-center gap-4 py-14 sm:py-8">
        <button
          type="button"
          onClick={prev}
          disabled={index === 0}
          aria-label="Previous Short"
          className="hidden size-12 place-items-center rounded bg-paper/10 text-paper hover:bg-paper/20 disabled:opacity-25 sm:grid"
        >
          <ArrowLeft className="size-5" />
        </button>

        <div className="flex h-full max-h-[860px] flex-col gap-3">
          <div className="relative aspect-[9/16] h-full max-w-[calc(100vw-24px)] overflow-hidden rounded-lg bg-ink">
            <YouTubePlayer key={s.id} id={s.id} title={s.title} />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-paper">
            <div className="min-w-0">
              <p className="truncate font-display text-lg font-bold">{s.title}</p>
              <p className="text-sm text-paper/60">
                {formatViews(s.views)} views · {index + 1}/{shorts.length}
              </p>
            </div>
            <div className="flex gap-2">
              {s.recipe && (
                <Link
                  href={`/recipes/${s.recipe}`}
                  onClick={onClose}
                  className="btn btn-sm border-paper bg-paper text-ink"
                >
                  Get full recipe
                </Link>
              )}
              <a
                href={SOCIAL.youtubeSubscribe}
                target="_blank"
                rel="noopener"
                className="btn btn-chai btn-sm"
              >
                <YouTubeIcon className="size-4" /> Subscribe
              </a>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={next}
          disabled={index === shorts.length - 1}
          aria-label="Next Short"
          className="hidden size-12 place-items-center rounded bg-paper/10 text-paper hover:bg-paper/20 disabled:opacity-25 sm:grid"
        >
          <ArrowRight className="size-5" />
        </button>
      </div>
    </div>
  );
}
