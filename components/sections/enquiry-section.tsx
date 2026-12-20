import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Eyebrow } from "@/components/ui/eyebrow";
import { MaskReveal } from "@/components/ui/mask-reveal";
import { Reveal } from "@/components/ui/reveal";
import { contact, generalEnquiry, mailtoUrl, whatsappUrl } from "@/lib/content/contact";

export function EnquirySection() {
  return (
    <section id="contact" className="section">
      <div className="container-editorial grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <Reveal variant="fade">
            <Eyebrow withRule>Private enquiry</Eyebrow>
          </Reveal>
          <MaskReveal as="h2" className="mt-6 text-h2 text-foreground">
            Start with a conversation.
          </MaskReveal>
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-prose text-copy text-muted">
              Six fields, no account, no sales sequence. Tell me what you are building and what
              success looks like; I will reply with a straight answer about whether I am the
              right person for it.
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <ul className="mt-10 space-y-4 border-t border-line pt-8">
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
              NDAs available on request. Details shared through this form are used only to
              respond to your enquiry.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:pt-2">
          <EnquiryForm />
        </Reveal>
      </div>
    </section>
  );
}
