import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ApproachSection } from "@/components/sections/approach-section";
import { ClientsSection } from "@/components/sections/clients-section";
import { EnquirySection } from "@/components/sections/enquiry-section";
import { Hero } from "@/components/sections/hero";
import { Intro } from "@/components/sections/intro";
import { PhilosophySection } from "@/components/sections/philosophy-section";
import { PrinciplesSection } from "@/components/sections/principles-section";
import { ServicesSection } from "@/components/sections/services-section";
import { WorkSection } from "@/components/sections/work-section";

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      {/* scroll-margin on #home keeps the fixed header from covering the hero */}
      <main id="main">
        <Hero />
        <Intro />
        <ServicesSection />
        <PrinciplesSection />
        <ClientsSection />
        <WorkSection />
        <ApproachSection />
        <PhilosophySection />
        {/*
          Testimonials are intentionally absent: no genuine, consented quotes exist yet.
          The QuoteBlock component renders nothing without consent, by design.
        */}
        <EnquirySection />
      </main>

      <SiteFooter />
    </>
  );
}
