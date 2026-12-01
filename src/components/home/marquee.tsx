"use client";

import { useRef } from "react";
import { Drop, Heart } from "@/components/brand/marks";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

const WORDS = ["Sana", "Kefir", "Telemea", "Cașcaval", "Urdă", "Smântână", "Unt", "Iaurt", "Brânză proaspătă"];

/**
 * A ribbon of the counter. Loops forever; scrolling pushes it faster and turns
 * it with the scroll direction, like milk swirled in a churn.
 */
export function Marquee() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        const loop = gsap.to("[data-marquee-track]", { xPercent: -50, duration: 40, ease: "none", repeat: -1 });
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const boost = 1 + Math.min(4, Math.abs(self.getVelocity()) / 500);
            gsap.to(loop, { timeScale: boost * self.direction, duration: 0.35, overwrite: true });
            gsap.to(loop, { timeScale: self.direction, duration: 1.2, delay: 0.35, overwrite: false });
          },
        });
        gsap.fromTo(root.current, { rotate: -3 }, { rotate: 1.5, ease: "none", scrollTrigger: { trigger: root.current, scrub: true } });
        return () => st.kill();
      });
    },
    { scope: root },
  );

  const row = (
    <div className="flex shrink-0 items-center">
      {WORDS.map((w, i) => (
        <span key={w} className="flex items-center">
          <span className="font-display soft-italic px-5 text-[clamp(2.4rem,10vw,5.5rem)] whitespace-nowrap text-milk">{w}</span>
          {i % 2 === 0 ? <Drop className="h-7 w-6 text-butter" /> : <Heart className="h-6 w-7 text-butter" />}
        </span>
      ))}
    </div>
  );

  return (
    <div className="relative z-10 overflow-hidden py-10">
      <div ref={root} aria-hidden="true" className="surface-berry -mx-6 py-4 shadow-[0_20px_40px_-20px_rgb(90_21_32/0.6)]">
        <div data-marquee-track className="marquee-track">
          {row}
          {row}
        </div>
      </div>
    </div>
  );
}
