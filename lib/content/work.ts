export type Work = {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  image: string;
  href: string | null;
  note?: string;
  priority?: boolean;
  summary: string;
  context: string;
  scope: readonly string[];
};

/**
 * Only real engagements are listed. Every statement here is either visible on
 * the live site or supplied by the client. Outcomes, metrics and stack are
 * intentionally absent until the facts are confirmed — see STAGE-1-PLAN §10.
 */
export const work: readonly Work[] = [
  {
    slug: "adesola",
    title: "Adesola Urgent Medical Care & Dental Specialist Clinic",
    shortTitle: "Adesola Clinic",
    category: "Healthcare",
    image: "/work/adesola.jpg",
    href: "https://adesola-dental-medical.vercel.app/",
    priority: true,
    summary:
      "A dental and urgent medical clinic's site, built around treatment information, patient trust signals and a direct route to booking.",
    context:
      "Adesola Urgent Medical Care & Dental Specialist Clinic provides dental treatments and urgent medical care. The site has to answer a nervous patient's questions before they call: what is treated, who is treating them, when the clinic is open, and how to book.",
    scope: [
      "Bespoke visual design",
      "Responsive front-end build",
      "Service and treatment pages",
      "Patient reviews and clinic gallery",
      "FAQ and contact routes",
      "Appointment call to action",
    ],
  },
  {
    slug: "people-trust",
    title: "People Trust Charity Donations",
    shortTitle: "People Trust",
    category: "Non-profit",
    image: "/work/people-trust.jpg",
    href: "https://people-trust-charity-donations.vercel.app/",
    summary:
      "A charity donation platform presenting running campaigns, volunteer involvement and several payment routes in one place.",
    context:
      "People Trust Charity Donations raises funds for people in need. The site's job is to make the cause legible quickly, show where money is going, and make giving or volunteering feel straightforward.",
    scope: [
      "Bespoke visual design",
      "Responsive front-end build",
      "Campaign and cause presentation",
      "Donation form interface",
      "Volunteer and contact routes",
      "Blog structure",
    ],
  },
  {
    slug: "olokun",
    title: "Olokun Psychiatric Centre",
    shortTitle: "Olokun Psychiatric Centre",
    category: "Healthcare",
    image: "/work/olokun.jpg",
    href: null,
    note: "Site no longer online",
    summary:
      "A psychiatric and mental-health centre's website. The domain no longer resolves, so the work is shown from an archived capture.",
    context:
      "Olokun Psychiatric Centre provides mental-health care. The site was built to present its services and give prospective patients and families a calm, credible first point of contact.",
    scope: [
      "Bespoke visual design",
      "Responsive front-end build",
      "Service presentation",
      "Contact information",
    ],
  },
] as const;

export function getWork(slug: string) {
  return work.find((project) => project.slug === slug);
}

export const workNote =
  "Scope reflects what is publicly visible. Detailed project outcomes are shared on request.";
