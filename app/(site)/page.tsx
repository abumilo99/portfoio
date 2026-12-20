import type { Metadata } from "next";
import { ApproachSection } from "@/components/sections/approach-section";
import { ClientsSection } from "@/components/sections/clients-section";
import { EnquirySection } from "@/components/sections/enquiry-section";
import { Hero } from "@/components/sections/hero";
import { Intro } from "@/components/sections/intro";
import { PhilosophySection } from "@/components/sections/philosophy-section";
import { PrinciplesSection } from "@/components/sections/principles-section";
import { ServicesSection } from "@/components/sections/services-section";
import { WorkSection } from "@/components/sections/work-section";
import { Marquee } from "@/components/ui/marquee";
import { site } from "@/lib/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    title: "Abumilo | Bespoke websites, maintenance and security",
    description: site.positioning,
    url: "/",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <Marquee />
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
  );
}
