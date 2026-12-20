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
      "AI assistant chat: the messages you send, the page you started from, timestamps and any contact details you choose to type. A transcript is kept so Abumilo can read the conversation, follow up when needed and give the assistant a short memory during the chat.",
      "Direct contact: the content of an email or WhatsApp message you send, including any attachments.",
      "Technical data: standard server logs held by the hosting provider (such as IP address and request time) for security and reliability. Chat requests also use a shortened, hashed form of your IP address for rate limiting.",
      "Local storage: your light or dark theme preference, stored in your browser. It is not sent to the server.",
    ],
  },
  {
    id: "chat",
    title: "AI assistant",
    paragraphs: [
      "The chat window on this site is an automated assistant, not Abumilo. It answers from the site's published content and project records, and tells you when it is handing the conversation to Abumilo. Replies can be wrong or incomplete, so check anything important before relying on it.",
      "To write replies, the messages in your chat are sent to Google's Gemini API. On the free tier used by this site, Google states that content may be used to improve its products. When the assistant cannot help, or you ask for a person, it points you to WhatsApp or email.",
      "Please do not type passwords, card or bank details, identity documents, medical information or anything else sensitive into the chat. Share only what you would put in an ordinary enquiry email.",
    ],
  },
  {
    id: "why",
    title: "Why it is used",
    paragraphs: [
      "Information is used to reply to your enquiry, to decide whether there is a fit, and — if you engage me — to deliver and administer the work. Chat messages are used to answer your question, to alert Abumilo when you ask for a person or share contact details, and to keep a short record of what the assistant told you.",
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
      "Google (Gemini API) — generates the AI assistant's replies. On the free tier, Google may use content to improve its products.",
      "Upstash — stores chat transcripts so they can be read in the admin area and deleted when no longer needed. Data is held outside Nigeria.",
      "Resend — transactional email delivery for enquiry notifications and chat alerts, once configured.",
      "Email and messaging providers used to reply to you directly.",
    ],
  },
  {
    id: "retention",
    title: "How long it is kept",
    paragraphs: [
      "Chat transcripts are deleted after 30 days unless a conversation is needed to respond to an enquiry or a legal obligation requires it to be kept longer. You can ask for a transcript to be deleted sooner.",
      "Enquiries that do not lead to an engagement are deleted within twelve months unless you ask me to keep them, or unless a legal obligation requires otherwise. Records relating to a completed engagement are kept for as long as required for tax, accounting and contractual purposes.",
      "Server logs held by the hosting provider are retained according to that provider's own policy. Free-tier AI, storage and email providers may keep their own logs under their terms.",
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
      "The site is served over HTTPS, access to enquiry data and chat transcripts is restricted to the password-protected admin, and the codebase is kept patched. Chat messages are processed by Google's Gemini API and stored with Upstash, so the same caution applies to them as to email. No website or email system can be guaranteed completely secure, and the AI assistant is automated and can be wrong. Please do not send sensitive documents or passwords through the enquiry form or chat before we have agreed a secure route.",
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
        standfirst="A short, plain-language notice covering the enquiry form, the AI assistant, direct contact and the small amount of data this site needs to work."
        meta={[
          { label: "Applies to", value: "abumilo.name.ng" },
          { label: "Updated", value: "20 December 2026" },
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
