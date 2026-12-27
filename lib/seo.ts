import type { Metadata } from "next";
import { site } from "./site";
import type { Img } from "./types";

export function pageMeta({ title, description, path, image }: { title: string; description: string; path: string; image?: Img }): Metadata {
  const images = image ? [{ url: image.src, width: image.w, height: image.h, alt: image.alt }] : undefined;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${site.name}`, description, url: path, siteName: site.name, locale: "en_IN", type: "website", images },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, images: images?.map((i) => i.url) },
  };
}

/** Serialise JSON-LD safely for a <script> tag (escapes `<` so content can't close the tag). */
export const ld = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

export const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: site.role,
  address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressCountry: "IN" },
  sameAs: site.socials.filter((s) => s.label !== "WhatsApp").map((s) => s.href),
  knowsAbout: ["Next.js", "React", "TypeScript", "MongoDB", "REST API design", "UI engineering"],
};
