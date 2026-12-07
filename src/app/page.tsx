import { LocalBusinessJsonLd } from "@/components/seo/local-business-jsonld";
import { QuoteProvider } from "@/components/quote/quote-provider";
import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { Brands } from "@/components/sections/brands";
import { Services } from "@/components/sections/services";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Coverage } from "@/components/sections/coverage";
import { Reviews } from "@/components/sections/reviews";
import { WhyUs } from "@/components/sections/why-us";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { Footer } from "@/components/sections/footer";
import { StickyWhatsAppBar } from "@/components/sections/sticky-whatsapp-bar";

export default function Home() {
  return (
    <QuoteProvider>
      <Header />
      <main>
        <Hero />
        <Brands />
        <Services />
        <HowItWorks />
        <Coverage />
        <Reviews />
        <WhyUs />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StickyWhatsAppBar />
      <LocalBusinessJsonLd />
    </QuoteProvider>
  );
}
