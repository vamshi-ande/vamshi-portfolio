"use client";

import { useRef, type ReactNode } from "react";
import { FILM, gsap, useGSAP } from "@/components/motion/gsap";

/** Vertical scroll carries a row of pictures sideways on large screens. Elsewhere it's an ordinary column. */
export function Gallery({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLUListElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(FILM, () => {
        const el = row.current!;
        const far = () => el.scrollWidth - innerWidth;
        gsap.to(el, { x: () => -far(), ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${far()}`, pin: true, scrub: 0.5, invalidateOnRefresh: true, anticipatePin: 1, refreshPriority: 1 } });
      });
    },
    { scope: root },
  );
  return (
    <div ref={root} className="reel">
      <ul
        ref={row}
        onFocus={(e) => {
          // Keep a keyboard-focused picture on screen while the row is pinned.
          if (!matchMedia(FILM).matches) return;
          root.current!.scrollLeft = 0;
          const r = (e.target as HTMLElement).getBoundingClientRect();
          if (r.left < 0 || r.right > innerWidth) scrollBy({ top: r.left - innerWidth * 0.2 });
        }}
      >
        {children}
      </ul>
    </div>
  );
}
