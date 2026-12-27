import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/projects";
import { nav, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...nav.map((n) => ({ url: n.href === "/" ? site.url : `${site.url}${n.href}`, changeFrequency: "monthly" as const, priority: n.href === "/" ? 1 : 0.8 })),
    ...caseStudies.map((c) => ({ url: `${site.url}/work/${c.slug}`, changeFrequency: "yearly" as const, priority: c.kind === "platform" ? 0.8 : 0.6 })),
  ];
}
