/**
 * The cow-dairy range shown on the page. A pitch board, not certified SKUs.
 * No prices yet. Photos are placeholders until the client's own shoot.
 */
export type Product = {
  id: string;
  name: string;
  family: "De băut" | "Brânzeturi" | "Din smântână";
  detail: string;
  image: string;
  alt: string;
  /** A handwritten tag: what people said about it, or how to eat it. */
  note?: string;
  /** Card tint behind the photo. */
  tint: string;
};

export const products: Product[] = [
  {
    id: "sana",
    name: "Sana 3,6%",
    family: "De băut",
    detail: "Groasă și răcoroasă, în sticla de 330 g cu capac albastru.",
    image: "/images/sana-bottle.png",
    alt: "Sticlă de sana Dobra Lact, grăsime 3,6%, 330 g, cu capac albastru, ținută în mână în fața brazilor.",
    note: "„delicioasă”, zic clienții",
    tint: "#dfe9f6",
  },
  {
    id: "kefir",
    name: "Kefir",
    family: "De băut",
    detail: "Acrișor, cu bule fine. Bun dimineața și după drum.",
    image: "/images/kefir.jpg",
    alt: "Pahar cu kefir dens, cu o creastă albă deasupra, pe un tocător de lemn.",
    tint: "#efe6d5",
  },
  {
    id: "lapte",
    name: "Lapte de vacă",
    family: "De băut",
    detail: "Proaspăt, cu gust de lapte adevărat. Un pahar la micul dejun.",
    image: "/images/milk.jpg",
    alt: "Pahar cu lapte de vacă, pe o pânză de in, cu brazi în fundal.",
    tint: "#e6efe6",
  },
  {
    id: "iaurt",
    name: "Iaurt natural",
    family: "Din smântână",
    detail: "Gros, cremos, cu „o consistență excelentă”.",
    image: "/images/yogurt.jpg",
    alt: "Bol cu iaurt natural gros și o lingură de lemn, pe o masă, cu pădure în fundal.",
    note: "cu lingura de lemn",
    tint: "#f3e6cf",
  },
  {
    id: "branza",
    name: "Brânză proaspătă",
    family: "Brânzeturi",
    detail: "Cremoasă cât trebuie, se topește excelent.",
    image: "/images/fresh-cheese.jpg",
    alt: "Brânză proaspătă de vacă, tăiată, pe un tocător de lemn.",
    note: "peste cartofi fierbinți!",
    tint: "#f6ead2",
  },
  {
    id: "telemea",
    name: "Telemea de vacă",
    family: "Brânzeturi",
    detail: "Sărată blând, ținută în saramură. Cu roșii și ceapă verde.",
    image: "/images/telemea.jpg",
    alt: "Felii de telemea în saramură, cu verdeață, într-un bol.",
    tint: "#e9efdf",
  },
  {
    id: "cascaval",
    name: "Cașcaval",
    family: "Brânzeturi",
    detail: "Elastic și untos. Pentru pâine prăjită și pentru topit.",
    image: "/images/cascaval.jpg",
    alt: "Pană de cașcaval, pe o masă de lemn, cu pădure în fundal.",
    tint: "#f7e3b8",
  },
  {
    id: "urda",
    name: "Urdă",
    family: "Brânzeturi",
    detail: "Moale și dulceagă, din zer. Pentru plăcinte și clătite.",
    image: "/images/urda.jpg",
    alt: "Urdă moale, în două sfere, pe o farfurie.",
    tint: "#f2ece0",
  },
  {
    id: "smantana",
    name: "Smântână",
    family: "Din smântână",
    detail: "Groasă, stă în lingură. Pentru ciorbă și mămăligă.",
    image: "/images/sour-cream.jpg",
    alt: "Bol cu smântână cremoasă, pe o pânză de in.",
    tint: "#f5ecdc",
  },
  {
    id: "unt",
    name: "Unt",
    family: "Din smântână",
    detail: "Galben-pai, uns gros pe pâine caldă.",
    image: "/images/butter.jpg",
    alt: "Unt uns pe o felie de pâine, pe un tocător de lemn.",
    tint: "#f8e7b6",
  },
];

/** The rest of the counter. No photos yet; shown as a list. */
export const moreProducts = [
  "Caș proaspăt",
  "Brânză de burduf",
  "Lapte bătut",
  "Iaurt de băut",
  "Cașcaval afumat",
  "Brânză cu verdeață",
  "Smântână pentru gătit",
  "Brânză maturată",
] as const;
