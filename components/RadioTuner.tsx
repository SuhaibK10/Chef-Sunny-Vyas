"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { RECIPES, type Meal } from "@/content/recipes";
import { thumb } from "@/lib/media";
import ShortPreview from "./ShortPreview";

/** Each recipe category is a station. Frequencies are just for fun. */
type Station = { meal: Meal; name: string; show: string; f: number };
const ALL_STATIONS: Station[] = [
  { meal: "sabzi", name: "Sabzi", show: "Sabzi Sangeet", f: 89.5 },
  { meal: "dal", name: "Dal", show: "Dal Dhamaka", f: 92.7 },
  { meal: "snacks", name: "Nashta", show: "Chai Time Hits", f: 95.6 },
  { meal: "chutney", name: "Chutney", show: "Chatpati Chutney", f: 98.3 },
  { meal: "mithai", name: "Mithai", show: "Meethi Yaadein", f: 101.4 },
  { meal: "chawal", name: "Chawal", show: "Chawal Classics", f: 104.2 },
  { meal: "pav", name: "Pav", show: "Mumbai Pav Live", f: 106.9 },
];
const STATIONS = ALL_STATIONS.filter((s) => RECIPES.some((r) => r.meal === s.meal));
/** Every recipe in dial order, so "Agla recipe" can walk through all of them across stations. */
const PLAYLIST = STATIONS.flatMap((s) => RECIPES.filter((r) => r.meal === s.meal));

const MIN = 88;
const MAX = 108;
const LOCK = 0.35; // MHz either side of a station that still counts as tuned in
const PAD = 4; // % padding inside the dial on each side
const pct = (f: number) => ((f - MIN) / (MAX - MIN)) * 100;
const nearest = (f: number) => STATIONS.reduce((a, s) => (Math.abs(s.f - f) < Math.abs(a.f - f) ? s : a));

/**
 * Rasoi FM: a radio dial for picking what to cook.
 * Drag the needle (or tap a station, or use arrow keys). Between stations you get static;
 * on a station the ON AIR light comes on and it plays that category's recipes.
 */
