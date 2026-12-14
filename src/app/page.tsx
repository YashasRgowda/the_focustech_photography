import { preload } from "react-dom";
import { HERO_POSTER, SITE } from "@/data/site";
import { FilmModal } from "@/components/site/FilmPlayer";
import { Header } from "@/components/site/Header";
import { Loader } from "@/components/site/Loader";
import { ScrollEffects } from "@/components/site/ScrollEffects";
import { SiteProvider } from "@/components/site/SiteProvider";
import { About } from "@/components/sections/About";
import { Collections } from "@/components/sections/Collections";
import { Destinations } from "@/components/sections/Destinations";
import { Enquire } from "@/components/sections/Enquire";
import { Films } from "@/components/sections/Films";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Portfolio } from "@/components/sections/Portfolio";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE.name,
  description: "Wedding, pre-wedding, maternity, newborn and event photography and films.",
  image: "/img/og-image.jpg",
  telephone: SITE.phones.map((p) => p.schema),
  address: { "@type": "PostalAddress", addressLocality: SITE.city, addressRegion: SITE.region, addressCountry: "IN" },
  areaServed: { "@type": "Country", name: "India" },
};

export default function Home() {
  preload(HERO_POSTER, { as: "image" });
  return (
    <SiteProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Loader />
      <a
        className="fixed top-3 left-3 z-200 -translate-y-[160%] bg-ink px-[18px] py-3 font-sans text-[.72rem] leading-none font-medium tracking-[.2em] text-paper uppercase transition-transform duration-[.4s] ease-lux focus:translate-y-0"
        href="#main"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Collections />
        <Portfolio />
        <Films />
        <Destinations />
        <Enquire />
      </main>
      <Footer />
      <FilmModal />
      <ScrollEffects />
    </SiteProvider>
  );
}
