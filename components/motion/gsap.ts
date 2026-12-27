import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
  // Phones resize the viewport when the address bar hides; don't re-measure for that.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/** The one motion language: slow in, slow out for the frame; fast in, long settle for content. */
export const ease = { frame: "power3.inOut", content: "expo.out" };
export const OK = "(prefers-reduced-motion: no-preference)";
export const FILM = "(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";

export { gsap, ScrollTrigger, SplitText, useGSAP };
