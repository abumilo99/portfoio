import Link from "next/link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { introFacts } from "@/lib/content/home";

export function Intro() {
  return (
    <section id="about" className="section border-b border-line">
      <div className="container-editorial grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow withRule>Introduction</Eyebrow>
          <h2 className="mt-6 text-h2 text-foreground">
            One person accountable for the whole surface.
          </h2>
        </div>

        <Reveal className="flex flex-col gap-7">
          <p className="text-body-lg font-light text-muted">
            I design and build websites, keep them working, and look at them the way an attacker
            would. Most people selling web work stop at launch. The interesting part — and the
            part clients actually pay for — is everything that happens afterwards.
          </p>
          <p className="max-w-prose text-copy text-muted">
            My background is front-end development, with a parallel study of networking, cloud
            computing and ethical hacking. That combination is deliberate: a site that looks
            considered but leaks a form field is not a finished piece of work. I am based in
            Nigeria and work with clients internationally.
          </p>

          <dl className="mt-4 grid gap-x-10 gap-y-6 border-t border-line pt-8 sm:grid-cols-2">
            {introFacts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-label uppercase tracking-[0.18em] text-faint">
                  {fact.label}
                </dt>
                <dd className="mt-2 text-copy-sm text-foreground">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <Link
            href="/about"
            className="mt-2 inline-flex items-center gap-2 text-label uppercase tracking-[0.16em] text-accent transition-colors duration-300 hover:text-foreground"
          >
            More about the practice <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
