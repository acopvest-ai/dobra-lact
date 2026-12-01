/**
 * The address the dairy asked us to publish.
 * The public register lists a different street number; this file keeps the
 * number they chose. Maps link only — no phone, email, or hours.
 */
export const dairyAddress = {
  street: "Strada Regele Mihai I 155",
  postalCode: "517778",
  locality: "Dobra",
  commune: "Șugag",
  county: "Alba",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Strada+Regele+Mihai+I+155,+Dobra,+Alba",
} as const;
