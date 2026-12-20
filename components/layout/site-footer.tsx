import Link from "next/link";
import { contact, generalEnquiry, mailtoUrl, whatsappUrl } from "@/lib/content/contact";
import { nav, serviceLinks, site } from "@/lib/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="container-editorial grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link
            href="/"
            aria-label="Abumilo home"
            className="inline-block font-display text-[1.3rem] tracking-[0.22em] text-foreground"
          >
            ABUMILO
          </Link>
          <p className="mt-5 max-w-xs text-copy-sm text-muted">{site.positioning}</p>
          <p className="mt-5 text-label uppercase tracking-[0.18em] text-faint">
            Web developer · {contact.location} · International
          </p>
        </div>

        <nav aria-label="Services">
          <h2 className="text-label uppercase tracking-[0.18em] text-faint">Services</h2>
          <ul className="mt-5 space-y-3">
            {serviceLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-copy-sm text-muted transition-colors duration-300 hover:text-accent"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Site">
          <h2 className="text-label uppercase tracking-[0.18em] text-faint">Navigate</h2>
          <ul className="mt-5 space-y-3">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-copy-sm text-muted transition-colors duration-300 hover:text-accent"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-label uppercase tracking-[0.18em] text-faint">Contact</h2>
          <ul className="mt-5 space-y-3">
            <li>
              <a
                href={mailtoUrl(generalEnquiry.emailSubject, generalEnquiry.emailBody)}
                className="text-copy-sm text-muted transition-colors duration-300 hover:text-accent"
              >
                {contact.email}
              </a>
            </li>
            <li>
              <a
                href={whatsappUrl(generalEnquiry.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-copy-sm text-muted transition-colors duration-300 hover:text-accent"
              >
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-editorial flex flex-col gap-3 py-6 text-[0.75rem] text-faint md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Abumilo. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy" className="transition-colors duration-300 hover:text-accent">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors duration-300 hover:text-accent">
              Terms
            </Link>
            <Link
              href="/design"
              className="transition-colors duration-300 hover:text-accent"
            >
              Design system
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
