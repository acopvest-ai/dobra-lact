"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

/* One registration point. Import gsap from here, never from "gsap" directly. */
gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, useGSAP);

/*
 * Brand eases.
 * "cream": a thick, slow settle, like cream finding its level.
 * "pour":  a quick start that eases into a long, soft finish.
 */
CustomEase.create("cream", "0.16,1,0.3,1");
CustomEase.create("pour", "0.65,0,0.2,1");

if (typeof window !== "undefined") {
  /* Phones are most of the traffic: the address bar must not re-layout every pin. */
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const DESKTOP = "(min-width: 1024px)";

/** Seconds until the milk curtain has drained enough for intro motion to play in view. */
export const CURTAIN_REVEAL = 0.7;

export { gsap, ScrollTrigger, SplitText, useGSAP };
