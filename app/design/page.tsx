import type { Metadata } from "next";
import { GridOverlay } from "@/components/design/grid-overlay";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { CTAPair } from "@/components/ui/cta-pair";
import { Divider } from "@/components/ui/divider";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ImageFrame } from "@/components/ui/image-frame";
import { PrincipleRow } from "@/components/ui/principle-row";
import { QuoteBlock } from "@/components/ui/quote-block";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceCard } from "@/components/ui/service-card";
import { StepList } from "@/components/ui/step-list";

export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
};

const palette = [
  { name: "Ink", token: "--ink", value: "#0B0B0C", note: "Default surface" },
  { name: "Ink raised", token: "--ink-raised", value: "#121214", note: "Cards, insets" },
  { name: "Ivory", token: "--ivory", value: "#F5F1E8", note: "Primary text on ink · 17.5:1" },
  { name: "Ivory muted", token: "--ivory-muted", value: "#C9C3B6", note: "Secondary · 11.3:1" },
  { name: "Champagne", token: "--champagne", value: "#B8975A", note: "Accent on ink · 7.1:1" },
  { name: "Champagne deep", token: "--accent (light)", value: "#6F5A2E", note: "Accent on ivory · 5.8:1" },
];

const typeScale = [
  { token: "display-xl", size: "clamp(3rem, 7vw, 6.5rem)", weight: "300", use: "Hero statement" },
  { token: "display", size: "clamp(2.5rem, 5vw, 4.5rem)", weight: "300", use: "Page titles" },
  { token: "h2", size: "clamp(2rem, 3.6vw, 3.25rem)", weight: "300", use: "Section titles" },
  { token: "h3", size: "clamp(1.5rem, 2.4vw, 2.125rem)", weight: "400", use: "Component titles" },
  { token: "h4", size: "1.375rem", weight: "400", use: "Card titles" },
  { token: "body-lg", size: "1.125rem / 1.7", weight: "300", use: "Standfirst" },
  { token: "body", size: "1.0625rem / 1.65", weight: "400", use: "Body copy" },
  { token: "body-sm", size: "0.9375rem / 1.6", weight: "400", use: "Captions, lists" },
  { token: "label", size: "0.6875rem · 0.18em", weight: "500", use: "Eyebrows, nav" },
];

const services = [
  {
    index: "I",
    title: "Design & Build",
    headline: "Your digital presence is part of your reputation.",
    copy:
      "A bespoke website, designed around your brand and engineered for the way your clients actually decide. No templates, no borrowed layouts.",
    deliverables: ["Bespoke design", "Front-end development", "Performance & basic SEO"],
    href: "/services/design",
  },
  {
    index: "II",
    title: "Maintain",
    headline: "Launching a website is not the finish line.",
    copy:
      "Routine care: content updates, dependency upgrades, broken-link checks, backups verified and a report you can actually read.",
    deliverables: ["Monthly care plan", "Content & updates", "Monitoring & reports"],
    href: "/services/maintenance",
  },
  {
    index: "III",
    title: "Secure",
    headline: "A beautiful website is not necessarily a secure website.",
    copy:
      "Authorised reviews of your site within an agreed scope, with findings written for decision-makers rather than other engineers.",
    deliverables: ["Security review", "Vulnerability assessment", "Remediation guidance"],
    href: "/services/security",
  },
] as const;

const principles = [
  {
    number: "01",
    title: "Design With Purpose",
    body:
      "Every visual decision should serve the brand, communicate value and improve the visitor experience — not decorate it.",
  },
  {
    number: "02",
    title: "Security From the Start",
    body:
      "Security is not an afterthought. It influences how experiences are designed, developed and maintained from the first commit.",
  },
  {
    number: "03",
    title: "Performance Matters",
    body:
      "A website should feel responsive and accessible, not unnecessarily complicated. Weight is a design decision.",
  },
] as const;

const steps = [
  {
    number: "01",
    title: "Discovery",
    description: "Understand the person, the business and the objective before a pixel is drawn.",
    duration: "Week 1",
  },
  {
    number: "02",
    title: "Assessment",
    description: "Identify requirements, constraints, existing weaknesses and the opportunities worth pursuing.",
    duration: "Week 1",
  },
  {
    number: "03",
    title: "Proposal",
    description: "A written scope: deliverables, timeline, price and what is explicitly out of scope.",
    duration: "Week 2",
  },
] as const;

