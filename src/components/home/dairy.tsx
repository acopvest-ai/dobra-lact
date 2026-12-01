"use client";

import Image from "next/image";
import { useRef } from "react";
import { Ridges } from "@/components/ui/ridges";
import { Wave } from "@/components/ui/wave";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const facts = [
  { k: "Modernă", v: "Hală nouă, utilaje curate, totul la vedere." },
  { k: "Curată", v: "Igienă ca la carte, de la recepția laptelui la ambalare." },
  { k: "Oameni buni", v: "Personal profesionist, care știe ce face și o face cu drag." },
];

/**
 * The real building, under the forest. Pinned for a moment: the photo opens
 * from a small arch to the full screen, then the copy slides up over it.
 */
export function Dairy() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: "[data-stage]", start: "top top", end: "+=120%", pin: true, scrub: 0.8, invalidateOnRefresh: true },
        });
        tl.fromTo(
          "[data-window]",
          { clipPath: "inset(18% 16% 22% 16% round 999px 999px 32px 32px)" },
          { clipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)", duration: 0.55 },
        )
          .fromTo("[data-window] img", { scale: 1.25 }, { scale: 1, duration: 0.7 }, 0)
          .from("[data-stage-title]", { yPercent: 40, autoAlpha: 0, duration: 0.25 }, 0.4)
          .from("[data-stage-sign]", { autoAlpha: 0, scale: 0.8, duration: 0.2 }, 0.5)
          .to({}, { duration: 0.15 });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="laptaria" aria-labelledby="laptaria-titlu" className="relative bg-pine-deep">
      <div data-stage className="relative h-[100svh] overflow-hidden bg-milk">
        <div data-window className="absolute inset-0">
          <Image
            src="/images/dairy-factory.png"
            alt="Hala Dobra Lact, la poalele unui deal împădurit, în Dobra, la apus."
            fill
            sizes="100vw"
            className="object-cover object-[50%_60%]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(17_41_29/0.1)_30%,rgb(17_41_29/0.85))]" />
        </div>
        <div className="wrap absolute inset-x-0 bottom-0 pb-16 text-milk lg:pb-20">
          <span data-stage-sign className="type-hand inline-block rotate-[-4deg] rounded-xl bg-milk px-3 py-1 text-2xl text-berry">
            aici se face totul ↓
          </span>
          <h2 id="laptaria-titlu" data-stage-title className="type-h2 mt-4 max-w-[14ch]">
            Lăptăria <span className="soft-italic text-butter">de sub pădure</span>
          </h2>
        </div>
      </div>

      <div className="surface-pine relative">
        <div className="wrap grid gap-12 pt-14 pb-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20 lg:pt-24">
          <div>
            <p className="type-eyebrow text-butter">Dobra, județul Alba</p>
            <p data-split className="font-display mt-5 text-[clamp(1.7rem,6.5vw,2.8rem)] leading-[1.12] tracking-[-0.02em]">
              Clienții care au trecut pe la noi au remarcat același lucru: un loc modern, curat, și oameni care își fac treaba cu grijă.
            </p>
          </div>
          <ul data-reveal-group className="grid gap-4 self-end">
            {facts.map((f, i) => (
              <li key={f.k} className="flex gap-5 rounded-[1.75rem] bg-milk/6 p-6 ring-1 ring-milk/12 backdrop-blur">
                <span className="font-display soft-italic text-4xl leading-none text-butter">{i + 1}</span>
                <span>
                  <span className="type-h3 block !text-2xl">{f.k}</span>
                  <span className="mt-1.5 block text-milk/75">{f.v}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative h-40 lg:h-56">
          <Ridges className="h-full opacity-50" />
        </div>
      </div>
      <Wave color="var(--pine-deep)" className="-mt-px" flip speed={13} />
    </section>
  );
}
