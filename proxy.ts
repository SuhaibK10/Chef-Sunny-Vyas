import { NextResponse, type NextRequest } from "next/server";
import { RECIPES } from "@/content/recipes";

// With Cache Components, a page that calls notFound() for an unknown slug still answers 200
// (with a noindex tag). Checking the slug here first lets us send a real 404 status.
const SLUGS = new Set(RECIPES.map((r) => r.slug));

export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (slug && !SLUGS.has(decodeURIComponent(slug))) {
    return NextResponse.rewrite(new URL("/_not-found", request.url), { status: 404 });
  }
}

export const config = {
  matcher: "/recipes/:slug",
};
