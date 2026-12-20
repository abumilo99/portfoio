import type { Metadata } from "next";
import Link from "next/link";
import { ClosingCta } from "@/components/sections/closing-cta";
import { PageHero } from "@/components/sections/page-hero";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ImageFrame } from "@/components/ui/image-frame";
import { MaskReveal } from "@/components/ui/mask-reveal";
import { Reveal } from "@/components/ui/reveal";
import { accountability, aboutFacts, notThis } from "@/lib/content/about";
import { principles } from "@/lib/content/home";

export const metadata: Metadata = {
  title: "About",
  description:
    "Abumilo is the practice of Abubakar Taiye, a web developer offering bespoke website design, ongoing maintenance and authorised security review, from Nigeria.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main id="main">
      <PageHero
        label="About"
        title="One person, accountable for the whole surface."
        standfirst="Abumilo is the practice of Abubakar Taiye, a web developer with a parallel study of networking, cloud computing and ethical hacking."
        meta={aboutFacts}
      />

      <section className="section border-b border-line" aria-label="Portraits of Abubakar Taiye">
        <div className="container-editorial">
          <div className="grid gap-x-6 gap-y-12 md:grid-cols-12 md:gap-x-10 lg:gap-x-12">
            <div className="md:col-span-6">
              <Reveal variant="fade">
                <ImageFrame
                  src="/images/abubakar-at-work.jpg"
                  alt="Abubakar Taiye seated at a desk with code on a monitor, making a peace sign."
                  aspect="4/5"
                  caption="01 · At work"
                  sizes="(min-width: 768px) 46vw, 100vw"
                />
              </Reveal>
            </div>
            <div className="ml-auto w-[82%] md:col-span-4 md:col-start-9 md:ml-0 md:mt-20 md:w-auto lg:mt-32">
              <Reveal variant="fade" delay={0.12}>
                <ImageFrame
                  src="/images/abubakar-portrait.jpg"
                  alt="Portrait of Abubakar Taiye in cream traditional attire and a tan cap."
                  aspect="4/5"
                  caption="02 · Abubakar Taiye"
                  sizes="(min-width: 768px) 30vw, 82vw"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-b border-line">
        <div className="container-editorial grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal variant="fade">
              <Eyebrow withRule>The practice</Eyebrow>
            </Reveal>
            <MaskReveal as="h2" className="mt-6 max-w-[15ch] text-h2 text-foreground">
              Design, engineering and security in one conversation.
            </MaskReveal>
          </div>

          <div className="flex flex-col gap-6">
            <Reveal>
              <p className="text-body-lg font-light text-muted">
                Most web work is sold in parts: a designer, then a developer, then someone for
                maintenance, then a separate security review. Each handover loses context, and
                the person who owns the outcome has to manage all of them.
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="text-copy text-muted">
                This practice is deliberately one person. I design and build the site, keep it
                working afterwards, and review it the way an attacker would. The combination is
                not a marketing position: a site that looks considered but leaks a form field is
                not a finished piece of work.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="text-copy text-muted">
                The work is built for people whose reputation arrives before they do: founders,
                professional practices, family offices, healthcare and mission-led organisations.
                Often that means restraint: fewer pages, clearer language, faster pages, and
                nothing added because a competitor has one.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="text-copy text-muted">
                I am based in Nigeria and work with clients internationally. Engagements are
                either a fixed scope or an ongoing care plan, and both begin with the same thing:
                a written proposal you can disagree with before any money changes hands.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section border-b border-line">
        <div className="container-editorial">
          <Reveal variant="fade">
            <Eyebrow withRule>Why one person</Eyebrow>
          </Reveal>
          <MaskReveal as="h2" className="mt-6 max-w-[20ch] text-h2 text-foreground">
            The advantages are practical, not sentimental.
          </MaskReveal>

          <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-3">
            {accountability.map((item, index) => (
              <Reveal
                key={item.title}
                delay={index * 0.06}
                className="group relative border-t border-line pt-5"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-700 ease-editorial group-hover:scale-x-100"
                />
                <span className="numeral text-label uppercase tracking-[0.18em] text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-h4 text-foreground transition-colors duration-500 group-hover:text-accent">
                  {item.title}
                </h3>
                <p className="mt-2 text-copy-sm text-muted">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-invert text-on-invert">
        <div className="container-editorial section">
          <Eyebrow tone="invert">What this is not</Eyebrow>
          <MaskReveal as="h2" className="mt-6 max-w-[24ch] text-h2 text-on-invert">
            An honest list of limits.
          </MaskReveal>
          <ul className="mt-12 grid gap-x-12 gap-y-6 md:grid-cols-2">
            {notThis.map((item, index) => (
              <Reveal
                as="li"
                key={item}
                delay={index * 0.06}
                className="border-t border-invert-line pt-5 text-copy-sm text-on-invert-muted"
              >
                {item}
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.1}>
            <p className="mt-12 max-w-prose border-t border-invert-line pt-6 text-[0.8125rem] leading-relaxed text-on-invert-muted">
              If something you need is outside these limits, say so. The answer may be a
              recommendation to someone better suited to it.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section border-b border-line">
        <div className="container-editorial">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Reveal variant="fade">
                <Eyebrow withRule>Principles</Eyebrow>
              </Reveal>
              <MaskReveal as="h2" className="mt-6 max-w-[20ch] text-h2 text-foreground">
                Six commitments that shape the work.
              </MaskReveal>
            </div>
            <Reveal variant="fade" delay={0.1} className="shrink-0">
              <Link
                href="/approach"
                className="inline-flex items-center gap-2 text-label uppercase tracking-[0.16em] text-accent transition-colors duration-300 hover:text-foreground"
              >
                How the work runs{" "}
                <span aria-hidden="true" className="link-arrow">
                  →
                </span>
              </Link>
            </Reveal>
          </div>

          <ul className="mt-12 grid gap-x-12 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {principles.map((principle, index) => (
              <Reveal
                as="li"
                key={principle.number}
                delay={(index % 3) * 0.06}
                className="group relative border-t border-line pt-5"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-700 ease-editorial group-hover:scale-x-100"
                />
                <span className="numeral text-label uppercase tracking-[0.18em] text-accent">
                  {principle.number}
                </span>
                <h3 className="mt-3 text-h4 text-foreground transition-colors duration-500 group-hover:text-accent">
                  {principle.title}
                </h3>
                <p className="mt-2 text-copy-sm text-muted">{principle.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCta
        label="Introduction"
        title="If this sounds like the right kind of working relationship."
        copy="Tell me who you are, what the business does and what is not working. I will reply personally."
      />
    </main>
  );
}
