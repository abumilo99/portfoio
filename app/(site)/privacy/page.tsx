import type { Metadata } from "next";
import Link from "next/link";
import { LegalBody, type LegalSection } from "@/components/sections/legal-body";
import { PageHero } from "@/components/sections/page-hero";
import { contact, mailtoUrl } from "@/lib/content/contact";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How Abumilo handles information submitted through this website: what is collected, why, who processes it and how to exercise your rights.",
  alternates: { canonical: "/privacy" },
};

const sections: readonly LegalSection[] = [
  {
    id: "who",
    title: "Who is responsible",
    paragraphs: [
      "This website is operated under the trading name Abumilo by Abubakar Taiye, based in Nigeria. References to “I”, “me” and “Abumilo” below mean that practice.",
      "The business registration details and registered address will be published here once confirmed. Until then, the contact address below is the correct route for any privacy question.",
    ],
  },
  {
    id: "what",
    title: "What is collected",
    paragraphs: [
      "Only what you choose to send. There is no account system, no advertising network and no behavioural tracking on this site.",
    ],
    bullets: [
      "Enquiry form: your name, email address, optional company, optional budget range and the message you write.",
      "Direct contact: the content of an email or WhatsApp message you send, including any attachments.",
      "Technical data: standard server logs held by the hosting provider (such as IP address and request time) for security and reliability.",
      "Local storage: your light or dark theme preference, stored in your browser. It is not sent to the server.",
    ],
  },
  {
    id: "why",
    title: "Why it is used",
    paragraphs: [
      "Information is used to reply to your enquiry, to decide whether there is a fit, and — if you engage me — to deliver and administer the work.",
      "It is not sold, rented or used to build a marketing profile about you. Enquiry details are not added to a mailing list without your explicit request.",
    ],
  },
  {
    id: "basis",
    title: "Lawful basis",
    paragraphs: [
      "Where you submit an enquiry, processing is based on your consent and on the steps needed to respond before entering a contract. Where you are an existing client, processing is necessary to perform that contract and to meet legal and accounting obligations.",
      "This notice is written with the Nigeria Data Protection Act 2023 in mind. If you are contacting from another jurisdiction, equivalent local rights may also apply.",
    ],
  },
  {
    id: "processors",
    title: "Who processes it",
    paragraphs: [
      "A small number of service providers process data on my behalf, under their own terms and safeguards:",
    ],
    bullets: [
      "Vercel — website hosting and delivery.",
      "Resend — transactional email delivery for enquiry notifications, once the form is connected.",
      "Email and messaging providers used to reply to you directly.",
    ],
  },
  {
    id: "retention",
    title: "How long it is kept",
    paragraphs: [
      "Enquiries that do not lead to an engagement are deleted within twelve months unless you ask me to keep them, or unless a legal obligation requires otherwise. Records relating to a completed engagement are kept for as long as required for tax, accounting and contractual purposes.",
      "Server logs held by the hosting provider are retained according to that provider's own policy.",
    ],
  },
  {
    id: "rights",
    title: "Your rights",
    paragraphs: ["Subject to applicable law, you can ask to:"],
    bullets: [
      "See the personal information held about you.",
      "Correct information that is inaccurate or incomplete.",
      "Have information erased where there is no continuing lawful reason to keep it.",
      "Restrict or object to certain processing.",
      "Receive information you provided in a portable format.",
      "Withdraw consent where processing is based on consent.",
    ],
  },
  {
    id: "security",
    title: "Security",
    paragraphs: [
      "The site is served over HTTPS, access to enquiry data is restricted, and the codebase is kept patched. No website or email system can be guaranteed completely secure, so please do not send sensitive documents through the enquiry form before we have agreed a secure route.",
    ],
  },
  {
    id: "children",
    title: "Children",
    paragraphs: [
      "This site is intended for businesses and adults. It is not directed at children, and enquiries from children are not knowingly accepted.",
    ],
  },
  {
    id: "changes",
    title: "Changes and contact",
    paragraphs: [
      "This notice may be updated when the services, providers or legal requirements change. The date below shows the current version.",
      "For any question or request about your information, write to the address below. You also have the right to complain to the Nigeria Data Protection Commission.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main id="main">
      <PageHero
        label="Privacy"
        title="What happens to the information you send."
        standfirst="A short, plain-language notice covering the enquiry form, direct contact and the small amount of data this site needs to work."
        meta={[
          { label: "Applies to", value: "abumilo.name.ng" },
          { label: "Updated", value: "18 November 2026" },
          { label: "Contact", value: contact.email },
        ]}
      />

      <LegalBody sections={sections} />

      <section className="border-t border-line">
        <div className="container-editorial py-12">
          <p className="max-w-prose text-copy-sm text-faint">
            Privacy questions:{" "}
            <a href={mailtoUrl("Privacy request")} className="link-quiet">
              {contact.email}
            </a>
            . See also the{" "}
            <Link href="/terms" className="link-quiet">
              terms of engagement
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
