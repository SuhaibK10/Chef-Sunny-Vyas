import Link from "next/link";
import { NAV, SITE } from "@/lib/site";
import { getYear } from "@/lib/daily";
import SocialLinks from "./SocialLinks";

export default async function Footer() {
  const year = await getYear();
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <p className="font-display text-5xl leading-[1.2] font-extrabold text-chai-light" lang="hi">
            ब्राउन शेफ
          </p>
          <p className="max-w-sm font-display text-xl text-paper/85">&ldquo;{SITE.tagline}.&rdquo;</p>
          <SocialLinks tone="dark" />
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2">
          <p className="mb-1 font-display text-lg font-bold text-chai-light">Explore</p>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="w-fit hover:text-chai-light">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col gap-2">
          <p className="mb-1 font-display text-lg font-bold text-chai-light">Collaborations</p>
          <p className="text-paper/75">Brands, media and events:</p>
          <a href={`mailto:${SITE.collabEmail}`} className="w-fit font-bold break-all text-chai-light hover:underline">
            {SITE.collabEmail}
          </a>
          <Link href="/work-with-me" className="mt-2 w-fit underline decoration-paper/40 underline-offset-4 hover:decoration-chai-light">
            Work with Sunnyy
          </Link>
        </div>
      </div>
      <div className="border-t border-paper/20">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-x-6 gap-y-1 px-4 py-5 text-sm text-paper/65 sm:px-6">
          <p>© {year} Sunnyy Vyas · Brown Chef India. Recipes and videos may not be reused without permission.</p>
          <p>
            Built by{" "}
            <a href="https://www.suhaibkhan.in" target="_blank" rel="noopener" className="hover:text-chai-light">
              Suhaib Khan
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
