import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { MaskReveal } from "@/components/ui/mask-reveal";
import { Reveal } from "@/components/ui/reveal";
import { contact, generalEnquiry, mailtoUrl, whatsappUrl } from "@/lib/content/contact";

export function ClosingCta({
  label = "Next step",
  title = "Start with a conversation.",
  copy = "Tell me what you are building and what success looks like. I will reply with a straight answer about whether I am the right person for it.",
}: {
  label?: string;
  title?: string;
  copy?: string;
}) {
  return (
    <section className="section">
      <div className="container-editorial">
        <div className="border-t border-line pt-12">
          <Reveal variant="fade">
            <Eyebrow withRule>{label}</Eyebrow>
          </Reveal>
          <MaskReveal as="h2" className="mt-6 max-w-[18ch] text-h2 text-foreground">
            {title}
          </MaskReveal>
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-prose text-copy text-muted">{copy}</p>
          </Reveal>

          <Reveal delay={0.14} className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href={mailtoUrl(generalEnquiry.emailSubject, generalEnquiry.emailBody)}>
              Write an email
            </Button>
            <Button href={whatsappUrl(generalEnquiry.whatsapp)} variant="outline" external>
              Discuss on WhatsApp
            </Button>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-8 text-[0.8125rem] leading-relaxed text-faint">
              Or write directly to{" "}
              <a
                href={mailtoUrl(generalEnquiry.emailSubject, generalEnquiry.emailBody)}
                className="link-quiet"
              >
                {contact.email}
              </a>
              . NDAs available on request.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
