// Single source of truth for profile facts.
// Anything marked CONFIRM needs Sunnyy's sign-off before launch.

export const SITE = {
  name: "Brown Chef India",
  person: "Sunnyy Vyas",
  // Used for share images, sitemap and SEO tags. Set NEXT_PUBLIC_SITE_URL once there's a custom domain;
  // until then Vercel's own production address is used automatically.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://chefsunnyyvyas.vercel.app"),
  tagline: "You won't find my recipes on any menu",
  promise: "Simple, Veg, Unique aur Dehati recipes",
  award: "Food Vlogger of the Year 2026", // CONFIRM: awarding body
  city: "Mumbai",
  rj: "Ex-RJ, 15+ years on air", // CONFIRM: station names and years
  collabEmail: "sunnyyvyas05@gmail.com",
  description:
    "Sunnyy Vyas, the Brown Chef. 500+ of his own veg recipes from every corner of India: simple, unique and dehati. Recipes, Shorts and brand collaborations in one place.",
};

export const SOCIAL = {
  instagram: "https://www.instagram.com/brown_chef_india/",
  youtube: "https://www.youtube.com/@brown_chef_india",
  youtubeSubscribe: "https://www.youtube.com/@brown_chef_india?sub_confirmation=1",
  facebook: "https://www.facebook.com/mj.sunny.52",
  linkedin: "https://in.linkedin.com/in/sunnyy-vyas-9b3367167",
};

export const YT_CHANNEL_ID = "UCjTSTvdoa5p6_BA8wX_pUbA";

// Numbers as of 5 Dec 2026. CONFIRM and update before launch.
export const STATS = [
  { value: "637K", label: "Instagram family", instagram: true },
  { value: "500+", label: "of his own veg recipes" },
  { value: "15+", label: "years as a radio jockey" },
  { value: "13.6M", label: "views on a single reel" },
];

// Brands seen in his public posts. CONFIRM with Sunnyy that each brand is happy for its logo to appear.
// Logos are the brands' own files from their official sites (public/brands). Disano and Tez have no
// official site we could find, so they show as a wordmark until Sunnyy shares their logo files.
// `dark`: the logo has white parts and needs a dark tile.
export type Brand = { name: string; logo?: string; dark?: boolean };
export const BRANDS: Brand[] = [
  { name: "Blowhot", logo: "/brands/blowhot.png" },
  { name: "Agaro", logo: "/brands/agaro.png" },
  { name: "Anveshan", logo: "/brands/anveshan.png" },
  { name: "Alpino", logo: "/brands/alpino.png" },
  { name: "iD Fresh Food", logo: "/brands/id-fresh.png", dark: true },
  { name: "Catch Foods", logo: "/brands/catch.png" },
  { name: "Disano" },
  { name: "Blue Tea", logo: "/brands/blue-tea.png" },
  { name: "Tez Mustard Oil" },
];

// What a brand can book. CONFIRM the list and wording with Sunnyy.
export const FORMATS = [
  { title: "Recipe integration", body: "Your product cooked into an original Sunnyy recipe, on Instagram and YouTube Shorts." },
  { title: "Dedicated reel", body: "A reel built around one product, told in his storytelling style." },
  { title: "Coupon campaigns", body: "A Sunnyy code for his audience, tracked so you can see every order it drives." },
  { title: "Events and appearances", body: "Launches, live cooking and panels. Fifteen years on radio means he is at home on a mic." },
];

export const PRESS = [
  {
    outlet: "The Times of India",
    logo: "/press/toi.png", // TOI's own mark, from the share image on its homepage
    title: "How to tell real paneer from fake",
    quote: "Chef Sunnyy Vyas, also known as Brown Chef India, said texture and taste can offer clues.",
    // CONFIRM: full article URL (YouTube About shows it truncated: .../city/delhi/analogue-alarm-how-synthetic-pan...)
    url: "https://timesofindia.indiatimes.com/city/delhi/",
  },
  {
    outlet: "House of Instagram, Mumbai",
    instagram: true, // a Meta event with no logo of its own: show the Instagram glyph
    title: "Two hours with SRK and KJo at Meta's House of Instagram",
    quote: "That's SRK for us.",
    url: "https://www.youtube.com/shorts/Pzpp0T7mN8g",
  },
];

export const COUPONS = [{ brand: "Anveshan", code: "SUNNYVYAS18", offer: "18% off on the Anveshan website and app" }];

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/recipes", label: "Recipes" },
  { href: "/watch", label: "Watch" },
  { href: "/about", label: "About" },
  { href: "/work-with-me", label: "Work with me" },
] as const;
