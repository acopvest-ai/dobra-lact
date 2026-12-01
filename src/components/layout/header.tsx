"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Logo, Pin } from "@/components/brand/marks";
import { mapsUrl, siteNav } from "@/components/layout/nav";
import { scrollToHash } from "@/components/motion/smooth-scroll";
import { Ridges } from "@/components/ui/ridges";
import { dairyAddress } from "@/data/place";
import { CURTAIN_REVEAL, gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Fixed header. Clear over the dawn, a frosted milk pill once you scroll.
 * Slides away when you scroll down to read, comes back when you scroll up.
 * On phones the menu is a full-screen forest with big, soft links.
 */
export function Header() {
  const bar = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useGSAP(() => {
    const el = bar.current;
    if (!el) return;
    const media = gsap.matchMedia();
    media.add(MOTION_OK, () => {
      gsap.from(el, { yPercent: -120, duration: 1, ease: "cream", delay: CURTAIN_REVEAL + 0.3 });
    });
    const st = ScrollTrigger.create({
      start: 40,
      end: "max",
      onUpdate: (self) => {
        el.dataset.scrolled = self.scroll() > 40 ? "true" : "false";
        const hide = self.direction === 1 && self.scroll() > window.innerHeight * 0.6;
        gsap.to(el, { yPercent: hide ? -130 : 0, duration: 0.5, ease: "cream", overwrite: "auto" });
      },
      onLeaveBack: () => {
        el.dataset.scrolled = "false";
        gsap.to(el, { yPercent: 0, duration: 0.5, ease: "cream", overwrite: "auto" });
      },
    });
    return () => st.kill();
  });

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    d.setAttribute("closedby", "any");
    const onClose = () => setOpen(false);
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  function openMenu() {
    const d = dialog.current;
    if (!d) return;
    d.showModal();
    setOpen(true);
    if (window.matchMedia(MOTION_OK).matches) {
      gsap
        .timeline()
        .fromTo(d, { clipPath: "circle(0% at 92% 4%)" }, { clipPath: "circle(150% at 92% 4%)", duration: 0.8, ease: "pour" })
        .from(d.querySelectorAll("[data-menu-link]"), { yPercent: 110, duration: 0.8, ease: "cream", stagger: 0.06 }, 0.2)
        .from(d.querySelectorAll("[data-menu-note]"), { autoAlpha: 0, x: -10, duration: 0.5, stagger: 0.06 }, 0.45)
        .from(d.querySelectorAll("[data-menu-foot] > *"), { autoAlpha: 0, y: 20, duration: 0.6, stagger: 0.08 }, 0.5)
        .from(d.querySelectorAll("[data-ridge]"), { yPercent: 60, duration: 1, ease: "cream", stagger: 0.08 }, 0.25);
    }
  }

  function closeMenu() {
    const d = dialog.current;
    if (!d) return;
    if (!window.matchMedia(MOTION_OK).matches) return d.close();
    gsap.to(d, { clipPath: "circle(0% at 92% 4%)", duration: 0.5, ease: "power2.in", onComplete: () => d.close() });
  }

  function follow(event: MouseEvent<HTMLAnchorElement>) {
    const href = event.currentTarget.getAttribute("href");
    if (!href?.startsWith("#")) return;
    event.preventDefault();
    const d = dialog.current;
    if (d?.open) d.close();
    requestAnimationFrame(() => scrollToHash(href));
  }

  return (
    <>
      <a href="#continut" className="skip-link btn btn-pine">
        Sari la conținut
      </a>
      <header
        ref={bar}
        data-scrolled="false"
        className="group fixed inset-x-0 top-0 z-50 px-3 pt-[max(0.5rem,env(safe-area-inset-top))]"
      >
        <div className="mx-auto flex h-[var(--header-h)] max-w-[84rem] items-center justify-between gap-4 rounded-full px-3 transition-[background-color,box-shadow,backdrop-filter] duration-500 group-data-[scrolled=true]:bg-milk/80 group-data-[scrolled=true]:shadow-[0_10px_30px_-18px_rgb(42_31_22/0.45)] group-data-[scrolled=true]:backdrop-blur-xl sm:px-5">
          <a href="#acasa" onClick={follow} aria-label="Dobra Lact, începutul paginii" className="rounded-full">
            <Logo />
          </a>
          <nav aria-label="Secțiuni" className="hidden items-center gap-1 lg:flex">
            {siteNav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={follow}
                className="relative rounded-full px-4 py-2.5 text-[0.95rem] font-semibold text-pine-deep transition-colors hover:bg-pine/8"
              >
                {item.label}
              </a>
            ))}
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-berry ml-2 !min-h-11 !px-5 !text-sm">
              <Pin className="h-4 w-4" /> Pe hartă
            </a>
          </nav>
          <button
            type="button"
            onClick={openMenu}
            aria-haspopup="dialog"
            aria-controls="meniu"
            aria-expanded={open}
            className="flex h-12 items-center gap-2.5 rounded-full bg-pine pr-5 pl-4 font-semibold text-milk shadow-[0_10px_24px_-12px_rgb(17_41_29/0.7)] lg:hidden"
          >
            <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]">
              <span className="h-[2px] rounded bg-milk" />
              <span className="h-[2px] w-3.5 rounded bg-butter" />
            </span>
            Meniu
          </button>
        </div>
      </header>

      <dialog ref={dialog} id="meniu" aria-label="Meniu" className="site-menu surface-pine">
        <div className="flex items-center justify-between px-6 pt-[max(1rem,env(safe-area-inset-top))]">
          <Logo tone="milk" compact />
          <button
            type="button"
            onClick={closeMenu}
            className="flex h-12 items-center rounded-full border border-milk/30 px-5 font-semibold text-milk"
          >
            Închide
          </button>
        </div>
        <nav aria-label="Secțiuni" className="mt-8 px-6">
          <ul className="grid gap-1">
            {siteNav.map((item, i) => (
              <li key={item.href} className="overflow-hidden">
                <a href={item.href} onClick={follow} data-menu-link className="flex items-baseline gap-4 py-1.5">
                  <span className="font-display text-[clamp(2.6rem,13vw,4.5rem)] leading-[1.02] text-milk">{item.label}</span>
                  <span data-menu-note className="type-hand text-xl text-butter">
                    {String(i + 1).padStart(2, "0")} · {item.note}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div data-menu-foot className="relative z-10 mt-auto flex flex-col gap-3 px-6 pb-[22svh]">
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-milk self-start">
            <Pin className="h-5 w-5 text-berry" /> Deschide în Google Maps
          </a>
          <p className="text-sm text-milk/75">
            {dairyAddress.street}, {dairyAddress.locality}, jud. {dairyAddress.county}
          </p>
        </div>
        <Ridges className="h-[22svh] opacity-90" />
      </dialog>
    </>
  );
}
