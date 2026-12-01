"use client";

import { useRef } from "react";
import { Heart, Star } from "@/components/brand/marks";
import { reviews } from "@/data/reviews";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const tints = ["surface-cream", "bg-[#e7efe5]", "bg-[#f6e2d9]"];
const tilts = [-2.5, 2, -1.5];

/**
 * What people wrote on Google, as a deck of notes. Pinned: each card slides up
 * over the one before; the earlier ones settle back and tilt like paper.
 */
export function Reviews() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-review]", section);
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: "[data-deck-stage]", start: "top top", end: `+=${cards.length * 70}%`, pin: true, scrub: 0.8 },
        });
        gsap.set(cards, { filter: "brightness(1)" });
        gsap.set(cards[0], { rotate: tilts[0] });
        cards.forEach((card, i) => {
          if (i === 0) return;
          tl.fromTo(card, { yPercent: 125, rotate: tilts[i] * 3 }, { yPercent: 0, rotate: tilts[i], duration: 1, ease: "power2.out" });
          cards.slice(0, i).forEach((prev, j) => {
            tl.to(prev, { scale: 1 - (i - j) * 0.05, yPercent: -(i - j) * 4, filter: "brightness(0.94)", duration: 1 }, "<");
          });
        });
        tl.to({}, { duration: 0.4 });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="pareri" aria-labelledby="pareri-titlu" className="surface-milk relative">
      <div data-deck-stage className="flex min-h-[100svh] flex-col pt-[calc(var(--header-h)+1.5rem)] pb-8 lg:pt-28">
        <div className="wrap flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="type-eyebrow text-berry">Păreri de pe Google</p>
            <h2 id="pareri-titlu" data-split className="type-h2 mt-3 text-pine-deep">
              Ce spun <span className="soft-italic text-berry">oamenii</span>
            </h2>
          </div>
          <div data-pop className="flex gap-1 text-sun" aria-label="Recenzii de cinci stele">
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} className="h-7 w-7" />
            ))}
          </div>
        </div>

        <ol className="wrap relative mt-8 grid flex-1 gap-5 motion-safe:gap-0 motion-safe:[grid-template-areas:'deck'] lg:mt-12">
          {reviews.map((r, i) => (
            <li
              key={r.id}
              data-review
              style={{ zIndex: i + 1 }}
              className={`${tints[i]} relative mx-auto flex w-full max-w-2xl flex-col self-start rounded-[2.25rem] p-7 shadow-[0_30px_60px_-30px_rgb(42_31_22/0.55)] ring-1 ring-oat motion-safe:[grid-area:deck] sm:p-10`}
            >
              <div className="flex items-center justify-between">
                <span className="flex gap-0.5 text-sun" aria-label={r.stars ? "5 stele" : undefined}>
                  {r.stars ? Array.from({ length: 5 }, (_, k) => <Star key={k} className="h-5 w-5" />) : <Heart className="h-5 w-6 text-berry" />}
                </span>
                <span className="font-display soft-italic text-6xl leading-[0.5] text-berry/30" aria-hidden="true">
                  “
                </span>
              </div>
              <blockquote className="font-display mt-5 text-[clamp(1.2rem,4.6vw,1.65rem)] leading-[1.35] text-pine-deep">
                {r.quote}
              </blockquote>
              <p className="type-hand mt-6 text-2xl text-moss">— client Dobra Lact, recenzie Google</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
