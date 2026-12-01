import type { Metadata, Viewport } from "next";
import { Caveat, Figtree, Fraunces } from "next/font/google";
import "./globals.css";

/* latin-ext covers Romanian diacritics (ă â î ș ț). */
const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK", "opsz"],
  variable: "--font-fraunces",
});

const figtree = Figtree({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-figtree",
});

const caveat = Caveat({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-caveat",
});

export const metadata: Metadata = {
  title: "Dobra Lact — lapte bun, de la munte",
  description:
    "Lăptăria din Dobra, comuna Șugag, județul Alba. Sana, kefir, iaurt, telemea, cașcaval și brânză proaspătă, făcute cu grijă, din inima Transilvaniei.",
};

export const viewport: Viewport = {
  themeColor: "#fffaf1",
};

/*
 * js-motion goes on before paint so intro headlines stay hidden until GSAP splits
 * them (no flash). Reduced-motion users never get the class.
 */
const motionFlag = `if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js-motion')`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ro"
      className={`${fraunces.variable} ${figtree.variable} ${caveat.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
      </head>
      <body>
        {children}
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
