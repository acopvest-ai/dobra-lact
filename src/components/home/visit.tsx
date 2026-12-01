import { Arrow, Crest, Pin } from "@/components/brand/marks";
import { dairyAddress } from "@/data/place";

/**
 * How to find us. A hand-drawn road winds up the valley to the crest and
 * draws itself as you arrive. Address and a maps link — no phone, no hours.
 */
export function Visit() {
  return (
    <section id="vizita" aria-labelledby="vizita-titlu" className="surface-milk relative overflow-hidden">
      <div className="wrap grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-20 lg:py-32">
        <div>
          <p className="type-eyebrow text-berry">Vino în vizită</p>
          <h2 id="vizita-titlu" data-split className="type-h2 mt-4 text-pine-deep">
            Dacă ești prin Dobra, <span className="soft-italic text-berry">oprește-te.</span>
          </h2>
          <p data-reveal className="type-lead mt-5 text-ink-soft">
            Lăptăria e în satul Dobra, comuna {dairyAddress.commune}, județul {dairyAddress.county}. Te așteptăm cu sana rece și brânză de
            azi.
          </p>
          <address data-reveal className="mt-8 flex items-start gap-4 rounded-[1.75rem] bg-cream p-6 not-italic ring-1 ring-oat">
            <span className="grid h-12 w-12 shrink-0 place-content-center rounded-full bg-berry text-milk">
              <Pin className="h-6 w-6" />
            </span>
            <span className="text-lg leading-relaxed text-ink">
              <strong className="font-display block text-xl font-semibold text-pine-deep">{dairyAddress.street}</strong>
              {dairyAddress.postalCode} {dairyAddress.locality}, comuna {dairyAddress.commune}, jud. {dairyAddress.county}
            </span>
          </address>
          <div data-reveal className="mt-6 flex flex-wrap gap-3">
            <a href={dairyAddress.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-berry">
              Deschide în Google Maps <Arrow className="h-5 w-5" />
              <span className="sr-only"> (se deschide într-o filă nouă)</span>
            </a>
          </div>
        </div>

        {/* The way up the valley. */}
        <div data-draw-root className="relative mx-auto aspect-square w-full max-w-[30rem]" aria-hidden="true">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_40%,#fbe3bd,#f7ecd8_55%,transparent_72%)]" />
          <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full">
            <path d="M0 300 Q60 230 120 260 Q190 170 260 220 Q320 160 400 210 L400 400 L0 400Z" fill="#a9c3b0" opacity="0.7" />
            <path d="M0 340 Q80 290 160 320 Q240 270 320 310 Q360 290 400 300 L400 400 L0 400Z" fill="#5f8a62" />
            <path
              data-draw
              d="M40 390 C120 370 90 330 160 320 C240 308 170 270 230 250 C290 230 250 190 300 170"
              fill="none"
              stroke="var(--milk)"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <path
              data-draw
              data-draw-delay="0.15"
              d="M40 390 C120 370 90 330 160 320 C240 308 170 270 230 250 C290 230 250 190 300 170"
              fill="none"
              stroke="var(--berry)"
              strokeWidth="2.5"
              strokeDasharray="8 10"
              strokeLinecap="round"
            />
          </svg>
          <div data-pop className="absolute top-[24%] left-[68%] -translate-x-1/2 -translate-y-full">
            <Crest className="h-20 w-auto drop-shadow-[0_12px_18px_rgb(90_21_32/0.35)]" />
          </div>
          <span className="type-hand absolute top-[8%] left-[6%] rotate-[-6deg] text-3xl text-berry">noi suntem aici!</span>
          <span className="type-hand absolute bottom-[6%] left-[2%] text-2xl text-milk">din vale</span>
        </div>
      </div>
    </section>
  );
}
