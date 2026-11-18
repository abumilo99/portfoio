import type { Metadata } from "next";
import Link from "next/link";
import { LegalBody, type LegalSection } from "@/components/sections/legal-body";
import { PageHero } from "@/components/sections/page-hero";
import { contact, mailtoUrl } from "@/lib/content/contact";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "The terms that apply to design, build, maintenance and security review engagements with Abumilo, alongside the written proposal for each project.",
  alternates: { canonical: "/terms" },
};

const sections: readonly LegalSection[] = [
  {
    id: "scope",
    title: "These terms",
    paragraphs: [
      "These terms apply to work carried out under the trading name Abumilo by Abubakar Taiye. They sit alongside the written proposal for each engagement. Where the proposal and these terms differ, the proposal takes precedence for that engagement.",
      "No work begins, and no payment is due, until a proposal has been agreed in writing.",
    ],
  },
  {
    id: "proposal",
    title: "Proposal and scope",
    paragraphs: [
      "Each proposal states the deliverables, timeline, price, assumptions and exclusions. Anything not listed is outside the scope, even if it seems obvious.",
      "Changes to an agreed scope are handled as written change requests and quoted before work on them starts. The original timeline may move where a change affects it.",
    ],
  },
  {
    id: "payment",
    title: "Payment",
    paragraphs: [
      "Fees, currency, schedule and any deposit are stated in the proposal. Invoices are payable by the date shown on them.",
      "Where an invoice remains unpaid, work and delivery may be paused. Ownership of deliverables transfers only once the agreed fees have been paid in full.",
    ],
  },
  {
    id: "client",
    title: "Your responsibilities",
    paragraphs: [
      "A project depends on timely decisions and accurate material. You agree to:",
    ],
    bullets: [
      "Provide content, access, approvals and feedback within the times agreed.",
      "Ensure you have the right to use any text, images, logos or data you supply.",
      "Nominate one person who can approve work on your behalf.",
      "Keep credentials you are given secure, and tell me promptly if they may have been exposed.",
    ],
  },
  {
    id: "security",
    title: "Security work",
    paragraphs: [
      "Security review and testing are carried out only with written authorisation from the system owner, and only within the agreed scope, window and rules of engagement.",
      "No website can be guaranteed completely secure. The deliverable is a documented assessment and prioritised guidance, not a certification that a system is safe.",
    ],
  },
  {
    id: "ip",
    title: "Intellectual property",
    paragraphs: [
      "On full payment, you own the final deliverables created specifically for you. Third-party components, fonts, libraries and platforms remain subject to their own licences.",
      "The underlying methods, tooling and general know-how used to produce the work remain mine. Unless you ask otherwise in writing, the engagement is not used as a public case study without permission.",
    ],
  },
  {
    id: "third-party",
    title: "Third-party services",
    paragraphs: [
      "Hosting, email delivery, domain registration and similar services are provided by third parties under their own terms. I will recommend and configure them carefully, but I cannot guarantee their availability, pricing or policies.",
    ],
  },
  {
    id: "liability",
    title: "Liability",
    paragraphs: [
      "Work is carried out with reasonable skill and care. To the extent permitted by law, liability arising from an engagement is limited to the fees paid for that engagement, and excludes indirect or consequential loss, including lost profit or lost business.",
      "Nothing in these terms excludes liability that cannot lawfully be excluded.",
    ],
  },
  {
    id: "termination",
    title: "Pausing and ending the work",
    paragraphs: [
      "Either side may end an engagement in writing. Where work ends early, you pay for the work completed and any committed third-party costs, and you receive the deliverables produced to that point once those amounts are settled.",
    ],
  },
  {
    id: "law",
    title: "Governing law",
    paragraphs: [
      "These terms are governed by the laws of the Federal Republic of Nigeria. The courts of Nigeria have jurisdiction over any dispute, unless another arrangement is agreed in writing.",
      "The business registration details and registered address will be added here once confirmed.",
    ],
  },
];

export default function TermsPage() {
  return (
    <main id="main">
      <PageHero
        label="Terms"
        title="Clear terms, before the work."
        standfirst="The standard terms that sit alongside a written proposal. Short enough to read, specific enough to rely on."
        meta={[
          { label: "Applies to", value: "All engagements" },
          { label: "Updated", value: "18 November 2026" },
          { label: "Contact", value: contact.email },
        ]}
      />

      <LegalBody sections={sections} />

      <section className="border-t border-line">
        <div className="container-editorial py-12">
          <p className="max-w-prose text-copy-sm text-faint">
            Questions about these terms:{" "}
            <a href={mailtoUrl("Question about terms")} className="link-quiet">
              {contact.email}
            </a>
            . See also the{" "}
            <Link href="/privacy" className="link-quiet">
              privacy notice
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
