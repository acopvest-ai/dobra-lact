"use client";

import Image from "next/image";
import { useRef } from "react";
import { Arrow, Drop, Squiggle } from "@/components/brand/marks";
import { Ridges } from "@/components/ui/ridges";
import { Wave } from "@/components/ui/wave";
import { CURTAIN_REVEAL, DESKTOP, gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";

/**
 * The hook. On load: dawn over the hills around Dobra. The sun comes up, the
 * ridges rise layer by layer, the headline rises out of the ground and the sana
 * bottle opens in an arch window, with a handwritten note from the dairy.
 *
 * On scroll (pinned): we sink into the valley, then milk pours in from the
 * bottom with a living wave edge and fills the whole screen. On the milk: the
 * line people used for the taste — "fără compromisuri".
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;
      const media = gsap.matchMedia();

      media.add(MOTION_OK, () => {
        const titleEls = gsap.utils.toArray<HTMLElement>("[data-hero-line]", section);
        const splits = titleEls.map((el) => SplitText.create(el, { type: "chars", charsClass: "sc", mask: "chars" }));
        const statement = SplitText.create("[data-flood-title]", { type: "lines", mask: "lines", linesClass: "sl" });
        gsap.set("[data-intro]", { visibility: "visible" });
        gsap.set("[data-flood]", { visibility: "visible" });

        /* ---- intro ---- */
        const intro = gsap.timeline({ defaults: { ease: "cream" }, delay: CURTAIN_REVEAL });
        intro
          .from("[data-sun]", { yPercent: 70, scale: 0.6, autoAlpha: 0, duration: 2.2 }, 0)
          .from("[data-sky]", { opacity: 0.4, duration: 1.8 }, 0)
          .from("[data-hero-ridges] [data-ridge]", { yPercent: 45, duration: 1.6, stagger: 0.12 }, 0.05)
          .fromTo("[data-arch]", { clipPath: "inset(100% 0% 0% 0% round 999px 999px 28px 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 999px 999px 28px 28px)", duration: 1.5 }, 0.35)
          .from("[data-arch] img", { scale: 1.3, duration: 2 }, 0.35)
          .from("[data-hero-eyebrow]", { autoAlpha: 0, y: 16, duration: 1 }, 0.2)
          .from(splits[0].chars, { yPercent: 110, rotate: 6, transformOrigin: "0% 100%", duration: 1.2, stagger: 0.035 }, 0.25)
          .from(splits[1].chars, { yPercent: 110, rotate: 6, transformOrigin: "0% 100%", duration: 1.2, stagger: 0.035 }, 0.42)
          .from("[data-hero-lead]", { autoAlpha: 0, y: 20, duration: 1 }, 0.8)
          .from("[data-hero-cta] > *", { autoAlpha: 0, y: 20, duration: 0.9, stagger: 0.08 }, 0.9)
          .fromTo("[data-note-text]", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "power2.inOut" }, 1.25)
          .fromTo("[data-note] [data-draw]", { strokeDasharray: 140, strokeDashoffset: 140 }, { strokeDashoffset: 0, duration: 0.9, ease: "power2.out", stagger: 0.25 }, 1.6)
          .from("[data-hero-hint]", { autoAlpha: 0, duration: 1 }, 1.8);

        /* ---- the pour (scroll, pinned) ---- */
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=150%",
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
          },
        });
        tl.to("[data-hero-content]", { yPercent: -22, autoAlpha: 0, duration: 0.28, ease: "power1.in" }, 0)
          .to("[data-hero-hint], [data-note]", { autoAlpha: 0, duration: 0.1 }, 0)
          .to("[data-sun]", { yPercent: -40, duration: 0.6 }, 0)
          .to("[data-hero-ridges] [data-ridge=far]", { yPercent: -6, duration: 0.6 }, 0)
          .to("[data-hero-ridges] [data-ridge=mid]", { yPercent: -12, duration: 0.6 }, 0)
          .to("[data-hero-near] [data-ridge=near]", { yPercent: -22, duration: 0.6 }, 0)
          .to("[data-arch-wrap]", { yPercent: -14, scale: 1.08, duration: 0.6 }, 0)
          .fromTo("[data-flood]", { yPercent: 100, y: 0 }, { yPercent: 0, y: 0, duration: 0.5, ease: "power1.inOut" }, 0.22)
          .from(statement.lines, { yPercent: 115, rotate: 2, transformOrigin: "0% 100%", duration: 0.2, stagger: 0.06, ease: "power2.out" }, 0.62)
          .from("[data-flood-meta] > *", { autoAlpha: 0, y: 30, duration: 0.18, stagger: 0.05, ease: "power2.out" }, 0.7)
          .to({}, { duration: 0.12 });

        return () => {
          splits.forEach((s) => s.revert());
          statement.revert();
        };
      });

      /* Depth on desktop: the hills drift with the pointer, the copy floats against them. */
      media.add(`${DESKTOP} and (pointer: fine) and ${MOTION_OK}`, () => {
        const far = gsap.quickTo("[data-hero-ridges] [data-ridge=far]", "x", { duration: 1.4, ease: "power3.out" });
        const mid = gsap.quickTo("[data-hero-ridges] [data-ridge=mid]", "x", { duration: 1.4, ease: "power3.out" });
        const near = gsap.quickTo("[data-hero-near] [data-ridge=near]", "x", { duration: 1.4, ease: "power3.out" });
        const sun = gsap.quickTo("[data-sun]", "x", { duration: 1.8, ease: "power3.out" });
        const arch = gsap.quickTo("[data-arch]", "rotation", { duration: 1.2, ease: "power3.out" });
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          far(nx * -10);
          mid(nx * -22);
          near(nx * -40);
          sun(nx * 30);
          arch(nx * 2.5);
        };
        section.addEventListener("pointermove", onMove);
        return () => section.removeEventListener("pointermove", onMove);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="acasa" aria-labelledby="hero-title" className="relative h-[100svh] min-h-[620px] overflow-hidden">
      {/* Dawn sky and sun. */}
      <div data-sky aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,#f6d29b_0%,#fbe3bd_30%,#fff1dc_58%,#fff7ea_100%)]" />
      <div
        data-sun
        aria-hidden="true"
        className="absolute top-[34%] left-[70%] aspect-square w-[min(120vw,54rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(255_244_214/0.95)_0%,rgb(245_201_107/0.55)_22%,rgb(242_165_74/0.18)_42%,transparent_66%)] lg:top-[40%] lg:left-[74%]"
      />

      {/* Far + middle hills. */}
      <div data-hero-ridges className="absolute inset-x-0 bottom-0 h-[46%] lg:h-[40%]">
        <Ridges layers={["far", "mid"]} className="h-full" />
      </div>

      {/* The bottle, in an arch window between the hills. */}
      <div
        data-arch-wrap
        className="absolute bottom-[5%] left-1/2 z-[2] w-[min(50vw,14.5rem)] -translate-x-1/2 sm:w-[min(44vw,20rem)] lg:bottom-[7%] lg:left-auto lg:right-[12%] lg:w-[min(30vw,25rem)] lg:translate-x-0"
      >
        <div data-arch className="arch relative aspect-[3/4] shadow-[0_40px_80px_-30px_rgb(17_41_29/0.6)] ring-[6px] ring-milk/90">
          <Image
            src="/images/sana-bottle.png"
            alt="Sticla de sana Dobra Lact, ținută în mână în fața brazilor, cu muntele în spate."
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1024px) 30vw, 58vw"
            className="object-cover object-[50%_45%]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,rgb(17_41_29/0.25))]" />
        </div>
      </div>

      {/* Near ridge with the firs, in front of the arch. */}
      <div data-hero-near className="absolute inset-x-0 bottom-0 z-[3] h-[24%] lg:h-[20%]">
        <Ridges layers={["near"]} className="h-full" />
      </div>

      {/* Handwritten note from the dairy. */}
      <div
        data-note
        data-intro
        aria-hidden="true"
        className="absolute right-[4%] bottom-[33%] z-[4] flex flex-col items-end text-berry sm:right-[14%] lg:right-[38%] lg:bottom-[44%]"
      >
        <span data-note-text className="type-hand block rotate-[-6deg] text-[1.55rem] lg:text-[2rem]">
          sana noastră,
          <br />
          de dimineață ♥
        </span>
        <Squiggle className="mt-1 mr-10 h-12 w-16 -scale-x-100 lg:mr-0 lg:h-14 lg:w-20 lg:scale-x-100 lg:rotate-[-10deg]" />
      </div>

      {/* Copy. */}
      <div data-hero-content className="wrap relative z-[5] flex h-full flex-col pt-[calc(var(--header-h)+1.25rem)] lg:justify-center lg:pt-[var(--header-h)]">
        <p data-intro data-hero-eyebrow className="type-eyebrow text-berry">
          Dobra · Șugag · Alba
        </p>
        <h1 id="hero-title" className="type-hero mt-4 text-pine-deep lg:mt-6" data-intro>
          <span data-hero-line className="block">
            Lapte bun,
          </span>
          <span data-hero-line className="soft-italic block pl-[0.5em] text-berry">
            de la munte.
          </span>
        </h1>
        <p data-intro data-hero-lead className="type-lead mt-4 max-w-[22rem] text-ink-soft lg:mt-7 lg:max-w-md">
          Sana, kefir, iaurt și brânzeturi, făcute la Dobra, din inima Transilvaniei.
        </p>
        <div data-intro data-hero-cta className="mt-6 flex gap-3 lg:mt-9">
          <a href="#produse" className="btn btn-pine">
            Vezi produsele <Arrow className="h-5 w-5" />
          </a>
          <a href="#laptaria" className="btn btn-ghost hidden sm:inline-flex">
            Lăptăria noastră
          </a>
        </div>
      </div>

      <div data-intro data-hero-hint aria-hidden="true" className="absolute bottom-6 left-[var(--gutter)] z-[5] hidden items-center gap-3 text-milk lg:flex">
        <span className="type-eyebrow text-milk before:hidden">Coboară în vale</span>
        <span className="block h-10 w-[2px] animate-pulse rounded bg-milk/80" />
      </div>

      {/* The milk. Rises from below on scroll and fills the screen. */}
      <div data-flood className="absolute inset-x-0 bottom-0 z-[6] h-[118%]">
        <Wave color="var(--milk)" back="var(--cream)" className="-mb-px !h-12 sm:!h-16" speed={7} />
        <div className="surface-milk absolute inset-x-0 top-12 bottom-0 sm:top-16">
          <div className="wrap grid h-full place-content-center pt-[8%] text-center">
            <Drop className="mx-auto h-9 w-7 text-sage" />
            <p data-flood-title className="type-h2 mt-6 text-pine-deep">
              Fără grabă.
              <br />
              <span className="soft-italic text-berry">Fără compromisuri.</span>
            </p>
            <div data-flood-meta className="mx-auto mt-7 flex max-w-md flex-col items-center gap-4">
              <p className="type-lead text-ink-soft">
                Gustul se simte natural. Așa ne-au descris clienții, și așa vrem să rămână.
              </p>
              <span className="type-hand text-2xl text-moss">— din recenziile Google</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