function Specimen({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-line py-section first:border-t-0">
      <div className="container-editorial">
        <div className="flex items-baseline gap-4">
          <span className="font-display text-numeral numeral leading-none text-accent-faint">
            {label.split(".")[0]}
          </span>
          <h2 className="text-h3 text-foreground">{label.split(".").slice(1).join(".").trim()}</h2>
        </div>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

export default function DesignSystemPage() {
  return (
    <main id="main">
      <header className="sticky top-0 z-30 border-b border-line bg-surface">
        <div className="container-editorial flex h-[4.5rem] items-center justify-between">
          <div className="flex items-baseline gap-4">
            <span className="font-display text-[1.35rem] tracking-[0.22em] text-foreground">
              ABUMILO
            </span>
            <span className="hidden text-label uppercase tracking-[0.18em] text-faint sm:inline">
              Stage 2 · Design system
            </span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Specimen hero */}
      <section className="container-editorial pb-section pt-24 md:pt-32">
        <Eyebrow withRule>Design system — production tokens</Eyebrow>
        <h1 className="mt-8 max-w-[18ch] text-display-xl text-foreground">
          A quieter kind of premium.
        </h1>
        <p className="mt-8 max-w-prose text-body-lg font-light text-muted">
          Everything on this page is the real component code, not a mockup. Toggle the theme,
          open the grid, and judge the feel before a single page is assembled.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <Button href="#components" withArrow>
            Jump to components
          </Button>
          <span className="text-label uppercase tracking-[0.18em] text-faint">
            Dark by default · ivory inversion · champagne accent
          </span>
        </div>
      </section>

      <Specimen label="01. Type">
        <div className="grid gap-16 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="font-display text-display font-light leading-[1.02] tracking-[-0.02em] text-foreground">
              Designed with intention.
              <br />
              Built with precision.
              <br />
              <em className="text-accent">Maintained with care.</em>
              <br />
              Secured with purpose.
            </p>
            <p className="mt-10 max-w-prose text-body text-muted">
              Cormorant Garamond carries the editorial voice at display sizes; Inter carries
              everything you actually have to read. The contrast between the two is the identity —
              there is no third typeface, and there never will be.
            </p>
          </div>

          <div className="divide-y divide-line border-y border-line">
            {typeScale.map((row) => (
              <div key={row.token} className="grid grid-cols-[1fr_auto] gap-4 py-4">
                <div>
                  <p className="text-copy-sm text-foreground">{row.token}</p>
                  <p className="mt-1 text-[0.75rem] text-faint">{row.size}</p>
                </div>
                <div className="text-right">
                  <p className="text-label uppercase tracking-[0.18em] text-accent">{row.weight}</p>
                  <p className="mt-1 text-[0.75rem] text-faint">{row.use}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Specimen>

      <Specimen label="02. Colour">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {palette.map((swatch) => (
            <div key={swatch.token} className="border border-line">
              <div className="h-28 w-full" style={{ backgroundColor: swatch.value }} />
              <div className="flex items-baseline justify-between gap-4 px-4 py-4">
                <div>
                  <p className="text-copy-sm text-foreground">{swatch.name}</p>
                  <p className="mt-1 font-mono text-[0.7rem] text-faint">{swatch.token}</p>
                </div>
                <div className="text-right">
                  <p className="text-label uppercase tracking-[0.14em] text-accent">
                    {swatch.value}
                  </p>
                  <p className="mt-1 text-[0.7rem] text-faint">{swatch.note}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-prose text-copy-sm text-faint">
          Champagne on ink measures 7.1:1; on ivory the accent deepens to 5.8:1 so small-caps
          labels remain legible in light mode. Contrast is measured, not assumed.
        </p>
      </Specimen>

      <Specimen label="03. Grid">
        <div className="grid grid-cols-12 gap-4 md:gap-6 lg:gap-8">
          {Array.from({ length: 12 }).map((_, index) => (
            <div
              key={index}
              className="flex h-24 items-end justify-center border border-line bg-raised pb-2 text-[0.7rem] text-faint"
            >
              {index + 1}
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-[5fr_7fr]">
          <p className="text-copy-sm text-muted">
            12 columns, 1440px maximum, gutters 24 / 48 / 80. Editorial compositions use a 5/7
            split rather than centring everything.
          </p>
          <p className="text-copy-sm text-faint">
            Section rhythm is fluid: <span className="text-foreground">clamp(96px, 12vh, 180px)</span>.
            Use the grid button in the corner to check any composition.
          </p>
        </div>
      </Specimen>

      <Specimen label="04. Actions">
        <div className="flex flex-col gap-10">
          <div className="flex flex-wrap items-center gap-4">
            <Button>Solid · primary</Button>
            <Button variant="outline">Outline · secondary</Button>
            <Button variant="text" withArrow>
              Text link
            </Button>
            <Button disabled>Disabled</Button>
          </div>
          <Divider label="Sizes" />
          <div className="flex flex-wrap items-center gap-4">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </div>
          <Divider label="Service CTAs — email and WhatsApp, pre-written" />
          <div className="grid gap-8 lg:grid-cols-3">
            <div>
              <p className="mb-4 text-label uppercase tracking-[0.18em] text-faint">Design & build</p>
              <CTAPair service="design" />
            </div>
            <div>
              <p className="mb-4 text-label uppercase tracking-[0.18em] text-faint">Maintenance</p>
              <CTAPair service="maintenance" />
            </div>
            <div>
              <p className="mb-4 text-label uppercase tracking-[0.18em] text-faint">Security</p>
              <CTAPair service="security" />
            </div>
          </div>
        </div>
      </Specimen>

      <Specimen label="05. Editorial blocks">
        <div className="flex flex-col gap-16">
          <SectionHeading
            label="Services"
            title="Three disciplines. One accountable professional."
            standfirst="Most studios hand you to a project manager after launch. The relationship continues here, because a website is infrastructure, not a delivery."
          />

          <div id="components" className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.index} delay={index * 0.08}>
                <ServiceCard {...service} />
              </Reveal>
            ))}
          </div>

          <div>
            <SectionHeading label="Principles" title="Beyond the website. Beyond the code." />
            <div className="mt-10">
              {principles.map((principle) => (
                <PrincipleRow key={principle.number} number={principle.number} title={principle.title}>
                  {principle.body}
                </PrincipleRow>
              ))}
            </div>
          </div>

          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <Eyebrow withRule>Working approach</Eyebrow>
              <p className="mt-6 font-display text-h3 text-foreground">
                Six stages, each with a deliverable you can hold me to.
              </p>
              <p className="mt-6 max-w-prose text-copy text-muted">
                Scope is agreed in writing before work begins. Anything outside that scope is a
                conversation, not a surprise invoice.
              </p>
            </div>
            <StepList steps={steps} />
          </div>
        </div>
      </Specimen>

      <Specimen label="06. Media & testimony">
        <div className="grid gap-12 lg:grid-cols-2">
          <ImageFrame
            src="/images/avatar.jpg"
            alt="Portrait of Abumilo"
            aspect="4/5"
            caption="Portrait placeholder — replace with studio photography"
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
          <div className="flex flex-col gap-10">
            <QuoteBlock
              quote="He rebuilt the site, then stayed. Two years later he still checks it before a board meeting."
              name="Illustrative quote"
              role="Not published — example of the component only"
              consent
            />
            <p className="text-copy-sm text-faint">
              <span className="text-accent">Consent is enforced in code.</span> A testimonial
              without written consent renders nothing — not a placeholder, not a greyed-out card.
              The section stays hidden until real quotes exist.
            </p>
          </div>
        </div>
      </Specimen>

      <Specimen label="07. Enquiry">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading
              label="Private enquiry"
              title="Start with a conversation."
              standfirst="Six fields, no account, no sales sequence. If it is not a fit, I will tell you plainly and point you somewhere better."
            />
            <p className="mt-8 text-copy-sm text-faint">
              Budget bands shown are placeholders until pricing is approved. Server-side
              validation, rate limiting and delivery arrive in Stage 5.
            </p>
          </div>
          <EnquiryForm />
        </div>
      </Specimen>

      <section className="section border-t border-line">
        <div className="container-editorial flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>Stage 2 gate</Eyebrow>
            <p className="mt-4 max-w-prose text-copy text-muted">
              Approve the tokens, type and components and Stage 3 begins: the home page,
              assembled from these pieces. Nothing is pushed to production until you approve
              the finished page.
            </p>
          </div>
          <Button href="/" variant="outline" withArrow>
            Back to the live site
          </Button>
        </div>
      </section>

      <GridOverlay />
    </main>
  );
}
