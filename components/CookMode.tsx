"use client";

import { useEffect, useRef, useState } from "react";
import type { Step } from "@/content/recipes";
import { ArrowLeft, ArrowRight, CloseIcon } from "./Icons";

/** Big-text, one-step-at-a-time view that keeps the phone screen awake while cooking. */
export default function CookMode({ title, steps }: { title: string; steps: Step[] }) {
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const [awake, setAwake] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    let lock: WakeLockSentinel | null = null;
    let cancelled = false;
    navigator.wakeLock
      ?.request("screen")
      .then((l) => {
        if (cancelled) return l.release();
        lock = l;
        setAwake(true);
      })
      .catch(() => setAwake(false));

    closeRef.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") setI((x) => Math.min(x + 1, steps.length - 1));
      if (e.key === "ArrowLeft") setI((x) => Math.max(x - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelled = true;
      lock?.release().catch(() => {});
      setAwake(false);
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, steps.length]);

  const step = steps[i];

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setI(0);
          setOpen(true);
        }}
        className="btn btn-ink"
      >
        Start Cook Mode
      </button>

      {open && (
        <div role="dialog" aria-modal="true" aria-label={`Cook Mode: ${title}`} className="fixed inset-0 z-[70] flex flex-col bg-paper text-ink">
          <div className="flex items-center justify-between gap-4 rule-double-b px-5 py-4">
            <div>
              <p className="kicker">Cook Mode{awake ? " · screen stays on" : ""}</p>
              <p className="font-display text-xl font-bold">{title}</p>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Exit Cook Mode"
              className="grid size-11 place-items-center rounded border-[1.5px] border-ink hover:bg-ink hover:text-paper"
            >
              <CloseIcon />
            </button>
          </div>

          <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-6 px-6">
            <p className="font-display text-7xl leading-none font-extrabold text-chai">
              {i + 1}
              <span className="text-2xl text-ink-soft">/{steps.length}</span>
            </p>
            {step.title && <p className="font-display text-2xl font-bold text-chai">{step.title}</p>}
            <p className="text-3xl leading-snug sm:text-4xl" aria-live="polite">
              {step.text}
            </p>
          </div>

          <div className="mx-auto flex w-full max-w-3xl justify-between gap-4 px-6 pb-[max(24px,env(safe-area-inset-bottom))]">
            <button
              type="button"
              onClick={() => setI((x) => Math.max(x - 1, 0))}
              disabled={i === 0}
              className="btn btn-line px-6 py-4 text-lg disabled:pointer-events-none disabled:opacity-30"
            >
              <ArrowLeft className="size-5" /> Back
            </button>
            {i < steps.length - 1 ? (
              <button
                type="button"
                onClick={() => setI((x) => x + 1)}
                className="btn btn-chai px-8 py-4 text-lg"
              >
                Next <ArrowRight className="size-5" />
              </button>
            ) : (
              <button type="button" onClick={() => setOpen(false)} className="btn btn-chai px-8 py-4 text-lg">
                Done! Banakar batana 😇
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
