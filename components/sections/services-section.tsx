import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceCard } from "@/components/ui/service-card";
import { services } from "@/lib/content/home";

export function ServicesSection() {
  return (
    <section id="services" className="section border-b border-line">
      <div className="container-editorial">
        <SectionHeading
          label="Services"
          title="Three disciplines. One accountable professional."
          standfirst="Most studios hand you to a project manager after launch. The relationship continues here, because a website is infrastructure, not a delivery."
        />

        <div className="mt-16 grid gap-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {services.map((service, index) => (
            <Reveal key={service.index} delay={index * 0.08}>
              <ServiceCard
                index={service.index}
                title={service.title}
                headline={service.headline}
                copy={service.copy}
                deliverables={service.deliverables}
                href={service.href}
                ctaLabel={service.cta}
              />
            </Reveal>
          ))}
        </div>

        <p className="mt-14 max-w-prose text-copy-sm text-faint">
          Every engagement begins with a written scope: what is included, what is not, what it
          costs and when it will be finished. No open-ended arrangements.
        </p>
      </div>
    </section>
  );
}
