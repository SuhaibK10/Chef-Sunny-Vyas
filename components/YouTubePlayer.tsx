"use client";

import { useEffect, useRef, useState } from "react";
import { embedUrl } from "@/lib/media";

// The few bits of the YouTube IFrame API we use.
export type YTPlayer = {
  playVideo(): void;
  pauseVideo(): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  getCurrentTime(): number;
  mute(): void;
  unMute(): void;
  getPlayerState(): number;
  getIframe(): HTMLIFrameElement;
  destroy(): void;
};
export type YTEvent = { target: YTPlayer; data?: number };
export type YTNamespace = { Player: new (el: HTMLElement, opts: object) => YTPlayer };
declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const PLAYING = 1;
const BUFFERING = 3;

let apiPromise: Promise<YTNamespace> | null = null;

/** Loads YouTube's player API once per page. */
export function loadApi(): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  apiPromise ??= new Promise((resolve, reject) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve(window.YT!);
    };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.async = true;
    s.onerror = () => {
      apiPromise = null;
      reject(new Error("YouTube player API failed to load"));
    };
    document.head.append(s);
  });
  return apiPromise;
}

/**
 * Plays a Short straight away, in one tap.
 * A plain autoplay embed is blocked in Safari and on most phones, which shows YouTube's own play button and
 * needs a second tap. Starting playback through the player API avoids that. If a browser still refuses to play
 * with sound, the video starts muted and a "Tap for sound" button appears.
 */
export default function YouTubePlayer({ id, title }: { id: string; title: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const [muted, setMuted] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let cancelled = false;
    let timer = 0;
    let player: YTPlayer | null = null;

    loadApi()
      .then((YT) => {
        if (cancelled) return;
        // The API replaces this element with its iframe, so React must not own it.
        const el = document.createElement("div");
        host.append(el);
        player = new YT.Player(el, {
          host: "https://www.youtube-nocookie.com",
          videoId: id,
          width: "100%",
          height: "100%",
          playerVars: { autoplay: 1, playsinline: 1, rel: 0, modestbranding: 1 },
          events: {
            onReady: (e: YTEvent) => {
              e.target.getIframe().title = title;
              e.target.playVideo();
              timer = window.setTimeout(() => {
                const state = e.target.getPlayerState();
                if (state !== PLAYING && state !== BUFFERING) {
                  e.target.mute();
                  e.target.playVideo();
                  setMuted(true);
                }
              }, 900);
            },
          },
        });
        playerRef.current = player;
      })
      .catch(() => !cancelled && setFailed(true));

    return () => {
      cancelled = true;
      clearTimeout(timer);
      player?.destroy();
      playerRef.current = null;
      host.replaceChildren();
    };
  }, [id, title]);

  if (failed) {
    return (
      <iframe
        src={embedUrl(id)}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        className="absolute inset-0 size-full"
      />
    );
  }

  return (
    <>
      <div ref={hostRef} className="absolute inset-0 bg-ink [&>iframe]:absolute [&>iframe]:inset-0 [&>iframe]:size-full" />
      {muted && (
        <button
          type="button"
          onClick={() => {
            playerRef.current?.unMute();
            setMuted(false);
          }}
          className="btn btn-sm absolute top-3 left-3 z-10 border-paper bg-paper text-ink"
        >
          🔇 Tap for sound
        </button>
      )}
    </>
  );
}
