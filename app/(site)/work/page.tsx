import type { Metadata } from "next";
import { ClosingCta } from "@/components/sections/closing-cta";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { WorkCard } from "@/components/ui/work-card";
import { getProjects, workNote } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Selected work",
  description:
    "Client websites designed and built by Abumilo: healthcare, non-profit and beauty engagements, shown with their real status.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const work = getProjects();
  const sectors = Array.from(new Set(work.map((project) => project.category))).join(" · ");

  return (
    <main id="main">
      <PageHero
        label="Selected work"
        title="Client work, presented as it is."
        standfirst="No concepts dressed as commissions, no invented outcomes. Each project below is a real engagement; where a site is no longer online, it says so."
        meta={[
          { label: "Projects", value: `${work.length} listed` },
          { label: "Sectors", value: sectors },
          { label: "Engagement", value: "Bespoke design & build" },
        ]}
      />

      <section className="section">
        <div className="container-editorial">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-x-10 lg:gap-y-16">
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

          <p className="mt-14 max-w-prose border-t border-line pt-6 text-copy-sm text-faint">
            {workNote}
          </p>
        </div>
      </section>

      <ClosingCta
        label="Your project"
        title="The next case study could be yours."
        copy="If you are deciding whether your site needs a rebuild, a rescue or nothing at all, describe it plainly and I will give you a straight answer."
      />
    </main>
  );
}
