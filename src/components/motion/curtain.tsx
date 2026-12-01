"use client";

import { useRef } from "react";
import { Crest } from "@/components/brand/marks";
import { Wave } from "@/components/ui/wave";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/**
 * First paint: a glass of milk. The crest beats once, then the milk drains
 * down off the screen with a wave on its edge and the dawn shows through.
 * Only rendered with JS + motion (see .curtain in globals.css).
 */
export function Curtain() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        gsap
          .timeline({ onComplete: () => gsap.set(el, { display: "none" }) })
          .from("[data-curtain-mark]", { scale: 0.6, autoAlpha: 0, duration: 0.45, ease: "back.out(2.2)" })
          .to("[data-curtain-mark]", { scale: 1.08, duration: 0.16, yoyo: true, repeat: 1, ease: "power1.inOut" })
          .to("[data-curtain-mark]", { autoAlpha: 0, y: 30, duration: 0.3, ease: "power2.in" }, "+=0.02")
          .to(el, { yPercent: 115, duration: 0.95, ease: "pour" }, "<0.05");
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden="true" className="curtain fixed inset-0 z-[80] items-center justify-center">
      <div className="absolute inset-x-0 -top-12 h-12 sm:-top-16 sm:h-16">
        <Wave color="var(--milk)" className="!h-full" speed={4} />
      </div>
      <div className="surface-milk absolute inset-0" />
      <div data-curtain-mark className="relative flex flex-col items-center gap-3">
        <Crest className="h-20 w-auto drop-shadow-[0_10px_20px_rgb(90_21_32/0.3)]" />
        <span className="type-hand text-3xl text-berry">bună dimineața!</span>
      </div>
    </div>
  );
}
