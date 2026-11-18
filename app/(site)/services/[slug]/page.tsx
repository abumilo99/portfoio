import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClosingCta } from "@/components/sections/closing-cta";
import { PageHero } from "@/components/sections/page-hero";
import { CTAPair } from "@/components/ui/cta-pair";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { StepList } from "@/components/ui/step-list";
import { getService, serviceDetails } from "@/lib/content/services";

type Params = { slug: string };

export function generateStaticParams() {
  return serviceDetails.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return {
    title: service.title,
    description: service.standfirst,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} — Abumilo`,
      description: service.standfirst,
      url: `/services/${service.slug}`,
      type: "website",
    },
  };
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const others = serviceDetails.filter((item) => item.slug !== service.slug);

  return (
    <main id="main">
      <PageHero
        label={`Service ${service.index} — ${service.title}`}
        title={service.headline}
        standfirst={service.standfirst}
        meta={[
          { label: "Engagement", value: service.key === "maintenance" ? "Monthly retainer" : "Fixed scope" },
          { label: "Agreed first", value: "Written scope and price" },
          { label: "Location", value: "Nigeria · remote, international" },
        ]}
      />

      <section className="section border-b border-line">
        <div className="container-editorial grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow withRule>The problem</Eyebrow>
            <h2 className="mt-6 max-w-[16ch] text-h2 text-foreground">
              What usually brings people here.
            </h2>
          </div>

          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {service.problems.map((problem, index) => (
              <li key={problem} className="border-t border-line pt-5">
                <span className="numeral text-label uppercase tracking-[0.18em] text-faint">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 text-copy text-foreground">{problem}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section border-b border-line">
        <div className="container-editorial">
          <SectionHeading
            label="What is included"
            title="The work, itemised."
            standfirst="Not an exhaustive list of everything a website could contain. The things this engagement is built around."
          />

          <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {service.includes.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <div className="border-t border-line pt-5">
                  <span className="numeral text-label uppercase tracking-[0.18em] text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-h4 text-foreground">{item.title}</h3>
                  <p className="mt-2 text-copy-sm text-muted">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-b border-line">
        <div className="container-editorial grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow withRule>How it works</Eyebrow>
            <h2 className="mt-6 max-w-[16ch] text-h2 text-foreground">
              No mystery between the first call and the final file.
            </h2>
            <p className="mt-6 max-w-prose text-copy text-muted">
              Each stage ends with something you can review, rather than a promise that the next
              one is nearly finished.
            </p>
          </div>

          <Reveal>
            <StepList steps={service.steps} />
          </Reveal>
        </div>
      </section>

      <section className="section border-b border-line">
        <div className="container-editorial grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <Eyebrow withRule>Boundaries</Eyebrow>
            <h2 className="mt-6 max-w-[16ch] text-h2 text-foreground">
              What this is not.
            </h2>
            <p className="mt-6 max-w-prose text-copy text-muted">
              Clear exclusions are part of an honest scope. They protect both sides from
              assumptions.
            </p>
          </div>

          <div>
            <ul className="border-t border-line">
              {service.boundaries.map((boundary) => (
                <li
                  key={boundary}
                  className="border-b border-line py-5 text-copy-sm text-muted"
                >
                  {boundary}
                </li>
              ))}
            </ul>
            <CTAPair service={service.key} className="mt-10" />
          </div>
        </div>
      </section>

      <section className="border-y border-line">
        <div className="container-editorial py-9">
          <div className="flex flex-col gap-6 md:flex-row md:items-baseline md:justify-between">
            <h2 className="text-label uppercase tracking-[0.18em] text-faint">
              Other services
            </h2>
            <div className="flex flex-col gap-4 sm:flex-row sm:gap-10">
              {others.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="font-display text-h4 text-foreground transition-colors duration-300 hover:text-accent"
                >
                  {item.navLabel} <span aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ClosingCta
        label="Enquire"
        title={service.cta}
        copy="A short description of the site and the problem is enough to start. I will reply with whether I can help, what it would involve and what it would cost."
      />
    </main>
  );
}
