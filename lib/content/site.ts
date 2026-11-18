export const site = {
  name: "Abumilo",
  url: "https://www.abumilo.name.ng",
  positioning:
    "Private digital experiences for people and businesses that value excellence, reliability and security.",
} as const;

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/approach", label: "Approach" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const serviceLinks = [
  { href: "/services/design", label: "Design & build" },
  { href: "/services/maintenance", label: "Maintenance & management" },
  { href: "/services/security", label: "Security review" },
] as const;

/**
 * Availability is deliberately absent until there is a real capacity
 * commitment to make. Do not add "accepting X projects" copy on a guess.
 */
