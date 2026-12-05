import "server-only";
import { RECIPES, mealOf, type Recipe } from "@/content/recipes";
import { SITE } from "@/lib/site";

export type ChatRecipe = { slug: string; title: string; hindi: string; shortId: string };
export type ChatTurn = { role: "user" | "assistant"; content: string };

export const toChatRecipe = (r: Recipe): ChatRecipe => ({ slug: r.slug, title: r.title, hindi: r.hindi, shortId: r.shortId });

// ---------- Recipe search (no AI, no cost) ----------

const SYNONYMS: Record<string, string[]> = {
  "no-onion-garlic": ["onion", "garlic", "lasan", "pyaz", "pyaaz", "jain", "satvik", "sattvik", "navratri"],
  mithai: ["sweet", "meetha", "mitha", "dessert", "laddoo", "ladoo", "diwali"],
  chutney: ["chutney", "chatni", "dip"],
  snacks: ["snack", "nashta", "pakoda", "pakode", "evening", "chai", "party", "starter"],
  dal: ["dal", "daal", "moong", "protein", "lentil"],
  chawal: ["rice", "chawal", "prasad", "prasadam"],
  pav: ["pav", "bun", "street", "mumbai"],
  sabzi: ["sabzi", "sabji", "subzi", "curry", "gravy", "dinner", "lunch", "tiffin", "dabba"],
};

function haystack(r: Recipe) {
  return [
    r.title, r.hindi, r.note, r.region ?? "", r.meal, mealOf(r.meal).label,
    ...(r.tips ?? []), r.serveWith ?? "",
    ...(r.ingredients?.flatMap((g) => g.items) ?? []),
    ...r.diet,
  ].join(" ").toLowerCase();
}
const INDEX = RECIPES.map((r) => ({ r, text: haystack(r) }));

// Everyday Hinglish/English filler that should never decide a match.
const STOP = new Set(
  "kuch kya kyaa hai hain mein main mujhe sirf bas aaj abhi banau banaun banana banaye chahiye chaiye koi wala wali wale aur bhi the and for with what make some want today please recipe recipes".split(" "),
);
const NO_ONION = /\b(no|bina|without|binaa|na|nahi|nahin)\s+(onion|garlic|lasan|lahsun|pyaz|pyaaz)|\b(jain|satvik|sattvik|navratri|vrat)\b/i;

export function findRecipes(query: string, n = 4): Recipe[] {
  const q = query.toLowerCase().normalize("NFKC");
  const words = q.split(/[^\p{L}\p{N}-]+/u).filter((w) => w.length > 2 && !STOP.has(w));
  const pool = NO_ONION.test(q) ? INDEX.filter(({ r }) => r.diet.includes("no-onion-garlic")) : INDEX;
  if (!words.length) return [];
  const scored = pool.map(({ r, text }) => {
    let score = 0;
    for (const w of words) {
      if (r.title.toLowerCase().includes(w) || r.hindi.includes(w)) score += 5;
      else if (text.includes(w)) score += 2;
      for (const [tag, syns] of Object.entries(SYNONYMS)) {
        if (syns.some((s) => w.startsWith(s) || s.startsWith(w))) {
          if (r.meal === tag || (r.diet as string[]).includes(tag)) score += 3;
        }
      }
    }
    if (r.status === "full") score += 0.5; // prefer recipes with written steps
    return { r, score };
  });
  const ranked = scored.filter((s) => s.score >= 2).sort((a, b) => b.score - a.score);
  const top = ranked[0]?.score ?? 0;
  // Drop weak tag-alongs: keep results scoring at least 40% of the best match.
  return ranked.filter((s) => s.score >= top * 0.4).slice(0, n).map((s) => s.r);
}

// ---------- Starter buttons: answered without calling the AI ----------

const pick = (...slugs: string[]) => slugs.map((s) => RECIPES.find((r) => r.slug === s)!).filter(Boolean);

