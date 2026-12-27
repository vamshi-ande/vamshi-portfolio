import { NextResponse, type NextRequest } from "next/server";
import { caseStudies } from "@/lib/projects";

const slugs = new Set(caseStudies.map((c) => c.slug));

/**
 * Under Cache Components the case-study shell streams with a 200 before the page can call notFound(),
 * so unknown slugs are rejected here, before rendering starts. Rewriting to a path no route matches
 * serves the site's 404 page with a real 404 status.
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (slug && !slugs.has(slug)) return NextResponse.rewrite(new URL("/__not-found", request.url));
}

export const config = { matcher: "/work/:slug" };
