import { Providers } from "@/components/layout/Providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { LangFade } from "@/components/layout/LangFade";
import { SkipLink } from "@/components/layout/SkipLink";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Programs } from "@/components/sections/Programs";
import { Groups } from "@/components/sections/Groups";
import { Food } from "@/components/sections/Food";
import { Clubs } from "@/components/sections/Clubs";
import { Teachers } from "@/components/sections/Teachers";
import { Gallery } from "@/components/sections/Gallery";
import { News } from "@/components/sections/News";
import { Documents } from "@/components/sections/Documents";
import { Contacts } from "@/components/sections/Contacts";

export default function HomePage() {
  return (
    <Providers>
      <SkipLink />
      <Header />
      <LangFade>
        <main id="main">
          <Hero />
          <About />
          <Programs />
          <Groups />
          <Food />
          <Clubs />
          <Teachers />
          <Gallery />
          <News />
          <Documents />
          <Contacts />
        </main>
        <Footer />
      </LangFade>
      <FloatingWhatsApp />
    </Providers>
  );
}