export default function RadioTuner() {
  const [freq, setFreq] = useState(MIN);
  const [pick, setPick] = useState<{ meal?: Meal; n: number }>({ n: 0 });
  const [sound, setSound] = useState(false);
  const [tuning, setTuning] = useState(false); // true while the needle glides: static until it lands
  const dialRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glide = useRef(0);
  const freqRef = useRef(freq);
  const audio = useRef<{ ctx: AudioContext; gain: GainNode } | null>(null);

  const near = nearest(freq);
  const station = !tuning && Math.abs(near.f - freq) <= LOCK ? near : null;
  const list = station ? RECIPES.filter((r) => r.meal === station.meal) : [];
  const item = station && pick.meal === station.meal ? pick.n : 0; // a new station starts at its first recipe
  const recipe = list.length ? list[item % list.length] : null;

  // Next recipe overall: the next one on this station, or else turn the dial to the next station (wrapping at the end).
  function nextRecipe() {
    if (!station) return;
    if (item + 1 < list.length) return setPick({ meal: station.meal, n: item + 1 });
    const next = STATIONS[(STATIONS.indexOf(station) + 1) % STATIONS.length];
    setPick({ meal: next.meal, n: 0 });
    glideTo(next.f);
  }

  const setF = useCallback((f: number) => {
    freqRef.current = f;
    setFreq(f);
  }, []);

  /**
   * Slide the needle to a frequency. The screen shows static for the whole trip and only
   * locks on when the needle lands. Longer trips take a little longer (about 0.6 to 1.2 seconds).
   */
  const glideTo = useCallback(
    (target: number, ms?: number) => {
      cancelAnimationFrame(glide.current);
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setTuning(false);
        return setF(target);
      }
      const from = freqRef.current;
      const duration = ms ?? Math.min(1200, 600 + Math.abs(target - from) * 35);
      const t0 = performance.now();
      setTuning(true);
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / duration);
        setF(from + (target - from) * (1 - Math.pow(1 - k, 3)));
        if (k < 1) glide.current = requestAnimationFrame(step);
        else setTuning(false);
      };
      glide.current = requestAnimationFrame(step);
    },
    [setF],
  );

  // On first load, a quick hiss of static, then the needle sweeps onto the first station.
  useEffect(() => {
    const t = setTimeout(() => glideTo(STATIONS[0].f, 900), 300);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(glide.current);
    };
  }, [glideTo]);

  // Static on the little screen while between stations.
  const tuned = !!station;
  useEffect(() => {
    if (tuned) return;
    const cv = canvasRef.current;
    const cx = cv?.getContext("2d");
    if (!cv || !cx) return;
    const img = cx.createImageData(cv.width, cv.height);
    let raf = 0;
    const draw = () => {
      for (let i = 0; i < img.data.length; i += 4) {
        const v = Math.random() * 255;
        img.data[i] = v;
        img.data[i + 1] = v * 0.93;
        img.data[i + 2] = v * 0.82;
        img.data[i + 3] = 255;
      }
      cx.putImageData(img, 0, 0);
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [tuned]);

  // Optional hiss, only after the visitor turns sound on.
  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    const level = !sound || tuned ? 0 : 0.12 * (1 - Math.min(1, Math.abs(near.f - freq) / 2) * 0.4);
    a.gain.gain.setTargetAtTime(level, a.ctx.currentTime, 0.05);
  }, [sound, tuned, freq, near.f]);
  useEffect(() => {
    const a = audio;
    return () => void a.current?.ctx.close();
  }, []);

  function toggleSound() {
    if (!audio.current) {
      const ctx = new AudioContext();
      const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const band = ctx.createBiquadFilter();
      band.type = "bandpass";
      band.frequency.value = 1800;
      band.Q.value = 0.7;
      const gain = ctx.createGain();
      gain.gain.value = 0;
      src.connect(band).connect(gain).connect(ctx.destination);
      src.start();
      audio.current = { ctx, gain };
    }
    setSound((s) => !s);
  }

  function fromPointer(clientX: number) {
    const r = dialRef.current!.getBoundingClientRect();
    const inner = r.width * (1 - (2 * PAD) / 100);
    const p = Math.min(1, Math.max(0, (clientX - r.left - (r.width * PAD) / 100) / inner));
    setF(MIN + p * (MAX - MIN));
  }

  function onKey(e: React.KeyboardEvent) {
    const i = station ? STATIONS.indexOf(station) : STATIONS.findIndex((s) => s.f > freq) - 1;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      glideTo(STATIONS[Math.min(STATIONS.length - 1, i + 1)].f);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      glideTo(STATIONS[Math.max(0, i - 1)].f);
    }
  }

  return (
    <div className="rounded-xl border-[1.5px] border-ink bg-paper-2 p-3.5 shadow-hard sm:p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="font-display text-xl leading-none font-extrabold">
          Rasoi FM <span className="ml-1 font-sans text-xs font-semibold text-ink-soft">Tune karo, pakao</span>
        </p>
        <span
          className={`inline-flex items-center gap-1.5 rounded-[3px] border-[1.5px] px-2 pt-1.5 pb-1 text-[11px] leading-none font-extrabold tracking-[0.04em] transition-colors ${
            tuned ? "on-air border-chai" : "border-ink text-ink-soft"
          }`}
        >
          {!tuned && <span className="size-[7px] rounded-full bg-rule" />}
          ON AIR
        </span>
      </div>

      {/* Screen */}
      <div className="grid min-h-[196px] grid-cols-[96px_1fr] gap-3 rounded-lg border-[1.5px] border-ink bg-paper p-3 sm:min-h-[220px] sm:grid-cols-[112px_1fr] sm:gap-4">
        <div className="relative aspect-[9/16] self-start overflow-hidden rounded bg-ink">
          {recipe && (
            <Link href={`/recipes/${recipe.slug}`} tabIndex={-1} aria-hidden="true">
              <img src={thumb(recipe.shortId)} alt="" className="absolute inset-0 size-full object-cover" />
            </Link>
          )}
          {/* Silent looping preview of the recipe "now playing"; a new station or recipe loads a new one */}
          {recipe && <ShortPreview key={recipe.shortId} id={recipe.shortId} />}
          <canvas
            ref={canvasRef}
            width={45}
            height={80}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 size-full [image-rendering:pixelated] ${tuned ? "hidden" : ""}`}
          />
        </div>

        <div className="flex min-w-0 flex-col" aria-live="polite">
          <p className="font-display text-[32px] leading-none font-extrabold tabular-nums sm:text-[40px]">
            {freq.toFixed(1)}
            <span className="ml-1 text-base text-ink-soft">FM</span>
          </p>
          <p className="mt-1.5 min-h-[18px] text-sm font-bold text-chai">{station ? `${station.show} · ${station.name}` : ""}</p>

          {recipe ? (
            <div className="mt-auto">
              <p className="text-xs font-bold text-ink-soft">
                Now cooking · {PLAYLIST.indexOf(recipe) + 1} of {PLAYLIST.length}
              </p>
              <p className="font-display text-[22px] leading-tight font-bold sm:text-[26px]">{recipe.title}</p>
              <p className="font-display text-lg leading-snug font-semibold text-ink-soft" lang="hi">
                {recipe.hindi}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <Link href={`/recipes/${recipe.slug}`} className="btn btn-chai btn-sm">
                  ▶ Tune in
                </Link>
                <button type="button" onClick={nextRecipe} className="btn btn-line btn-sm bg-paper">
                  Agla recipe →
                </button>
              </div>
            </div>
          ) : (
            <p className="mt-2 font-display text-xl leading-snug font-bold text-ink-soft">khrrr… tuning ho raha hai 📻</p>
          )}
        </div>
      </div>

      {/* Dial */}
      <div className="mt-4 grid items-center gap-4 sm:grid-cols-[1fr_64px]">
        <div
          ref={dialRef}
          role="slider"
          tabIndex={0}
          aria-label="Tune the radio to a kind of recipe"
          aria-valuemin={MIN}
          aria-valuemax={MAX}
          aria-valuenow={Number(freq.toFixed(1))}
          aria-valuetext={station ? `${freq.toFixed(1)} FM, ${station.name}` : `${freq.toFixed(1)} FM, static`}
          onKeyDown={onKey}
          onPointerDown={(e) => {
            cancelAnimationFrame(glide.current);
            setTuning(false);
            e.currentTarget.setPointerCapture(e.pointerId);
            fromPointer(e.clientX);
          }}
          onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && fromPointer(e.clientX)}
          onPointerUp={() => {
            const n = nearest(freqRef.current);
            const d = Math.abs(n.f - freqRef.current);
            if (d <= LOCK) setF(n.f); // already on the station: just centre the needle
            else if (d < 1.2) glideTo(n.f); // close: tune in, with a little static
          }}
          className="relative h-[92px] cursor-ew-resize touch-none overflow-hidden rounded-md border-[1.5px] border-ink bg-paper select-none"
        >
          <div className="absolute inset-x-[4%] top-[5px] z-20 h-10">
            {STATIONS.map((s, i) => (
              <button
                key={s.meal}
                type="button"
                tabIndex={-1}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => glideTo(s.f)}
                style={{ left: `${pct(s.f)}%` }}
                className={`absolute -translate-x-1/2 rounded-[3px] px-1 py-0.5 text-xs leading-none font-bold whitespace-nowrap ${
                  i % 2 ? "top-[21px]" : "top-0"
                } ${station === s ? "bg-chai text-paper" : "bg-paper text-ink"}`}
              >
                {s.name}
              </button>
            ))}
          </div>
          <div className="absolute inset-x-[4%] bottom-[26px] h-3.5 text-[11px] leading-none font-semibold text-ink-soft" aria-hidden="true">
            {[88, 92, 96, 100, 104, 108].map((f) => (
              <span key={f} className="absolute -translate-x-1/2" style={{ left: `${pct(f)}%` }}>
                {f}
              </span>
            ))}
          </div>
          <div className="dial-ticks absolute inset-x-[4%] bottom-0 h-6" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-x-[4%] inset-y-0 z-10" aria-hidden="true">
            <div className="absolute inset-y-0 -ml-[1.5px] w-[3px] bg-chai shadow-[0_0_0_1px_var(--color-paper)]" style={{ left: `${pct(freq)}%` }} />
          </div>
        </div>

        {/* Decorative tuning knob that turns with the needle */}
        <div
          aria-hidden="true"
          className="relative hidden size-16 rounded-full border-[1.5px] border-ink bg-paper shadow-hard-sm sm:block"
          style={{ transform: `rotate(${(freq - MIN) * 30}deg)` }}
        >
          <span className="absolute top-1.5 left-1/2 -ml-0.5 h-4 w-1 rounded-sm bg-chai" />
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 text-[13px] text-ink-soft">
        <span>Drag the dial or tap a station</span>
        <button type="button" onClick={toggleSound} aria-pressed={sound} className="ink-link text-ink">
          {sound ? "🔊 Awaaz off" : "🔇 Awaaz on"}
        </button>
      </div>
    </div>
  );
}
