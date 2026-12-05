# Brown Chef India

Official website of Sunnyy Vyas (@brown_chef_india). Built by Weblicate with Next.js 16 (Cache Components), React 19, TypeScript and Tailwind CSS 4.

## Run it

```bash
pnpm install
cp .env.example .env.local   # then fill in the keys
pnpm dev                     # http://localhost:3000
pnpm build && pnpm start     # production check
```

| Variable | Needed for | Without it |
|---|---|---|
| `YOUTUBE_API_KEY` | All Shorts with live view counts | Public RSS feed (latest 15) + bundled list |
| `OPENROUTER_API_KEY` | AI replies in the cloche chat | Demo mode: recipe suggestions, no AI |
| `OPENROUTER_MODELS` | Model fallback order | Gemma 4 31B → Gemma 4 26B → `openrouter/free` |
| `NEXT_PUBLIC_SITE_URL` | SEO tags, sitemap | `https://brown-chef-india.vercel.app` |

## Where things live

| Path | What |
|---|---|
| `content/recipes.ts` | The 15 recipes (v1 "database"; moves to a CMS in Phase 2) |
| `content/shorts.ts` | Snapshot of his Shorts, used as the backup list |
| `lib/site.ts` | Profile facts, stats, brands, links. Lines marked `CONFIRM` need Sunnyy's sign-off |
| `lib/youtube.ts` | Fetches Shorts, cached hourly (`"use cache"`) |
| `lib/chat.ts`, `app/api/chat/route.ts` | Cloche chatbot: recipe search, prompt, quota |
| `proxy.ts` | Sends a real 404 for unknown recipe URLs |

## Content rule

Never invent a recipe in Sunnyy's name. Ingredients and steps are added only when he or his team has written them.
