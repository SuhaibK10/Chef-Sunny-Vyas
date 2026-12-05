"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { thumb } from "@/lib/media";
import { CloseIcon, SendIcon } from "./Icons";

type ChatRecipe = { slug: string; title: string; hindi: string; shortId: string };
type Msg = { role: "user" | "assistant"; content: string; recipes?: ChatRecipe[] };

const STARTERS = ["Aaj kya banau?", "No onion-garlic dinner", "Tiffin ideas", "Chai ke saath kya?"];
const GREETING: Msg = {
  role: "assistant",
  content: "Namaste! Main Sunnyy ka AI kitchen helper hoon. Batao, aaj kya pakana hai? Ghar mein jo hai wo bata do, recipe main dhoondh dunga.",
};

/** The steaming cloche in the corner. Tap it: the lid lifts and "Sunnyy's AI Rasoi" opens. */
export default function Cloche() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy]);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 300);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  async function ask(text: string) {
    const message = text.trim();
    if (!message || busy) return;
    const history = msgs.slice(1).map(({ role, content }) => ({ role, content }));
    setMsgs((m) => [...m, { role: "user", content: message }]);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history }),
      });
      const data = await res.json();
      setMsgs((m) => [
        ...m,
        { role: "assistant", content: data.reply ?? "Kuch gadbad ho gayi. Thodi der mein phir try karo?", recipes: data.recipes ?? [] },
      ]);
    } catch {
      setMsgs((m) => [...m, { role: "assistant", content: "Internet ne dhokha de diya 😅 Thodi der mein phir try karo." }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          tabIndex={-1}
          aria-hidden="true"
          className="cloche-label fixed hidden sm:block right-[calc(108px+env(safe-area-inset-right))] bottom-[calc(38px+env(safe-area-inset-bottom))] z-50 rounded-md border-[1.5px] border-ink bg-paper-3 px-3.5 pt-2 pb-1.5 font-display text-lg leading-none font-bold whitespace-nowrap shadow-hard-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
        >
          Ask AI Rasoi
        </button>
      )}

      {!open && (
        // Phones: "Ask AI Rasoi" set in a slowly turning ring around the cloche, like a stamp.
        <button
          type="button"
          onClick={() => setOpen(true)}
          tabIndex={-1}
          aria-hidden="true"
          className="fixed right-[calc(6px+env(safe-area-inset-right))] bottom-[calc(6px+env(safe-area-inset-bottom))] z-50 size-[88px] sm:hidden"
        >
          <svg viewBox="0 0 88 88" className="size-full overflow-visible">
            <circle cx="44" cy="44" r="43" fill="#faf6ec" stroke="#1b1712" strokeWidth="1.5" />
            <defs>
              <path id="cloche-ring" d="M44 44 m-36 0 a36 36 0 1 1 72 0 a36 36 0 1 1 -72 0" />
            </defs>
            <g className="cloche-ring-text">
              <text className="font-sans" fontSize="9.5" fontWeight="800" letterSpacing="1.2" fill="#8a4b24">
                <textPath href="#cloche-ring" textLength="224" lengthAdjust="spacing">
                  ASK AI RASOI • ASK AI RASOI •
                </textPath>
              </text>
            </g>
          </svg>
        </button>
      )}

      <button
        ref={buttonRef}
        type="button"
        onClick={() => {
          setOpen((o) => !o);
        }}
        aria-expanded={open}
        aria-controls="cloche-panel"
        aria-label={open ? "Close AI Rasoi" : "Ask AI Rasoi: chat about Sunnyy's recipes"}
        className={`cloche-btn fixed right-[calc(20px+env(safe-area-inset-right))] bottom-[calc(20px+env(safe-area-inset-bottom))] z-50 grid size-[60px] place-items-center rounded-full border-[1.5px] border-ink bg-paper-3 transition-[transform,box-shadow] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard sm:size-[76px] ${open ? "cloche-open" : ""}`}
      >
        {/* Ink-sketch cloche: brass dome, ink outline, ink steam rising above the button. */}
        <svg viewBox="0 0 64 64" className="mt-1 size-[48px] overflow-visible sm:mt-1.5 sm:size-[62px]" aria-hidden="true">
          <path className="cloche-wisp" d="M24 20 q-4 -5 0 -10 q4 -5 0 -10" />
          <path className="cloche-wisp w2" d="M32 16 q-4 -5 0 -10 q4 -5 0 -10" />
          <path className="cloche-wisp w3" d="M40 20 q-4 -5 0 -10 q4 -5 0 -10" />
          <g className="cloche-lid">
            <path d="M11 45 A21 20 0 0 1 53 45 Z" fill="#c9924f" stroke="#1b1712" strokeWidth="2" strokeLinejoin="round" />
            <path d="M18 38 A14 13 0 0 1 27 30" fill="none" stroke="#faf6ec" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="32" cy="23.5" r="3.4" fill="#1b1712" />
          </g>
          <rect x="6" y="45" width="52" height="5" rx="2.5" fill="#1b1712" />
        </svg>
      </button>

      {open && (
        <div aria-hidden="true" onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-ink/45 backdrop-blur-[2px] sm:hidden" />
      )}

      {open && (
        <div
          id="cloche-panel"
          role="dialog"
          aria-label="Sunnyy's AI Rasoi"
          className="panel-emerge fixed right-[calc(16px+env(safe-area-inset-right))] bottom-[calc(92px+env(safe-area-inset-bottom))] z-50 flex sm:bottom-[calc(108px+env(safe-area-inset-bottom))] max-h-[min(600px,calc(100dvh-140px))] w-[min(390px,calc(100vw-32px))] flex-col overflow-hidden rounded-lg border-[1.5px] border-ink bg-ink text-paper shadow-[5px_5px_0_var(--color-chai)]"
        >
          <div className="flex items-start justify-between gap-3 border-b-[1.5px] border-ink bg-chai px-4 py-3 text-paper">
            <div>
              <p className="font-display text-xl leading-tight font-extrabold">Sunnyy&apos;s AI Rasoi</p>
              <p className="text-xs text-paper/80">AI kitchen helper that knows Sunnyy&apos;s recipes</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="grid size-9 place-items-center rounded border-[1.5px] border-paper/50 hover:bg-paper hover:text-chai"
            >
              <CloseIcon className="size-4" />
            </button>
          </div>

          <div ref={listRef} className="flex flex-1 flex-col gap-3 overflow-y-auto p-4" aria-live="polite">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={`max-w-[88%] rounded-lg px-3.5 py-2.5 text-[15px] leading-relaxed ${
                  m.role === "user" ? "self-end rounded-br-none bg-chai-light font-semibold text-ink" : "self-start rounded-bl-none border border-paper/15 bg-paper/[0.08] text-paper"
                }`}
              >
                <p className="whitespace-pre-line">{m.content}</p>
                {!!m.recipes?.length && (
                  <div className="mt-2 flex flex-col gap-2">
                    {m.recipes.map((r) => (
                      <Link
                        key={r.slug}
                        href={`/recipes/${r.slug}`}
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-3 rounded border-[1.5px] border-paper-3 bg-paper-3 p-2 text-ink hover:border-chai-light"
                      >
                        <img src={thumb(r.shortId)} alt="" className="h-14 w-10 rounded-sm object-cover" />
                        <span className="flex flex-col leading-tight">
                          <span className="font-display font-bold">{r.title}</span>
                          <span className="text-sm text-ink-soft" lang="hi">
                            {r.hindi}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {busy && (
              <div className="flex items-end gap-1 self-start rounded-lg rounded-bl-none border border-paper/15 bg-paper/[0.08] px-4 py-3" aria-label="Cooking an answer">
                <span className="handi-bubble size-2 rounded-full bg-chai-light" />
                <span className="handi-bubble size-2 rounded-full bg-chai-light" />
                <span className="handi-bubble size-2 rounded-full bg-chai-light" />
              </div>
            )}
          </div>

          {msgs.length < 3 && (
            <div className="flex flex-wrap gap-1.5 border-t border-paper/15 px-3 py-2.5">
              {STARTERS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => ask(s)}
                  disabled={busy}
                  className="rounded border-[1.5px] border-paper/35 px-2.5 py-1 text-sm font-semibold text-paper transition-colors hover:border-chai-light hover:bg-chai-light hover:text-ink disabled:opacity-50"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="flex items-center gap-2 border-t border-paper/15 p-3"
          >
            <label htmlFor="cloche-input" className="sr-only">
              Ask about a recipe
            </label>
            <input
              ref={inputRef}
              id="cloche-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={500}
              placeholder="Fridge mein sirf lauki hai…"
              className="min-w-0 flex-1 rounded border-[1.5px] border-paper/30 bg-paper/[0.08] px-3.5 py-2.5 text-paper placeholder:text-paper/45 focus:border-chai-light focus:outline-none"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              aria-label="Send"
              className="grid size-11 place-items-center rounded bg-chai-light text-ink disabled:opacity-40"
            >
              <SendIcon />
            </button>
          </form>
          <p className="px-4 pb-2 text-[11px] text-paper/55">AI answers can be wrong. Check the recipe before cooking.</p>
        </div>
      )}
    </>
  );
}
