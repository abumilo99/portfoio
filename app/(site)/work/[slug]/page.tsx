import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClosingCta } from "@/components/sections/closing-cta";
import { PageHero } from "@/components/sections/page-hero";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ImageFrame } from "@/components/ui/image-frame";
import { MaskReveal } from "@/components/ui/mask-reveal";
import { Reveal } from "@/components/ui/reveal";
import { getProject, getProjects, workNote } from "@/lib/projects";

type Params = { slug: string };

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.shortTitle,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.title} | Abumilo`,
      description: project.summary,
      url: `/work/${project.slug}`,
      images: [{ url: project.image, width: 1600, height: 1067, alt: project.title }],
      type: "article",
    },
  };
}

export default async function WorkDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const others = getProjects().filter((item) => item.slug !== project.slug);

  return (
    <main id="main">
      <PageHero
        label={`Client work · ${project.category}`}
        title={project.title}
        standfirst={project.summary}
        meta={[
          { label: "Status", value: project.href ? "Live" : (project.note ?? "Offline") },
          { label: "Sector", value: project.category },
          { label: "Engagement", value: "Bespoke design & build" },
        ]}
      />

      <section className="section border-b border-line">
        <div className="container-editorial">
          <Reveal>
            <ImageFrame
              src={project.image}
              alt={`${project.title} · website preview`}
              aspect="3/2"
              sizes="(min-width: 1024px) 90vw, 100vw"
              caption={`${project.title} · website preview`}
              priority
            />
          </Reveal>

          <div className="mt-16 grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Reveal variant="fade">
                <Eyebrow withRule>Context</Eyebrow>
              </Reveal>
              <MaskReveal as="h2" className="mt-6 max-w-[16ch] text-h2 text-foreground">
                What the site had to do.
              </MaskReveal>
            </div>

            <div>
              <Reveal>
                <p className="text-body-lg font-light text-muted">{project.context}</p>
              </Reveal>

              <Reveal delay={0.08}>
                <h3 className="mt-12 text-label uppercase tracking-[0.18em] text-faint">
                  Scope
                </h3>
                <ul className="mt-5 grid gap-x-10 gap-y-3 sm:grid-cols-2">
                  {project.scope.map((item, index) => (
                    <Reveal
                      as="li"
                      key={item}
                      delay={index * 0.05}
                      className="border-t border-line pt-3 text-copy-sm text-muted"
                    >
                      {item}
                    </Reveal>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.14}>
                <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-6">
                  {project.href ? (
                    <>
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-label uppercase tracking-[0.16em] text-accent transition-colors duration-300 hover:text-foreground"
                      >
                        View live site{" "}
                        <span aria-hidden="true" className="link-arrow link-arrow--ne">
                          ↗
                        </span>
                      </a>
                      <span className="text-label uppercase tracking-[0.16em] text-faint">
                        Opens in a new tab
                      </span>
                    </>
                  ) : (
                    <span className="text-label uppercase tracking-[0.16em] text-faint">
                      {project.note ?? "Not publicly available"}
                    </span>
                  )}
                </div>

                <p className="mt-8 text-copy-sm text-faint">{workNote}</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line">
        <div className="container-editorial py-9">
          <div className="flex flex-col gap-6 md:flex-row md:items-baseline md:justify-between">
            <h2 className="text-label uppercase tracking-[0.18em] text-faint">
              More work
            </h2>
            <div className="flex flex-col gap-4 sm:flex-row sm:gap-10">
              {others.map((item) => (
                <Link
                  key={item.slug}
                  href={`/work/${item.slug}`}
                  className="inline-flex items-center gap-2 font-display text-h4 text-foreground transition-colors duration-300 hover:text-accent"
                >
                  {item.shortTitle}{" "}
                  <span aria-hidden="true" className="link-arrow">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ClosingCta
        label="Enquire"
        title="Discuss something similar."
        copy="If this is the kind of work your organisation needs, describe the situation and I will tell you how I would approach it."
      />
    </main>
  );
}
