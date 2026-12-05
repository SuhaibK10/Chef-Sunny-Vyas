import { STARTERS, buildPrompt, findRecipes, offlineReply, takeQuota, toChatRecipe, type ChatTurn } from "@/lib/chat";
import { SITE } from "@/lib/site";

const DEFAULT_MODELS = ["google/gemma-4-31b-it:free", "google/gemma-4-26b-a4b-it:free", "openrouter/free"];

function modelList() {
  const fromEnv = (process.env.OPENROUTER_MODELS ?? "").split(",").map((m) => m.trim()).filter(Boolean);
  return fromEnv.length ? fromEnv : DEFAULT_MODELS;
}

type Body = { message?: unknown; history?: unknown };
type Mode = "starter" | "ai" | "demo" | "limit";

export async function POST(request: Request) {
  let body: Body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Send JSON like { \"message\": \"...\" }" }, { status: 400 });
  }

  const message = typeof body.message === "string" ? body.message.trim().slice(0, 500) : "";
  if (!message) return Response.json({ error: "Message is empty." }, { status: 400 });

  const reply = (text: string, recipes: ReturnType<typeof findRecipes>, mode: Mode) =>
    Response.json({ reply: text, recipes: recipes.map(toChatRecipe), mode });

  // Starter buttons have ready answers: no AI call, no quota used.
  const starter = STARTERS[message];
  if (starter) return reply(starter.reply, starter.recipes, "starter");

  const matches = findRecipes(message);

  const key = process.env.OPENROUTER_API_KEY;
  if (!key) return reply(offlineReply(matches), matches, "demo");

  const visitor = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (!takeQuota(visitor)) {
    return reply("Rasoi abhi band hai, kal aana 😇 Tab tak ye recipes dekh lo:", matches.length ? matches : [], "limit");
  }

  // Previous turns (trimmed) so follow-ups like "aur kuch?" make sense.
  const history: ChatTurn[] = Array.isArray(body.history)
    ? (body.history as ChatTurn[])
        .filter((t) => (t?.role === "user" || t?.role === "assistant") && typeof t.content === "string")
        .slice(-4)
        .map((t) => ({ role: t.role, content: t.content.slice(0, 600) }))
    : [];

  try {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        "HTTP-Referer": SITE.url,
        "X-Title": SITE.name,
      },
      body: JSON.stringify({
        models: modelList(),
        // Instructions go inside the user turn: some free models ignore a separate system message.
        messages: [...history, { role: "user", content: buildPrompt(message, matches) }],
        max_tokens: 350,
        temperature: 0.7,
      }),
      signal: AbortSignal.timeout(25_000),
    });
    if (!res.ok) throw new Error(`OpenRouter ${res.status}: ${(await res.text()).slice(0, 200)}`);
    const data = await res.json();
    const text: string | undefined = data?.choices?.[0]?.message?.content?.trim();
    if (!text) throw new Error("OpenRouter returned no text");

    // Show cards for recipes the answer actually mentions; otherwise the top two matches.
    const mentioned = matches.filter((r) => text.toLowerCase().includes(r.title.toLowerCase()));
    return reply(text, mentioned.length ? mentioned : matches.slice(0, 2), "ai");
  } catch (err) {
    console.error("[chat]", err);
    return reply(offlineReply(matches), matches, "demo");
  }
}
