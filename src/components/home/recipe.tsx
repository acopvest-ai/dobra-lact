import Image from "next/image";
import { Squiggle } from "@/components/brand/marks";
import { Wave } from "@/components/ui/wave";

const steps = [
  "cartofi prăjiți, fierbinți",
  "brânză proaspătă Dobra Lact",
  "un pic de usturoi",
  "verdeață tocată",
];

/**
 * A customer's own recipe, told back to them: hot fries, our cheese melting on
 * top, garlic and herbs. Steam rises off the plate, the list ticks itself off.
 */
export function Recipe() {
  return (
    <section id="reteta" aria-labelledby="reteta-titlu" className="relative">
      <Wave color="var(--butter)" back="#f8dc9c" className="-mb-px" speed={10} />
      <div className="relative overflow-hidden bg-[radial-gradient(90%_60%_at_80%_0%,#fbe3ad,transparent_60%),linear-gradient(180deg,var(--butter),#f0bd55)]">
        <div className="wrap grid items-center gap-12 py-16 lg:grid-cols-[1fr_1.05fr] lg:gap-20 lg:py-28">
          <div className="lg:order-2">
            <p className="type-eyebrow text-berry-deep">Rețeta clienților</p>
            <h2 id="reteta-titlu" data-split className="type-h2 mt-4 text-pine-deep">
              Combinația <span className="soft-italic text-berry">de nota 10</span>
            </h2>
            <p data-reveal className="type-lead mt-5 text-ink">
              Nu noi am inventat-o. Ne-a scris-o cineva care a pus brânza noastră peste cartofi prăjiți fierbinți. Zice că asta e
              comfort food adevărat. Îi dăm dreptate.
            </p>

            <ol data-draw-root className="mt-8 grid gap-3">
              {steps.map((s, i) => (
                <li key={s} data-reveal data-reveal-delay={String(i * 0.08)} className="flex items-center gap-4">
                  <svg viewBox="0 0 36 36" className="h-9 w-9 shrink-0" aria-hidden="true">
                    <circle cx="18" cy="18" r="16" fill="var(--milk)" />
                    <path
                      data-draw
                      data-draw-delay={String(0.3 + i * 0.25)}
                      d="M10 18.5 L15.5 24 L26 12.5"
                      fill="none"
                      stroke="var(--berry)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="type-hand text-[1.9rem] text-ink">{s}</span>
                </li>
              ))}
            </ol>

            <figure data-reveal className="mt-10 max-w-md rounded-[1.6rem] bg-milk/70 p-5 shadow-[0_20px_40px_-28px_rgb(42_31_22/0.6)] backdrop-blur">
              <blockquote className="font-display soft-italic text-xl leading-snug text-pine-deep">
                „Dacă îi mai pui și puțin usturoi sau niște verdeață, deja vorbim de comfort food adevărat.”
              </blockquote>
              <figcaption className="mt-2 text-sm font-semibold text-ink-soft">— recenzie Google</figcaption>
            </figure>
          </div>

          <div className="relative lg:order-1">
            <div data-img-reveal className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-[0_40px_80px_-40px_rgb(90_21_32/0.6)]">
              <Image
                src="/images/potatoes-cheese.jpg"
                alt="Cartofi prăjiți cu brânză topită și verdeață, aburind pe o farfurie."
                fill
                sizes="(min-width: 1024px) 40vw, 92vw"
                className="object-cover"
              />
            </div>
            {/* Steam off the plate. */}
            <svg
              viewBox="0 0 120 90"
              aria-hidden="true"
              className="steam pointer-events-none absolute top-[22%] left-1/2 h-28 w-36 -translate-x-1/2"
              fill="none"
              stroke="rgb(255 250 241 / 0.85)"
              strokeWidth="4"
              strokeLinecap="round"
            >
              <path d="M30 85 C20 65 42 55 32 35 C26 22 36 12 34 4" />
              <path d="M60 85 C50 65 72 55 62 35 C56 22 66 12 64 4" />
              <path d="M90 85 C80 65 102 55 92 35 C86 22 96 12 94 4" />
            </svg>
            <div className="absolute -right-2 -bottom-6 flex rotate-[-5deg] items-end gap-1 text-berry-deep sm:right-4">
              <span className="type-hand rounded-2xl bg-milk px-4 py-2 text-2xl shadow-lg">
                încearcă-o diseară!
              </span>
              <Squiggle className="hidden h-10 w-12 sm:block" />
            </div>
          </div>
        </div>
      </div>
      <Wave color="var(--butter)" className="-mt-px" flip speed={12} />
    </section>
  );
}
