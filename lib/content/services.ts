import type { ServiceKey } from "./contact";

export type ServiceDetail = {
  slug: string;
  key: ServiceKey;
  index: string;
  title: string;
  navLabel: string;
  headline: string;
  standfirst: string;
  problems: readonly string[];
  includes: readonly { title: string; body: string }[];
  steps: readonly { number: string; title: string; description: string }[];
  boundaries: readonly string[];
  cta: string;
};

/**
 * Service detail copy. No prices and no durations are stated here: both are
 * quoted per scope, and inventing either would be dishonest. See
 * docs/STAGE-1-PLAN.md §10 for the open pricing decision.
 */
export const serviceDetails: readonly ServiceDetail[] = [
  {
    slug: "design",
    key: "design",
    index: "I",
    title: "Design & Build",
    navLabel: "Design & build",
    headline: "A website that looks like you, and works like it should.",
    standfirst:
      "Bespoke design and front-end development for people whose reputation is part of the product. No template, no borrowed layout, no stock personality.",
    problems: [
      "Your site looks like the template it came from, and so does the competition's.",
      "It is slow on a phone, where most of your enquiries actually begin.",
      "Visitors arrive, look, and leave without a reason to make contact.",
      "A previous redesign added pages but never decided what the site is for.",
    ],
    includes: [
      {
        title: "Discovery & positioning",
        body: "A short, structured conversation about the business, the audience and the one action the site needs to produce. Written up before design begins.",
      },
      {
        title: "Information architecture",
        body: "The pages, their order and their job. Decided on purpose, so nothing exists because a competitor has one.",
      },
      {
        title: "Bespoke visual design",
        body: "Typography, grid, colour and imagery built around your brand — reviewed at desktop and phone widths, not just dropped in from a mockup.",
      },
      {
        title: "Front-end build",
        body: "Semantic, accessible markup with modern tooling. Responsive by default, tested on real viewport sizes rather than assumed.",
      },
      {
        title: "Performance discipline",
        body: "A weight budget agreed early, fonts and images treated as decisions, and the finished page measured rather than excused.",
      },
      {
        title: "Launch handover",
        body: "Deployment, metadata, redirects where needed, and a short written guide to what you own and how to change it.",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Discovery",
        description: "The business, the audience, the objective, the constraints.",
      },
      {
        number: "02",
        title: "Scope",
        description: "A written proposal: deliverables, timeline, price and exclusions.",
      },
      {
        number: "03",
        title: "Design & build",
        description: "Design and development in reviewable stages, not one reveal at the end.",
      },
      {
        number: "04",
        title: "Launch",
        description: "Testing, deployment and handover with documentation.",
      },
    ],
    boundaries: [
      "Brand identity, logo design and copywriting are separate engagements unless agreed in writing.",
      "Paid advertising and ongoing content production are not included.",
      "Anything outside the agreed scope is quoted before it is started, never invoiced as a surprise.",
    ],
    cta: "Commission a website",
  },
  {
    slug: "maintenance",
    key: "maintenance",
    index: "II",
    title: "Maintain",
    navLabel: "Maintenance & management",
    headline: "Launching a website is not the finish line.",
    standfirst:
      "Routine technical care for a site that is already live. The work that keeps it from quietly becoming a liability.",
    problems: [
      "Nobody has updated the dependencies since launch.",
      "A contact form stopped delivering weeks ago and no one noticed.",
      "The site is on a host nobody can explain, with backups nobody has tested.",
      "Every small content change becomes a favour or a new invoice.",
    ],
    includes: [
      {
        title: "Content & updates",
        body: "An agreed monthly allowance for changes to copy, images, hours or services — requested by email, not through a ticket system you have to learn.",
      },
      {
        title: "Dependency & security patches",
        body: "Framework and library updates applied on a schedule, with a rollback path if something breaks.",
      },
      {
        title: "Uptime & form monitoring",
        body: "Checks that the site is reachable and that enquiries are actually arriving, so silence is not mistaken for calm.",
      },
      {
        title: "Verified backups",
        body: "Backups taken on a schedule and tested by restoring, because an untested backup is a rumour.",
      },
      {
        title: "Broken links & basic SEO hygiene",
        body: "Periodic checks for dead links, missing metadata and pages that should not be indexed.",
      },
      {
        title: "A monthly report you can act on",
        body: "What changed, what was fixed, what needs a decision. Written in plain language, without padding.",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Review",
        description: "An honest look at the current site, host and form delivery before taking anything on.",
      },
      {
        number: "02",
        title: "Care plan",
        description: "A written monthly scope: what is covered, response expectations and what falls outside.",
      },
      {
        number: "03",
        title: "Ongoing care",
        description: "Scheduled maintenance, updates and monitoring, with a report each month.",
      },
      {
        number: "04",
        title: "Quarterly review",
        description: "A short conversation about what to improve next — or a recommendation to leave it alone.",
      },
    ],
    boundaries: [
      "A care plan is not unlimited development. Larger changes are scoped and quoted.",
      "Emergency incident response can be agreed, but is not implied by a routine plan.",
      "Sites built elsewhere are accepted only after a technical review, and only if they can be maintained safely.",
    ],
    cta: "Discuss a care plan",
  },
  {
    slug: "security",
    key: "security",
    index: "III",
    title: "Secure",
    navLabel: "Security review",
    headline: "A beautiful website is not necessarily a secure website.",
    standfirst:
      "Authorised, scoped reviews for site owners who want to know where they actually stand — and what to do about it first.",
    problems: [
      "You do not know what is exposed, and the person who built the site has moved on.",
      "A plugin or dependency has a known vulnerability nobody is tracking.",
      "You have been asked for a security questionnaire and cannot answer it confidently.",
      "A previous report was a scanner export with no priorities and no owner.",
    ],
    includes: [
      {
        title: "Written authorisation first",
        body: "Scope, targets, timing and limits agreed and signed before any testing begins. No exceptions.",
      },
      {
        title: "Review against recognised practice",
        body: "Checks informed by the OWASP Top 10 and common misconfiguration patterns, adapted to what your site actually runs.",
      },
      {
        title: "Findings ranked by consequence",
        body: "What is exposed, who could use it, and what it would cost you — not a severity score with no context.",
      },
      {
        title: "Remediation guidance",
        body: "Specific, prioritised fixes your developer can implement, with the reasoning included.",
      },
      {
        title: "Retest after remediation",
        body: "Confirmation that the agreed findings are closed, or an honest statement that they are not.",
      },
      {
        title: "A report for decision-makers",
        body: "A short summary that a founder or director can read without a technical translator.",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Scoping",
        description: "Agree the systems in scope, what is out of scope, and the rules of engagement.",
      },
      {
        number: "02",
        title: "Authorisation",
        description: "Written permission from the system owner before any assessment activity.",
      },
      {
        number: "03",
        title: "Assessment",
        description: "Review and testing within the agreed window and limits.",
      },
      {
        number: "04",
        title: "Reporting & retest",
        description: "Prioritised findings, remediation guidance, then confirmation of fixes.",
      },
    ],
    boundaries: [
      "No site can be guaranteed completely secure. The deliverable is a clear process and honest findings, not a certificate of safety.",
      "Testing is performed only with written authorisation from the system owner.",
      "Social engineering, physical testing and denial-of-service testing are separate scopes.",
    ],
    cta: "Request a security review",
  },
] as const;

export function getService(slug: string) {
  return serviceDetails.find((service) => service.slug === slug);
}
