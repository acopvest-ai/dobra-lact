"use client";

import Lenis from "lenis";
import { useEffect, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Lenis inertia on wheel and trackpad; phones keep their native touch scroll
 * (it feels right and costs nothing). One clock: Lenis runs on the GSAP ticker,
 * so ScrollTrigger and Lenis never drift apart.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh, { once: true });
    const late = window.setTimeout(refresh, 1200);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => window.clearTimeout(late);
    }

    const lenis = new Lenis({ lerp: 0.09, anchors: { offset: -64 } });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    return () => {
      window.clearTimeout(late);
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}

/** Scroll to an in-page anchor through Lenis when it runs, natively otherwise. */
export function scrollToHash(hash: string) {
  const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return;
  if (lenis) lenis.scrollTo(target, { offset: -64, duration: 1.4 });
  else target.scrollIntoView({ behavior: "smooth" });
}
