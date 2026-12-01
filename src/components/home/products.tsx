"use client";

import Image from "next/image";
import { useRef } from "react";
import { Drop } from "@/components/brand/marks";
import { moreProducts, products } from "@/data/products";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * The counter. Pinned: scrolling down walks the shelf sideways, card by card,
 * with a milk line filling underneath. Each photo drifts inside its arch.
 * Without motion it is a plain swipeable row with snap points.
 */
export function Products() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;
      const track = section.querySelector<HTMLElement>("[data-track]")!;
      const media = gsap.matchMedia();

      media.add(MOTION_OK, () => {
        track.classList.add("is-driven");
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

        const slide = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: section,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const n = Math.min(products.length, Math.max(1, Math.round(self.progress * (products.length - 1)) + 1));
              const counter = section.querySelector("[data-counter]");
              if (counter) counter.textContent = String(n).padStart(2, "0");
            },
          },
        });

        gsap.fromTo("[data-progress]", { scaleX: 0.04 }, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top top", end: () => `+=${distance()}`, scrub: 0.8, invalidateOnRefresh: true },
        });

        gsap.utils.toArray<HTMLElement>("[data-card]", section).forEach((card) => {
          const img = card.querySelector("img");
          if (img) {
            gsap.fromTo(img, { xPercent: 8, scale: 1.18 }, {
              xPercent: -8,
              scale: 1.18,
              ease: "none",
              scrollTrigger: { trigger: card, containerAnimation: slide, start: "left right", end: "right left", scrub: true },
            });
          }
          gsap.from(card.querySelectorAll("[data-card-copy] > *"), {
            y: 24,
            autoAlpha: 0,
            duration: 0.7,
            stagger: 0.06,
            ease: "cream",
            scrollTrigger: { trigger: card, containerAnimation: slide, start: "left 85%", once: true },
          });
        });

        return () => {
          track.classList.remove("is-driven");
          ScrollTrigger.refresh();
        };
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="produse" aria-labelledby="produse-titlu" className="surface-cream relative overflow-hidden">
      <div className="flex min-h-[100svh] flex-col justify-center py-[calc(var(--header-h)+0.5rem)] lg:py-16">
        <div className="wrap flex items-end justify-between gap-6">
          <div>
            <p className="type-eyebrow text-berry">Vitrina noastră</p>
            <h2 id="produse-titlu" data-split className="type-h2 mt-3 text-pine-deep">
              Ce facem <span className="soft-italic text-berry">la Dobra</span>
            </h2>
          </div>
          <p aria-hidden="true" className="font-display hidden shrink-0 text-pine-deep sm:block">
            <span data-counter className="text-5xl">01</span>
            <span className="text-xl text-ink-soft"> / {String(products.length).padStart(2, "0")}</span>
          </p>
        </div>

        <div data-shelf className="mt-6 lg:mt-10">
          <ul data-track className="product-track" aria-label="Produse Dobra Lact">
            {products.map((p, i) => (
              <li key={p.id} data-card className="group">
                <article className="relative flex h-full flex-col">
                  <div className="arch relative aspect-[4/5] max-h-[46svh] w-full" style={{ background: p.tint }}>
                    <Image
                      src={p.image}
                      alt={p.alt}
                      fill
                      sizes="(min-width: 1024px) 22rem, 78vw"
                      className="object-cover"
                    />
                    <span className="absolute top-[18%] left-4 rounded-full bg-milk/90 px-3 py-1 text-xs font-bold tracking-[0.14em] text-pine uppercase backdrop-blur">
                      {p.family}
                    </span>
                    {p.note && (
                      <span className="type-hand absolute right-3 bottom-4 max-w-[70%] rotate-[-4deg] rounded-2xl bg-butter px-3 py-1.5 text-right text-xl text-ink shadow-[0_8px_20px_-8px_rgb(42_31_22/0.5)]">
                        {p.note}
                      </span>
                    )}
                  </div>
                  <div data-card-copy className="mt-4 px-1">
                    <p className="text-sm font-bold text-ink-soft/70">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="type-h3 mt-1 text-pine-deep">{p.name}</h3>
                    <p className="mt-2 max-w-[30ch] leading-relaxed text-ink-soft">{p.detail}</p>
                  </div>
                </article>
              </li>
            ))}
            <li data-card className="flex">
              <div className="surface-pine flex w-full flex-col justify-between rounded-[2rem] p-7">
                <div>
                  <Drop className="h-9 w-7 text-butter" />
                  <h3 className="type-h3 mt-5">Și încă din vitrină</h3>
                  <p className="mt-2 text-milk/75">Ce mai găsești la lăptărie, în funcție de zi:</p>
                </div>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {moreProducts.map((m) => (
                    <li key={m} className="rounded-full border border-milk/25 px-3.5 py-1.5 text-[0.95rem] text-milk">
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          </ul>
        </div>

        <div className="wrap mt-6 flex items-center gap-4">
          <div className="milk-line flex-1 text-berry">
            <span data-progress />
          </div>
          <span className="type-hand text-xl text-ink-soft">derulează →</span>
        </div>
      </div>
    </section>
  );
}
