import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { WorkCard } from "@/components/ui/work-card";
import { work } from "@/lib/content/home";

export function WorkSection() {
  return (
    <section id="work" className="section border-b border-line">
      <div className="container-editorial">
        <SectionHeading
          label="Selected work"
          title="Client work, presented as it is."
          standfirst="No concepts dressed as commissions. Where a site is no longer online, it says so."
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-x-10 lg:gap-y-16">
          {work.map((project, index) => (
            <Reveal
              key={project.slug}
              delay={index * 0.06}
              className={index === 0 ? "lg:col-span-2" : undefined}
            >
              <WorkCard
                title={project.title}
                category={project.category}
                image={project.image}
                href={project.href}
                note={project.note}
                priority={project.priority}
                wide={index === 0}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
