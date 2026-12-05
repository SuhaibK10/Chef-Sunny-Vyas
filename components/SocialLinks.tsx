import type { CSSProperties } from "react";
import { SOCIAL } from "@/lib/site";
import { FacebookIcon, InstagramIcon, LinkedInIcon, YouTubeIcon } from "./Icons";

const socials = [
  { href: SOCIAL.instagram, label: "Instagram", Icon: InstagramIcon, tint: "#fde4ef" },
  { href: SOCIAL.youtube, label: "YouTube", Icon: YouTubeIcon, tint: "#ffe2e6" },
  { href: SOCIAL.facebook, label: "Facebook", Icon: FacebookIcon, tint: "#e2ecff" },
  { href: SOCIAL.linkedin, label: "LinkedIn", Icon: LinkedInIcon, tint: "#dfedf9" },
];

/**
 * Sunnyy's social channels as square tiles. On hover a tile lifts off the page (hard shadow),
 * takes a soft tint of the brand's colour, and the logo does a 3D coin-flip. See `.social-tile`.
 */
export default function SocialLinks({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <div className="flex gap-2.5">
      {socials.map(({ href, label, Icon, tint }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener"
          aria-label={label}
          style={{ "--tint": tint } as CSSProperties}
          className={`social-tile grid size-11 place-items-center rounded border-[1.5px] ${
            tone === "dark" ? "social-tile-dark border-paper/30" : "border-ink bg-paper-3"
          }`}
        >
          <Icon />
        </a>
      ))}
    </div>
  );
}
