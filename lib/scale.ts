// Multiplies the first quantity in an ingredient line.
// "½ cup poha" ×2 → "1 cup poha", "5–6 kali mirch" ×2 → "10–12 kali mirch",
// "Ginger: ½ inch" ×3 → "Ginger: 1½ inch". Lines without a number ("Salt to taste") are left alone.

const UNICODE: Record<string, number> = { "¼": 0.25, "½": 0.5, "¾": 0.75, "⅓": 1 / 3, "⅔": 2 / 3 };
const NUM = String.raw`(?:\d+\s*[¼½¾⅓⅔]|\d+\/\d+|\d+(?:\.\d+)?|[¼½¾⅓⅔])`;
const QTY = new RegExp(`(${NUM})(\\s*[–-]\\s*(${NUM}))?`);

function parse(t: string): number {
  t = t.replace(/\s+/g, "");
  const mixed = t.match(/^(\d+)([¼½¾⅓⅔])$/);
  if (mixed) return Number(mixed[1]) + UNICODE[mixed[2]];
  if (t in UNICODE) return UNICODE[t];
  if (t.includes("/")) {
    const [a, b] = t.split("/").map(Number);
    return a / b;
  }
  return Number(t);
}

function format(n: number): string {
  const whole = Math.floor(n + 1e-9);
  const frac = n - whole;
  const fracs: [number, string][] = [[0, ""], [0.25, "¼"], [1 / 3, "⅓"], [0.5, "½"], [2 / 3, "⅔"], [0.75, "¾"], [1, ""]];
  let best = fracs[0];
  for (const f of fracs) if (Math.abs(f[0] - frac) < Math.abs(best[0] - frac)) best = f;
  const w = best[0] === 1 ? whole + 1 : whole;
  if (Math.abs(best[0] - frac) > 0.09) return String(Math.round(n * 10) / 10); // not a friendly fraction
  return w === 0 ? best[1] || "0" : `${w}${best[1]}`;
}

export function scaleLine(line: string, factor: number): string {
  if (factor === 1) return line;
  return line.replace(QTY, (_m, a: string, range: string | undefined, b: string | undefined) => {
    const first = format(parse(a) * factor);
    return range && b ? `${first}–${format(parse(b) * factor)}` : first;
  });
}
