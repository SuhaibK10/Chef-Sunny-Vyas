import type { ComponentType, CSSProperties } from "react";
import { SOCIAL } from "@/lib/site";
import { FacebookIcon, InstagramIcon, LinkedInIcon, YouTubeIcon } from "./Icons";

// White, one-colour versions of the logos, shown on the brand-coloured hover background.
const mono = { viewBox: "0 0 24 24", className: "size-5", "aria-hidden": true } as const;
const InstagramWhite = () => (
  <svg {...mono} fill="none" stroke="currentColor" strokeWidth="1.9">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);
const YouTubeWhite = () => (
  <svg {...mono} fill="currentColor">
    <path
      fillRule="evenodd"
      d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15.1V8.9L15.5 12Z"
    />
  </svg>
);
const FacebookWhite = () => (
  <svg {...mono} fill="currentColor">
    <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4A20 20 0 0 0 14.3 4c-2.2 0-3.7 1.3-3.7 3.8v2.7H8.1v3h2.5V21Z" />
  </svg>
);
const LinkedInWhite = () => (
  <svg {...mono} fill="currentColor">
    <path d="M4.5 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM3 9h3v12H3Zm6 0h2.9v1.7c.4-.8 1.4-1.9 3.4-1.9 3.3 0 3.7 2.2 3.7 5V21h-3v-6.4c0-1.5 0-3.3-2-3.3s-2.1 1.5-2.1 3.2V21H9Z" />
  </svg>
);

const socials: { href: string; label: string; Icon: ComponentType; White: ComponentType; brand: string }[] = [
  {
    href: SOCIAL.instagram,
    label: "Instagram",
    Icon: InstagramIcon,
    White: InstagramWhite,
    brand: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285aeb 90%)",
  },
  { href: SOCIAL.youtube, label: "YouTube", Icon: YouTubeIcon, White: YouTubeWhite, brand: "#ff0033" },
  { href: SOCIAL.facebook, label: "Facebook", Icon: FacebookIcon, White: FacebookWhite, brand: "#0866ff" },
  { href: SOCIAL.linkedin, label: "LinkedIn", Icon: LinkedInIcon, White: LinkedInWhite, brand: "#0a66c2" },
];

/**
 * Sunnyy's social channels as square tiles. On hover a tile lifts off the page (hard shadow),
 * fills with the brand's own colour, and the logo coin-flips from colour to white. See `.social-tile`.
 */
export default function SocialLinks({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <div className="flex gap-2.5">
      {socials.map(({ href, label, Icon, White, brand }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener"
          aria-label={label}
          style={{ "--brand": brand } as CSSProperties}
          className={`social-tile grid size-11 place-items-center rounded border-[1.5px] text-white ${
            tone === "dark" ? "social-tile-dark border-paper/30" : "border-ink bg-paper-3"
          }`}
        >
          <span className="social-face social-face-colour">
            <Icon />
          </span>
          <span className="social-face social-face-white">
            <White />
          </span>
        </a>
      ))}
    </div>
  );
}
