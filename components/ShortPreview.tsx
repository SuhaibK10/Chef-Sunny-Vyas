"use client";

import { useEffect, useRef, useState } from "react";
import { loadApi, type YTEvent, type YTPlayer } from "./YouTubePlayer";

const START = 2; // skip the first couple of seconds (intros, title cards)
const PLAYING = 1;

/** Previews are skipped for visitors who asked for less motion or less data. */
function previewsAllowed() {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return !matchMedia("(prefers-reduced-motion: reduce)").matches && !conn?.saveData;
}

/**
 * A silent, looping preview of a Short, layered over its thumbnail while the card is on screen.
 * It loads only when most of the card is visible, fades in once the clip is actually playing,
 * and is torn down when the card scrolls away. Clicks pass straight through to the card.
 * The player is drawn at 3x size and scaled down (and cropped a little) so YouTube uses its desktop
 * layout, whose title bar and buttons fade away, instead of the small-player layout that keeps them on.
 */
export default function ShortPreview({ id }: { id: string }) {
  const boxRef = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);

  // Watch whether the card is on screen.
  useEffect(() => {
    const box = boxRef.current;
    if (!box || !previewsAllowed()) return;
    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        // A short delay so cards flicked past quickly don't start loading.
        if (entry.isIntersecting) timer = window.setTimeout(() => setVisible(true), 350);
        else setVisible(false);
      },
      { threshold: 0.6 },
    );
    io.observe(box);
    return () => {
      clearTimeout(timer);
      io.disconnect();
    };
  }, []);

  // Create the muted player while visible; destroy it when not.
  useEffect(() => {
    const box = boxRef.current;
    if (!visible || !box) return;
    let cancelled = false;
    let player: YTPlayer | null = null;

    loadApi()
      .then((YT) => {
        if (cancelled) return;
        const el = document.createElement("div");
        box.append(el);
        player = new YT.Player(el, {
          host: "https://www.youtube-nocookie.com",
          videoId: id,
          width: "100%",
          height: "100%",
          playerVars: {
            autoplay: 1,
            mute: 1,
            controls: 0,
            start: START,
            loop: 1,
            playlist: id, // needed for loop to work on a single video
            playsinline: 1,
            rel: 0,
            modestbranding: 1,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
          },
          events: {
            onReady: (e: YTEvent) => {
              const frame = e.target.getIframe();
              frame.tabIndex = -1;
              frame.setAttribute("aria-hidden", "true");
              frame.title = "";
              e.target.mute();
              e.target.playVideo();
            },
            onStateChange: (e: YTEvent) => {
              if (e.data !== PLAYING || cancelled) return;
              // No seekTo-based short loop: seeking makes YouTube flash its pause icon over the clip.
              setPlaying(true);
            },
          },
        });
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      player?.destroy();
      box.replaceChildren();
      setPlaying(false);
    };
  }, [visible, id]);

  return (
    <span
      ref={boxRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-500 [&>iframe]:absolute [&>iframe]:top-1/2 [&>iframe]:left-1/2 [&>iframe]:h-[300%] [&>iframe]:w-[300%] [&>iframe]:-translate-1/2 [&>iframe]:scale-[0.3933] ${
        playing ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
