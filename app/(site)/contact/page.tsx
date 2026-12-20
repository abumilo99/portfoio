import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { PageHero } from "@/components/sections/page-hero";
import { Eyebrow } from "@/components/ui/eyebrow";
import { MaskReveal } from "@/components/ui/mask-reveal";
import { Reveal } from "@/components/ui/reveal";
import { contact, generalEnquiry, mailtoUrl, whatsappUrl } from "@/lib/content/contact";

export const metadata: Metadata = {
  title: "Private enquiry",
  description:
    "Start a conversation about a bespoke website, ongoing maintenance or an authorised security review. Direct email and WhatsApp, or a short enquiry form.",
  alternates: { canonical: "/contact" },
};

const nextSteps = [
  {
    title: "You write",
    body: "A short description is enough: who you are, what the business does, and what is not working.",
  },
  {
    title: "I reply",
    body: "Personally, with a straight answer about fit and the questions I would need answered next.",
  },
  {
    title: "We decide",
    body: "If it is a fit, the next thing you receive is a written proposal. If it is not, I will say so.",
  },
] as const;

export default function ContactPage() {
  return (
    <main id="main">
      <PageHero
        label="Private enquiry"
        title="Start with a conversation."
        standfirst="No account, no sales sequence. Tell me what you are building and what success looks like; I will reply with a straight answer about whether I am the right person for it."
        meta={[
          { label: "Based", value: `${contact.location} · international projects` },
          { label: "Confidentiality", value: "NDA available on request" },
          { label: "Enquiries", value: "Read and answered personally" },
        ]}
      />

      <section className="section border-b border-line">
        <div className="container-editorial grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <Reveal variant="fade">
              <Eyebrow withRule>Direct routes</Eyebrow>
            </Reveal>
            <MaskReveal as="h2" className="mt-6 text-h2 text-foreground">
              Or skip the form.
            </MaskReveal>
            <Reveal delay={0.08}>
              <p className="mt-6 max-w-prose text-copy text-muted">
                Email and WhatsApp reach me directly. If you already know what you need, either
                is faster than a form.
              </p>

              <ul className="mt-10 space-y-6 border-t border-line pt-8">
                <li>
                  <span className="block text-label uppercase tracking-[0.18em] text-faint">
                    Email
                  </span>
                  <a
                    href={mailtoUrl(generalEnquiry.emailSubject, generalEnquiry.emailBody)}
                    className="mt-2 inline-block text-copy text-foreground transition-colors duration-300 hover:text-accent"
                  >
                    {contact.email}
                  </a>
                </li>
                <li>
                  <span className="block text-label uppercase tracking-[0.18em] text-faint">
                    WhatsApp
                  </span>
                  <a
                    href={whatsappUrl(generalEnquiry.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-copy text-foreground transition-colors duration-300 hover:text-accent"
                  >
                    Message directly
                  </a>
                </li>
                <li>
                  <span className="block text-label uppercase tracking-[0.18em] text-faint">
                    Location
                  </span>
                  <span className="mt-2 inline-block text-copy text-muted">
                    {contact.location} · international projects
                  </span>
                </li>
              </ul>

              <p className="mt-8 text-[0.8125rem] leading-relaxed text-faint">
                Details shared through this form are used only to respond to your enquiry. Read
                the{" "}
                <Link href="/privacy" className="link-quiet">
                  privacy notice
                </Link>
                .
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <EnquiryForm />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-editorial">
          <Reveal variant="fade">
            <Eyebrow withRule>What happens next</Eyebrow>
          </Reveal>
          <MaskReveal as="h2" className="mt-6 max-w-[20ch] text-h2 text-foreground">
            Three steps, no funnel.
          </MaskReveal>

          <ol className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-3">
            {nextSteps.map((step, index) => (
              <Reveal
                as="li"
                key={step.title}
                delay={index * 0.07}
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
                  {step.title}
                </h3>
                <p className="mt-2 text-copy-sm text-muted">{step.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
