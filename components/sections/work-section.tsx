import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { WorkCard } from "@/components/ui/work-card";
import { getProjects } from "@/lib/projects";

export function WorkSection() {
  const work = getProjects();

  return (
    <section id="work" className="section border-b border-line">
      <div className="container-editorial">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            label="Selected work"
            title="Client work, presented as it is."
            standfirst="No concepts dressed as commissions. Where a site is no longer online, it says so."
          />
          <Link
            href="/work"
            className="inline-flex shrink-0 items-center gap-2 text-label uppercase tracking-[0.16em] text-accent transition-colors duration-300 hover:text-foreground"
          >
            All work{" "}
            <span aria-hidden="true" className="link-arrow">
              →
            </span>
          </Link>
        </div>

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
                detailHref={`/work/${project.slug}`}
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
