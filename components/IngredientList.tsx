"use client";

import { useState } from "react";
import type { IngredientGroup } from "@/content/recipes";
import { scaleLine } from "@/lib/scale";

/** Ingredients with tick boxes and a 1x / 2x / 3x scaler. */
export default function IngredientList({ groups }: { groups: IngredientGroup[] }) {
  const [factor, setFactor] = useState(1);
  const [done, setDone] = useState<Set<string>>(new Set());

  const toggle = (key: string) =>
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-3xl font-extrabold">Ingredients</h2>
        <div role="group" aria-label="Scale the recipe" className="flex overflow-hidden rounded border-[1.5px] border-ink">
          {[1, 2, 3].map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={factor === f}
              onClick={() => setFactor(f)}
              className={`px-4 py-1.5 text-sm font-bold transition-colors not-last:border-r-[1.5px] not-last:border-ink ${factor === f ? "bg-ink text-paper" : "bg-paper-3 text-ink-soft hover:text-ink"}`}
            >
              {f}x
            </button>
          ))}
        </div>
      </div>
      {factor > 1 && <p className="-mt-2 text-sm text-ink-soft">Quantities multiplied by {factor}. Salt and spices: taste and adjust.</p>}

      {groups.map((g, gi) => (
        <div key={gi} className="flex flex-col gap-1">
          {g.group && <h3 className="mb-1 font-display text-lg font-bold text-chai">{g.group}</h3>}
          <ul className="flex flex-col">
            {g.items.map((item, ii) => {
              const key = `${gi}-${ii}`;
              const checked = done.has(key);
              return (
                <li key={key}>
                  <label className="flex cursor-pointer items-start gap-3 border-b border-rule py-2.5">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggle(key)}
                      className="mt-1 size-[18px] shrink-0 accent-[#8a4b24]"
                    />
                    <span className={checked ? "text-ink-soft line-through" : ""}>{scaleLine(item, factor)}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
