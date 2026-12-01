import { dairyAddress } from "@/data/place";

/** Shared anchors so the header, the menu and the footer stay in step. */
export const siteNav = [
  { href: "#produse", label: "Produse", note: "din vitrina noastră" },
  { href: "#reteta", label: "Rețeta", note: "de nota 10" },
  { href: "#laptaria", label: "Lăptăria", note: "sub pădure" },
  { href: "#pareri", label: "Păreri", note: "de la clienți" },
  { href: "#vizita", label: "Vizită", note: "cum ajungi" },
] as const;

export const mapsUrl = dairyAddress.mapsUrl;
