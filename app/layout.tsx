import type { Metadata, Viewport } from "next";
import { Eczar, Martel_Sans } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Cloche from "@/components/Cloche";

const eczar = Eczar({ weight: ["500", "600", "700", "800"], subsets: ["latin", "devanagari"], variable: "--font-eczar", display: "swap" });
const martel = Martel_Sans({ weight: ["400", "600", "700", "800"], subsets: ["latin", "devanagari"], variable: "--font-martel", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | ${SITE.person}`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  openGraph: {
    title: `${SITE.name} | ${SITE.person}`,
    description: SITE.description,
    siteName: SITE.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f2ead8" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${eczar.variable} ${martel.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 rounded bg-ink px-3 py-1 text-paper"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <Cloche />
      </body>
    </html>
  );
}
