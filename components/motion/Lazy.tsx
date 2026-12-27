"use client";

import { LazyMotion } from "motion/react";
import type { ReactNode } from "react";

const features = () => import("./features").then((m) => m.default);

/** Motion's animation engine arrives after the page does. Components use `motion/react-m`, which waits for it. */
export const Lazy = ({ children }: { children: ReactNode }) => (
  <LazyMotion features={features} strict>
    {children}
  </LazyMotion>
);
