import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { PrincipleRow } from "@/components/ui/principle-row";
import { principles } from "@/lib/content/home";

export function PrinciplesSection() {
  return (
    <section className="section border-b border-line">
      <div className="container-editorial">
        <SectionHeading
          label="Principles"
          title="Beyond the website. Beyond the code."
          standfirst="Six commitments that shape how the work is done and how it is handed over."
        />

        <div className="mt-10">
          {principles.map((principle, index) => (
            <Reveal key={principle.number} delay={index * 0.05}>
              <PrincipleRow number={principle.number} title={principle.title}>
                {principle.body}
              </PrincipleRow>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
