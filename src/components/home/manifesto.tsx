import { Drop, Heart, Star } from "@/components/brand/marks";

const promises = [
  {
    icon: "drop",
    title: "Proaspăt, de azi",
    text: "Brânzeturi, iaurt și kefir care se simt făcute de curând. Din lapte de vacă, la Dobra.",
  },
  {
    icon: "star",
    title: "Lăptărie curată",
    text: "O hală modernă, îngrijită, sub pădure. Oameni pricepuți, care lucrează atent.",
  },
  {
    icon: "heart",
    title: "Gust natural",
    text: "Se simte laptele. Nimic pus în plus, nimic grăbit. Exact cum îl știi de acasă.",
  },
] as const;

const icons = {
  drop: <Drop className="h-7 w-6" />,
  star: <Star className="h-7 w-7" />,
  heart: <Heart className="h-6 w-7" />,
};

/**
 * Who we are, said slowly: the words light up as you read down the page.
 * Then three promises, drawn from what customers wrote.
 */
export function Manifesto() {
  return (
    <section aria-labelledby="poveste-titlu" className="surface-milk relative">
      <div className="wrap pt-10 pb-16 lg:pt-20 lg:pb-28">
        <p className="type-eyebrow text-moss">Povestea, pe scurt</p>
        <h2 id="poveste-titlu" className="sr-only">
          Povestea Dobra Lact
        </h2>
        <p
          data-scrub-words
          className="font-display mt-6 max-w-[22ch] text-[clamp(2rem,8.6vw,4.6rem)] leading-[1.06] tracking-[-0.03em] text-pine-deep"
        >
          Sus, lângă pădure, la Dobra, laptele de vacă devine sana, kefir și brânză. Încet, curat și cu drag, cum se face la noi în sat.
        </p>

        <ul data-reveal-group className="mt-14 grid gap-4 lg:mt-20 lg:grid-cols-3 lg:gap-6">
          {promises.map((p, i) => (
            <li
              key={p.title}
              className="surface-cream relative overflow-hidden rounded-[2rem] p-7 shadow-[0_24px_50px_-34px_rgb(42_31_22/0.5)] ring-1 ring-oat"
            >
              <span className="grid h-14 w-14 place-content-center rounded-full bg-milk text-berry shadow-inner">{icons[p.icon]}</span>
              <h3 className="type-h3 mt-6 text-pine-deep">{p.title}</h3>
              <p className="mt-3 text-[1.05rem] leading-relaxed text-ink-soft">{p.text}</p>
              <span aria-hidden="true" className="font-display soft-italic absolute -top-4 right-5 text-[6rem] leading-none text-oat/70">
                {i + 1}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
