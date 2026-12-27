"use client";

import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import { FILM, gsap, useGSAP } from "@/components/motion/gsap";
import type { Img } from "@/lib/types";

/** A pinned screen whose picture is replaced from below as you scroll. On small screens the pictures simply follow each other. */
export function Reel({ shots }: { shots: (Img & { caption: string })[] }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(FILM, () => {
        const items = gsap.utils.toArray<HTMLElement>("figure", root.current);
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.5 } });
        items.slice(1).forEach((el, i) => {
          tl.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power2.inOut" }, i * 1.5 + 0.4);
          tl.fromTo(el.querySelector("img"), { yPercent: 14 }, { yPercent: 0, duration: 1, ease: "power2.inOut" }, "<");
        });
        tl.set({}, {}, "+=0.5");
      });
    },
    { scope: root },
  );
  return (
    <div ref={root} className="swap" style={{ "--n": shots.length } as CSSProperties}>
      <div className="swap-stage">
        {shots.map((s, i) => (
          <figure key={s.src} className="pic">
            <Image src={s.src} alt={s.alt} width={s.w} height={s.h} sizes="(min-width: 1024px) 74vw, 92vw" loading={i ? "lazy" : "eager"} />
            <figcaption className="ui">{s.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
