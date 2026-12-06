"use client";

import { useSyncExternalStore } from "react";

const ZONE = "Asia/Kolkata";
const dateFmt = new Intl.DateTimeFormat("en-IN", { timeZone: ZONE, weekday: "long", day: "numeric", month: "long", year: "numeric" });
const timeFmt = new Intl.DateTimeFormat("en-IN", { timeZone: ZONE, hour: "numeric", minute: "2-digit", second: "2-digit", hour12: true });

// A once-a-second clock that React can read without effects.
function subscribe(tick: () => void) {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);
}
const nowInSeconds = () => Math.floor(Date.now() / 1000);
const notOnServer = () => null; // the server can't know the visitor's "now", so render the clock after hydration

/**
 * "Live from Mumbai" date, day and time, ticking every second.
 * Shown in Mumbai time because the recipe of the day also turns over at Mumbai midnight (see lib/daily.ts).
 */
export default function LiveMumbaiTime() {
  const seconds = useSyncExternalStore(subscribe, nowInSeconds, notOnServer);
  const now = seconds === null ? null : new Date(seconds * 1000);

  return (
    <p className="flex min-h-6 flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold text-ink-soft" aria-live="off">
      <span className="on-air">LIVE</span>
      {now ? (
        <>
          <span>Mumbai · {dateFmt.format(now)}</span>
          <time dateTime={now.toISOString()} className="font-bold text-ink tabular-nums">
            {timeFmt.format(now).toUpperCase()} IST
          </time>
        </>
      ) : (
        <span className="opacity-0">Mumbai</span>
      )}
    </p>
  );
}
