import type { ServiceKey } from "./contact";

export type Service = {
  index: string;
  key: ServiceKey;
  title: string;
  headline: string;
  copy: string;
  deliverables: readonly string[];
  href: string;
  cta: string;
};

export const services: readonly Service[] = [
  {
    index: "I",
    key: "design",
    title: "Design & Build",
    headline: "Your digital presence is part of your reputation.",
    copy:
      "A bespoke website, designed around your brand and engineered for the way your clients actually decide. No templates, no borrowed layouts, no stock personality.",
    deliverables: ["Bespoke design", "Front-end development", "Performance & basic SEO"],
    href: "#contact",
    cta: "Commission a website",
  },
  {
    index: "II",
    key: "maintenance",
    title: "Maintain",
    headline: "Launching a website is not the finish line.",
    copy:
      "Routine care: content updates, dependency upgrades, broken-link checks, verified backups and a report written in language you can act on.",
    deliverables: ["Monthly care plan", "Content & updates", "Monitoring & reports"],
    href: "#contact",
    cta: "Discuss a care plan",
  },
  {
    index: "III",
    key: "security",
    title: "Secure",
    headline: "A beautiful website is not necessarily a secure website.",
    copy:
      "Authorised reviews of your site within an agreed scope, with findings written for decision-makers rather than other engineers.",
    deliverables: ["Security review", "Vulnerability assessment", "Remediation guidance"],
    href: "#contact",
    cta: "Request a security review",
  },
] as const;

export type Principle = { number: string; title: string; body: string };

export const principles: readonly Principle[] = [
  {
    number: "01",
    title: "Design With Purpose",
    body:
      "Every visual decision should serve the brand, communicate value and improve the visitor's experience — not decorate it.",
  },
  {
    number: "02",
    title: "Security From the Start",
    body:
      "Security is not an afterthought. It influences how a digital experience is designed, developed and maintained from the first commit.",
  },
  {
    number: "03",
    title: "Performance Matters",
    body:
      "A website should feel responsive, efficient and accessible, not unnecessarily complicated. Weight is a design decision.",
  },
  {
    number: "04",
    title: "Direct Technical Communication",
    body:
      "You should understand what is being done, why it matters and what you are paying for — in plain language, before the invoice.",
  },
  {
    number: "05",
    title: "Long-Term Technical Care",
    body:
      "The relationship does not automatically end at launch. Ongoing maintenance and support are available because software does not stay still.",
  },
  {
    number: "06",
    title: "Discretion and Professionalism",
    body:
      "Client information is handled with care, confidentiality is respected, and NDAs are available where the work requires them.",
  },
] as const;

export type ClientCategory = { title: string; description: string };

export const clientCategories: readonly ClientCategory[] = [
  {
    title: "Founders & executives",
    description: "Your reputation arrives before you do. It should arrive well presented.",
  },
  {
    title: "Investors & investment firms",
    description: "Clarity and discretion in equal measure, with nothing left to chance.",
  },
  {
    title: "Family offices",
    description: "Privacy by default, not as a setting someone remembers to switch on.",
  },
  {
    title: "Luxury & lifestyle brands",
    description: "Restraint that reads as confidence rather than decoration.",
  },
  {
    title: "Real estate",
    description: "Property presented with the patience and detail it deserves.",
  },
  {
    title: "Artists & public figures",
    description: "A considered home for the work, not a template with your name in it.",
  },
  {
    title: "Established businesses",
    description: "Digital infrastructure that keeps working after the launch announcement.",
  },
  {
    title: "Professional service providers",
    description: "Credentials made legible to the people deciding whether to trust you.",
  },
] as const;

export type Step = {
  number: string;
  title: string;
  description: string;
};

export const approach: readonly Step[] = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Understand the person, the business and the objective before a single pixel is drawn.",
  },
  {
    number: "02",
    title: "Assessment",
    description:
      "Identify requirements, constraints, existing weaknesses and the opportunities worth pursuing.",
  },
  {
    number: "03",
    title: "Proposal",
    description:
      "A written scope: deliverables, timeline, price, and what is explicitly out of scope.",
  },
  {
    number: "04",
    title: "Execution",
    description:
      "Design, development, testing and implementation — with progress you can see, not just promises.",
  },
  {
    number: "05",
    title: "Delivery",
    description:
      "Launch, handover and documentation. You own the result, including the ability to maintain it.",
  },
  {
    number: "06",
    title: "Continued care",
    description:
      "Maintenance, monitoring and security review where agreed, because a website is infrastructure.",
  },
] as const;

export type Work = {
  slug: string;
  title: string;
  category: string;
  image: string;
  href: string | null;
  note?: string;
  priority?: boolean;
};

/**
 * Only real engagements are listed here. Contribution and outcomes are
 * intentionally omitted until the facts are supplied — see STAGE-1-PLAN §10 Q6.
 */
export const work: readonly Work[] = [
  {
    slug: "adesola",
    title: "Adesola Urgent Medical Care & Dental Specialist Clinic",
    category: "Healthcare",
    image: "/work/adesola.jpg",
    href: "https://adesola-dental-medical.vercel.app/",
    priority: true,
  },
  {
    slug: "people-trust",
    title: "People Trust Charity Donations",
    category: "Non-profit",
    image: "/work/people-trust.jpg",
    href: "https://people-trust-charity-donations.vercel.app/",
  },
  {
    slug: "olokun",
    title: "Olokun Psychiatric Centre",
    category: "Healthcare",
    image: "/work/olokun.jpg",
    href: null,
    note: "Site no longer online",
  },
] as const;

export const introFacts = [
  { label: "Practice", value: "Design, build, maintenance, security review" },
  { label: "Based", value: "Nigeria" },
  { label: "Working", value: "Internationally, remote" },
  { label: "Engagements", value: "Project or ongoing retainer" },
] as const;
