import { Heart, Logo } from "@/components/brand/marks";
import { mapsUrl, siteNav } from "@/components/layout/nav";
import { Wave } from "@/components/ui/wave";
import { dairyAddress } from "@/data/place";

/**
 * The forest at the end of the page. The big "Dobra" rises letter by letter
 * from the ground as you reach the bottom.
 */
export function Footer() {
  return (
    <footer className="relative">
      <Wave color="var(--pine)" back="var(--moss)" className="-mb-px" speed={11} />
      <div className="surface-pine overflow-hidden pb-[calc(6rem+env(safe-area-inset-bottom))] lg:pb-10">
        <div className="wrap grid gap-10 pt-12 lg:grid-cols-[1.3fr_1fr_1fr] lg:pt-16">
          <div>
            <Logo tone="milk" />
            <p className="mt-5 max-w-sm text-milk/75">
              Lactate de vacă, făcute la Dobra, comuna {dairyAddress.commune}, județul {dairyAddress.county}.
            </p>
          </div>
          <nav aria-label="Subsol">
            <p className="type-eyebrow text-butter">Pe pagină</p>
            <ul className="mt-4 grid gap-2">
              {siteNav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="font-display text-xl text-milk hover:text-butter">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="type-eyebrow text-butter">Adresa</p>
            <address className="mt-4 text-milk/85 not-italic">
              {dairyAddress.street}
              <br />
              {dairyAddress.postalCode} {dairyAddress.locality}, jud. {dairyAddress.county}
            </address>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-semibold text-butter underline decoration-butter/40 underline-offset-4">
              Deschide în Google Maps
            </a>
          </div>
        </div>

        <p
          data-chars-rise
          aria-hidden="true"
          className="font-display soft-italic mt-12 overflow-hidden text-center text-[clamp(6rem,34vw,24rem)] leading-[0.8] tracking-[-0.06em] text-milk/95"
        >
          Dobra
        </p>

        <div className="wrap mt-6 flex flex-col items-center justify-between gap-2 border-t border-milk/15 pt-5 text-sm text-milk/60 sm:flex-row">
          <span>© 2026 Dobra Lact</span>
          <span className="flex items-center gap-1.5">
            făcut cu <Heart className="h-3.5 w-3.5 text-berry" /> în Transilvania
          </span>
        </div>
      </div>
    </footer>
  );
}