export const STARTERS: Record<string, { reply: string; recipes: Recipe[] }> = {
  "Aaj kya banau?": {
    reply: "Aaj Aloo Rassa banao. Behad simple aur wholesome. Bas ek baat: aloo gravy mein jaane ke baad zyada chalana nahi, warna melt ho jayenge 😅 Banakar batana, thik hai? 😇",
    recipes: pick("aloo-rassa", "karela-rava-fry"),
  },
  "No onion-garlic dinner": {
    reply: "Do options hain. Hing wale Moong: kam masale, sahi process, bas. Ya phir Bengal ka Bhapa Begun, na lasan na onion, aur khushboo gazab ki.",
    recipes: pick("hing-wale-moong", "bhapa-begun"),
  },
  "Tiffin ideas": {
    reply: "Tiffin ke liye Sunnyy wali Gobhi best hai: paani kam se kam, gravy nahi banani. Saath mein Chana Chatpata, sirf 2 masale wale, paratha ke saath kamaal.",
    recipes: pick("sunnyy-wali-gobhi", "chana-chatpata"),
  },
  "Chai ke saath kya?": {
    reply: "Chai chadha do, jab tak chai banegi Pohe ke Laddoo bhi ban jayenge. Kuch namkeen chahiye to Kara Vadai ya Padwal ke Pakode!",
    recipes: pick("pohe-ke-laddoo", "kara-vadai", "padwal-ke-pakode"),
  },
};

// ---------- Prompt ----------

export function buildPrompt(question: string, matches: Recipe[]): string {
  const cards = matches
    .map((r) =>
      [
        `- ${r.title} (${r.hindi}), category: ${mealOf(r.meal).label}${r.region ? `, region: ${r.region}` : ""}${r.diet.length ? ", no onion no garlic" : ""}`,
        `  Sunnyy's note: ${r.note}`,
        r.tips?.length ? `  Tips: ${r.tips.join(" ")}` : "",
        r.ingredients ? `  Ingredients: ${r.ingredients.flatMap((g) => g.items).join("; ")}` : "  (Full written recipe not published yet; the steps are in his Short.)",
      ].filter(Boolean).join("\n"),
    )
    .join("\n");

  return `You are "Sunnyy's AI Rasoi", the AI kitchen helper on the website of ${SITE.person} (Brown Chef India), a Mumbai home-cooking creator and ex-radio jockey. His food: ${SITE.promise}. Everything is vegetarian.

How to answer:
- Reply in the visitor's language. Default to warm Hinglish (Hindi in Roman letters mixed with English), like Sunnyy talks. If they write in Hindi or Marathi script, reply in that script. If they write in English, reply in English with a little Hinglish flavour.
- Keep it short: 2 to 4 sentences. Friendly, a little playful.
- Recommend ONLY recipes from the list below, by their exact English title. Never invent recipes, quantities or steps. If a written recipe is not published, say the steps are in his Short.
- If nothing in the list fits, say so kindly and suggest the closest one, or suggest browsing all recipes.
- You are an AI helper, not Sunnyy himself. Never claim to be him.
- No medical or health-treatment claims. For allergies or health conditions, suggest asking a doctor.
- Stay on food and cooking. For brand collaborations, point to the "Work with me" page.
- You may end with his sign-off: "Banakar batana, thik hai? 😇"

Recipes you can recommend:
${cards || "(No close matches. Suggest browsing the Recipes page.)"}

Visitor's message: ${question}`;
}

// ---------- Fallback reply when the AI is unavailable ----------

export function offlineReply(matches: Recipe[]): string {
  if (!matches.length) return "Hmm, iska jawab abhi mere paas nahi hai. Recipes page par saari recipes dekho, kuch na kuch pasand aa jayega! 😇";
  const [top] = matches;
  const tip = top.tips?.[0] ? ` Sunnyy ki tip: ${top.tips[0]}` : "";
  return `Ye try karo: ${top.title}.${tip} Banakar batana, thik hai? 😇`;
}

// ---------- Simple per-visitor daily limit (in memory, per server instance) ----------

const DAILY_LIMIT_PER_VISITOR = 15;
const DAILY_LIMIT_SITE = 900; // stays under OpenRouter's 1,000/day free tier (after the one-time $10 credit)
const visitors = new Map<string, { day: number; count: number }>();
const site = { day: 0, count: 0 };

export function takeQuota(visitor: string): boolean {
  const day = Math.floor(Date.now() / 86_400_000);
  if (site.day !== day) Object.assign(site, { day, count: 0 });
  const v = visitors.get(visitor);
  const entry = v && v.day === day ? v : { day, count: 0 };
  if (entry.count >= DAILY_LIMIT_PER_VISITOR || site.count >= DAILY_LIMIT_SITE) return false;
  entry.count++;
  site.count++;
  visitors.set(visitor, entry);
  if (visitors.size > 5000) visitors.clear(); // keep memory bounded
  return true;
}
