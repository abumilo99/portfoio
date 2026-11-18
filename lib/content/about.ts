import type { Step } from "./home";

export const aboutFacts = [
  { label: "Practice", value: "Design, build, maintenance, security review" },
  { label: "Based", value: "Nigeria" },
  { label: "Working", value: "Internationally, remote" },
  { label: "Engagements", value: "Fixed scope or monthly retainer" },
] as const;

export const accountability = [
  {
    title: "One person, start to finish",
    body: "The person who scopes the work is the person who designs it, builds it and answers the phone afterwards. Nothing is handed to an account manager.",
  },
  {
    title: "Security considered early",
    body: "Form handling, headers and dependencies are decisions made during the build, not problems discovered after launch.",
  },
  {
    title: "Documentation, not dependency",
    body: "You leave with access, ownership and a written record of how the site works. Maintenance is available because it is useful, not because the site is held hostage.",
  },
] as const;

export const notThis = [
  "Not an agency: there is no team behind the curtain, and no work is subcontracted without your knowledge.",
  "Not a logo or brand identity studio. Visual identity is a separate discipline and is treated as one.",
  "No invented certifications, awards, years of experience or client logos.",
  "No promise that any website can be made completely secure. The promise is an honest process.",
] as const;

export const approachNotes = [
  {
    title: "The proposal",
    body: "A written scope that states the deliverables, the timeline, the price, the assumptions and — just as importantly — what is excluded. Work starts only once you have agreed it.",
  },
  {
    title: "Communication",
    body: "Plain language, written down. You should be able to explain to a colleague what is being built, why it costs what it costs, and when it will be ready.",
  },
  {
    title: "Confidentiality",
    body: "Client information is handled with care and never shared or resold. NDAs are available where the work requires them.",
  },
  {
    title: "After launch",
    body: "Handover includes documentation and access. Where a care plan is agreed, maintenance continues on a defined monthly scope rather than an open-ended arrangement.",
  },
] as const;

/** Six stages from the home page, with a line on what each one produces. */
export const approachDeliverables: readonly (Step & { output: string })[] = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Understand the person, the business and the objective before a single pixel is drawn.",
    output: "A written summary of the objective and constraints",
  },
  {
    number: "02",
    title: "Assessment",
    description:
      "Identify requirements, constraints, existing weaknesses and the opportunities worth pursuing.",
    output: "Findings and a recommended direction",
  },
  {
    number: "03",
    title: "Proposal",
    description:
      "A written scope: deliverables, timeline, price, and what is explicitly out of scope.",
    output: "A document you can hold me to",
  },
  {
    number: "04",
    title: "Execution",
    description:
      "Design, development, testing and implementation — with progress you can see, not just promises.",
    output: "Reviewable stages, not one reveal",
  },
  {
    number: "05",
    title: "Delivery",
    description:
      "Launch, handover and documentation. You own the result, including the ability to maintain it.",
    output: "Access, documentation and a live site",
  },
  {
    number: "06",
    title: "Continued care",
    description:
      "Maintenance, monitoring and security review where agreed, because a website is infrastructure.",
    output: "A defined monthly scope, reported on",
  },
] as const;
