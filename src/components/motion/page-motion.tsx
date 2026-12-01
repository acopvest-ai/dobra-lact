"use client";

import { gsap, MOTION_OK, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";

/**
 * The page's motion director. Server components only declare intent with data
 * attributes; this scans the page once and wires every effect to ScrollTrigger:
 *
 *  data-split            headline lines rise out of a mask when scrolled into view
 *  data-reveal           block fades and rises
 *  data-reveal-group     its direct children rise in a stagger
 *  data-parallax="0.2"   moves against the scroll (fraction of its height)
 *  data-img-reveal       frame fills from the bottom like a glass, image settles from 1.25x
 *  data-line-fill        a milk line fills left to right with the scroll
 *  data-draw             SVG stroke draws itself when it enters
 *  data-scrub-words      words light up one by one with the scroll (manifesto)
 *  data-chars-rise       big display letters rise from the baseline with the scroll
 *  data-pop              springs in from small (stars, badges)
 *
 * Mount once, at the end of the page. Reduced motion: nothing runs, everything
 * is already visible.
 */
export function PageMotion() {
  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add(MOTION_OK, () => {
      const splits: SplitText[] = [];

      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        const split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "sl",
          autoSplit: true,
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 115,
              rotate: 2.5,
              transformOrigin: "0% 100%",
              duration: 1.2,
              ease: "cream",
              stagger: 0.1,
              delay: parseFloat(el.dataset.splitDelay ?? "0"),
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            });
          },
        });
        splits.push(split);
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 36,
          autoAlpha: 0,
          duration: 1.1,
          ease: "cream",
          delay: parseFloat(el.dataset.revealDelay ?? "0"),
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
        gsap.from(group.children, {
          y: 40,
          autoAlpha: 0,
          duration: 1,
          ease: "cream",
          stagger: 0.09,
          scrollTrigger: { trigger: group, start: "top 90%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = parseFloat(el.dataset.parallax || "0.15") * 100;
        gsap.fromTo(
          el,
          { yPercent: -amount / 2 },
          {
            yPercent: amount / 2,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-img-reveal]").forEach((frame) => {
        const img = frame.querySelector("img");
        const tl = gsap.timeline({ scrollTrigger: { trigger: frame, start: "top 86%", once: true } });
        tl.fromTo(frame, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "pour" });
        if (img) tl.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.9, ease: "cream" }, 0);
      });

      gsap.utils.toArray<HTMLElement>("[data-line-fill]").forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "0% 50%",
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 95%", end: "top 55%", scrub: 0.6 },
          },
        );
      });

      gsap.utils.toArray<SVGGeometryElement>("[data-draw]:not([data-note] [data-draw])").forEach((path) => {
        const len = Math.ceil(path.getTotalLength?.() ?? 200) + 2;
        gsap.fromTo(
          path,
          { strokeDasharray: len, strokeDashoffset: len },
          {
            strokeDashoffset: 0,
            duration: 1.2,
            ease: "power2.inOut",
            delay: parseFloat(path.dataset.drawDelay ?? "0"),
            scrollTrigger: { trigger: path.closest("[data-draw-root]") ?? path, start: "top 85%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-pop]").forEach((group) => {
        gsap.from(group.children, {
          scale: 0,
          rotate: -40,
          duration: 0.8,
          ease: "back.out(2.4)",
          stagger: 0.08,
          scrollTrigger: { trigger: group, start: "top 90%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-chars-rise]").forEach((el) => {
        const split = SplitText.create(el, { type: "chars", charsClass: "sc", mask: "chars" });
        splits.push(split);
        gsap.from(split.chars, {
          yPercent: 100,
          ease: "none",
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 100%", end: "bottom 88%", scrub: 0.6 },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-scrub-words]").forEach((el) => {
        const split = SplitText.create(el, {
          type: "words",
          wordsClass: "sw",
          autoSplit: true,
          onSplit(self) {
            return gsap.fromTo(
              self.words,
              { opacity: 0.14 },
              {
                opacity: 1,
                ease: "none",
                stagger: 0.1,
                scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 45%", scrub: 0.5 },
              },
            );
          },
        });
        splits.push(split);
      });

      return () => splits.forEach((split) => split.revert());
    });

    ScrollTrigger.refresh();
  });

  return null;
}
