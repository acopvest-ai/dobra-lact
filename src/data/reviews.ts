/**
 * Google reviews, copied as given. No invented names.
 * Stars only where the source marked five; the cheese note stays a quote.
 */
export type Review = {
  id: string;
  quote: string;
  stars: 5 | null;
};

export const reviews: Review[] = [
  {
    id: "calitate",
    stars: 5,
    quote:
      "Am rămas foarte plăcut impresionat de calitatea produselor. Brânzeturile sunt gustoase și proaspete, iaurturile au o consistență excelentă, iar gustul se simte natural, fără compromisuri. Se vede atenția acordată calității și ingredientelor. Recomand cu încredere această firmă tuturor celor care caută produse lactate autentice și de înaltă calitate.",
  },
  {
    id: "branza",
    stars: null,
    quote:
      "Brânza Dobralact m-a surprins foarte plăcut. Are un gust echilibrat, e cremoasă cât trebuie și se topește excelent. Am încercat-o peste niște cartofi prăjiți fierbinți și a ieșit o combinație de nota 10. Dacă îi mai pui și puțin usturoi sau niște verdeață, deja vorbim de comfort food adevărat. Cu siguranță o voi cumpăra din nou. Bravo!",
  },
  {
    id: "sana",
    stars: 5,
    quote:
      "Am cumpărat de mai multe ori de la DobraLact și am fost mereu mulțumită. Brânzeturile sunt foarte bune, proaspete, iar sana este delicioasă. Se simte calitatea. Recomand cu drag!",
  },
];
