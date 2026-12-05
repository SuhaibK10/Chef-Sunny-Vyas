import type { Metadata } from "next";
import { getShorts } from "@/lib/youtube";
import { SOCIAL } from "@/lib/site";
import ShortsRail from "@/components/ShortsRail";
import { YouTubeIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Watch",
  description: "Every Brown Chef India Short in one place: the newest, the most loved, recipes and stories.",
};

export default async function WatchPage() {
  const shorts = await getShorts();
  const loved = [...shorts].sort((a, b) => b.views - a.views);
  const recipes = shorts.filter((s) => s.recipe);
  const stories = shorts.filter((s) => s.kind === "story" || s.kind === "collab");

  return (
    <div className="min-h-screen">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-4 py-14 sm:px-6">
        <header className="rule-double-b flex flex-wrap items-end justify-between gap-6 pb-8">
          <div className="flex flex-col gap-3">
            <p className="kicker">Dekho aur banao</p>
            <h1 className="font-display text-6xl leading-none font-extrabold sm:text-7xl">Watch</h1>
            <p className="max-w-xl text-lg text-ink-soft">{shorts.length} Shorts and counting. Tap any one to play it full screen, then swipe for the next.</p>
          </div>
          <a href={SOCIAL.youtubeSubscribe} target="_blank" rel="noopener" className="btn btn-chai">
            <YouTubeIcon /> Subscribe on YouTube
          </a>
        </header>
        <ShortsRail id="w-latest" eyebrow="Naya naya" title="Latest" shorts={shorts.slice(0, 20)} />
        <ShortsRail id="w-loved" eyebrow="Sabse zyada dekhe gaye" title="Most loved" shorts={loved.slice(0, 20)} />
        <ShortsRail id="w-recipes" eyebrow="Watch, then cook" title="With full recipe pages" shorts={recipes} />
        <ShortsRail id="w-stories" eyebrow="Beyond the kitchen" title="Stories and collabs" shorts={stories} />
        <ShortsRail id="w-all" eyebrow="Purane bhi, pyaare bhi" title="Everything else" shorts={shorts.slice(20)} />
      </div>
    </div>
  );
}
