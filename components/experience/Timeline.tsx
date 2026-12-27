"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/components/motion/gsap";

export type Segment = { id: string; org: string; duration: string; years: number; current?: boolean };

/** The career as a bar drawn to scale. It fills as the chapters are read, and each part is a link to its chapter. */
export function Timeline({ segments }: { segments: Segment[] }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      segments.forEach((s) => {
        gsap.fromTo(
          `[data-fill="${s.id}"]`,
          { scaleX: 0 },
          { scaleX: 1, ease: "none", scrollTrigger: { trigger: document.getElementById(s.id), start: "top 45%", end: "bottom 45%", scrub: true } },
        );
      });
      // The freelance chapter changes the page's height once its images settle.
      const id = setTimeout(() => ScrollTrigger.refresh(), 800);
      return () => clearTimeout(id);
    },
    { scope: root },
  );
  return (
    <nav ref={root} aria-label="Career timeline" className="tl ui">
      <ol className="wrap flex gap-1.5">
        {segments.map((s) => (
          <li key={s.id} style={{ flex: `${s.years} 1 0%` }} className="min-w-0">
            <a href={`#${s.id}`} className="block pt-3 pb-3.5">
              <span aria-hidden className="block h-2 bg-rule">
                <span data-fill={s.id} className="block h-full origin-left scale-x-0 bg-lavender" />
              </span>
              <span className="mt-2 block truncate font-[600]">{s.org.replace(" India Advertising Ltd.", "")}</span>
              <span className="soft hidden truncate sm:block">{s.duration}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
