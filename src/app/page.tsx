import { Dairy } from "@/components/home/dairy";
import { Hero } from "@/components/home/hero";
import { Manifesto } from "@/components/home/manifesto";
import { Marquee } from "@/components/home/marquee";
import { Products } from "@/components/home/products";
import { Recipe } from "@/components/home/recipe";
import { Reviews } from "@/components/home/reviews";
import { Visit } from "@/components/home/visit";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { StickyCta } from "@/components/layout/sticky-cta";
import { Curtain } from "@/components/motion/curtain";
import { PageMotion } from "@/components/motion/page-motion";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { dairyAddress } from "@/data/place";

/**
 * One static page. Address only in the structured data:
 * no phone, no rating, no review authors.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Dobra Lact",
  address: {
    "@type": "PostalAddress",
    streetAddress: dairyAddress.street,
    postalCode: dairyAddress.postalCode,
    addressLocality: `${dairyAddress.locality}, comuna ${dairyAddress.commune}`,
    addressRegion: dairyAddress.county,
    addressCountry: "RO",
  },
};

export default function Page() {
  return (
    <SmoothScroll>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\u003c") }}
      />
      <Curtain />
      <Header />
      <main id="continut" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <Manifesto />
        <Marquee />
        <Products />
        <Recipe />
        <Dairy />
        <Reviews />
        <Visit />
      </main>
      <Footer />
      <StickyCta />
      <PageMotion />
    </SmoothScroll>
  );
}
