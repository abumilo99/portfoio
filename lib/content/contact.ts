/**
 * Single source of truth for contact details and pre-filled enquiry copy.
 * Stage 5 will read these from env vars / Sanity site settings; the
 * fallbacks keep the site functional before the CMS is connected.
 */

export const contact = {
  name: "Abumilo",
  fullName: "Abubakar Taiye",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "taiyeabubakar11@gmail.com",
  /** international format, digits only */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "2348134639968",
  location: "Nigeria",
  availability: "Available for international projects",
} as const;

export type ServiceKey = "design" | "maintenance" | "security";

export const enquiries: Record<
  ServiceKey,
  { whatsapp: string; emailSubject: string; emailBody: string; cta: string }
> = {
  design: {
    cta: "Commission Your Website",
    whatsapp:
      "Hello Abumilo, I'm interested in commissioning a bespoke website. I'd like to discuss my requirements and explore how we can work together.",
    emailSubject: "Bespoke website enquiry",
    emailBody:
      "Hello Abumilo,\n\nI'm interested in commissioning a bespoke website. Here is a little about the project:\n\n\n\nRegards,",
  },
  maintenance: {
    cta: "Discuss Website Management",
    whatsapp:
      "Hello Abumilo, I'm interested in professional website maintenance and management. I'd like to discuss my website and the support options available.",
    emailSubject: "Website maintenance enquiry",
    emailBody:
      "Hello Abumilo,\n\nI'm interested in professional website maintenance and management. My website is:\n\n\n\nRegards,",
  },
  security: {
    cta: "Request a Security Consultation",
    whatsapp:
      "Hello Abumilo, I'm interested in an authorized website security assessment. I'd like to discuss the scope and requirements.",
    emailSubject: "Website security assessment enquiry",
    emailBody:
      "Hello Abumilo,\n\nI'm interested in an authorized website security assessment. The site in scope is:\n\n\n\nRegards,",
  },
};

export function whatsappUrl(text: string) {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function mailtoUrl(subject: string, body?: string) {
  const params = new URLSearchParams({ subject });
  if (body) params.set("body", body);
  return `mailto:${contact.email}?${params.toString().replace(/\+/g, "%20")}`;
}

/** General enquiry — used where no single service is being sold. */
export const generalEnquiry = {
  whatsapp:
    "Hello Abumilo, I'd like to discuss a project. I'm looking for a considered digital presence and would appreciate your thoughts on how we might work together.",
  emailSubject: "Private enquiry — abumilo.name.ng",
  emailBody:
    "Hello Abumilo,\n\nI'd like to discuss a project.\n\nA little about it:\n\n\n\nRegards,",
} as const;
