"use client";

import * as m from "motion/react-m";
import Link from "next/link";
import type { ReactNode } from "react";

const MotionLink = m.create(Link);
const t = { duration: 0.35, ease: [0.76, 0, 0.18, 1] as const };

/** The site's button. A violet block slides across; the square opens into an arrow. */
export function Action({ href, children, external, download, light }: { href: string; children: ReactNode; external?: boolean; download?: boolean; light?: boolean }) {
  const look = `ui relative inline-flex min-h-14 items-center gap-4 overflow-hidden border px-6 text-[1.0625rem] font-[600] ${light ? "border-ink text-ink" : "border-lavender text-paper"}`;
  const inner = (
    <>
      <m.span aria-hidden className="absolute inset-0 origin-left bg-violet" variants={{ rest: { scaleX: 0 }, on: { scaleX: 1 } }} transition={t} />
      <m.span className="relative" variants={{ rest: { color: light ? "#110c13" : "#efe9f1" }, on: { color: "#ffffff" } }} transition={t}>
        {children}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </m.span>
      <m.span aria-hidden className={`relative size-2.5 ${light ? "bg-ink" : "bg-lavender"}`} variants={{ rest: { rotate: 0, x: 0 }, on: { rotate: 90, x: 6, backgroundColor: "#ffffff" } }} transition={t} />
    </>
  );
  const states = { initial: "rest", animate: "rest", whileHover: "on", whileFocus: "on", whileTap: "on" };
  if (external || download || href.startsWith("mailto:"))
    return (
      <m.a href={href} download={download} {...(external && { target: "_blank", rel: "noopener noreferrer" })} className={look} {...states}>
        {inner}
      </m.a>
    );
  return (
    <MotionLink href={href} className={look} {...states}>
      {inner}
    </MotionLink>
  );
}
