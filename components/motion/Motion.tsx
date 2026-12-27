"use client";

import { useRef, type ReactNode } from "react";
import { gsap, OK, ease, SplitText, useGSAP } from "./gsap";

/**
 * Shared scroll behaviour for a page. Mark elements in server components:
 *   data-lines            text rises line by line out of its own mask
 *   data-wipe="up|left"   a picture is uncovered
 *   data-drift="12"       a picture travels inside its frame (percent), for depth
 *   data-grow             a frame opens from a small window to its full size as it scrolls in
 * Everything is visible without JavaScript; initial states are set here, never in CSS.
 */
export function Motion({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(OK, () => {
        const q = gsap.utils.selector(root);
        const below = (el: Element) => el.getBoundingClientRect().top > innerHeight * 0.9;

        q("[data-lines]").filter(below).forEach((el) => {
          SplitText.create(el, {
            type: "lines",
            aria: "none", // whole lines still read as text
            mask: "lines",
            linesClass: "ln",
            autoSplit: true,
            onSplit: (s) =>
              gsap.from(s.lines, { yPercent: 130, duration: 1.1, ease: ease.content, stagger: 0.08, scrollTrigger: { trigger: el, start: "top 88%", once: true } }),
          });
        });

        q<HTMLElement>("[data-wipe]").filter(below).forEach((el) => {
          const from = el.dataset.wipe === "left" ? "inset(0 100% 0 0)" : "inset(100% 0 0 0)";
          gsap.fromTo(el, { clipPath: from }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: ease.frame, scrollTrigger: { trigger: el, start: "top 85%", once: true } });
        });

        q<HTMLElement>("[data-drift]").forEach((el) => {
          const d = Number(el.dataset.drift) || 10;
          gsap.fromTo(el, { yPercent: -d / 2, scale: 1 + d / 100 }, { yPercent: d / 2, scale: 1 + d / 100, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
        });

        q("[data-grow]").forEach((el) => {
          gsap.fromTo(el, { clipPath: "inset(0% 38% 46% 38%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: el, start: "top 80%", end: "top 8%", scrub: 0.5 } });
        });
      });
    },
    { scope: root },
  );
  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
