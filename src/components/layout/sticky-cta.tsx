"use client";

import { useRef } from "react";
import { Arrow, Pin } from "@/components/brand/marks";
import { mapsUrl } from "@/components/layout/nav";
import { scrollToHash } from "@/components/motion/smooth-scroll";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Thumb-zone bar for phones: the products and the way to the dairy, always one
 * tap away once the visitor is past the first screen. Hidden on desktop, where
 * the header carries both.
 */
export function StickyCta() {
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = bar.current;
    if (!el) return;
    gsap.set(el, { yPercent: 160 });
    const st = ScrollTrigger.create({
      start: () => window.innerHeight * 1.2,
      end: () => document.documentElement.scrollHeight - window.innerHeight * 1.4,
      onToggle: (self) => gsap.to(el, { yPercent: self.isActive ? 0 : 160, duration: 0.6, ease: "cream" }),
    });
    return () => st.kill();
  });

  return (
    <div
      ref={bar}
      className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex gap-2 rounded-full bg-milk/85 p-1.5 shadow-[0_18px_40px_-12px_rgb(42_31_22/0.5)] ring-1 ring-ink/10 backdrop-blur-xl lg:hidden"
    >
      <a
        href="#produse"
        onClick={(e) => {
          e.preventDefault();
          scrollToHash("#produse");
        }}
        className="btn btn-pine !min-h-12 flex-[1.5] !px-3 !text-sm"
      >
        Produsele <Arrow className="h-4 w-4" />
      </a>
      <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !min-h-12 flex-1 !px-3 !text-sm">
        <Pin className="h-4 w-4 text-berry" /> Hartă
      </a>
    </div>
  );
}
