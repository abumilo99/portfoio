import { ChatWidget } from "@/components/chat/chat-widget";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { SmoothScroll } from "@/components/layout/smooth-scroll";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[100] focus:bg-accent focus:px-4 focus:py-3 focus:text-label focus:uppercase focus:tracking-[0.18em] focus:text-[color:var(--accent-contrast)]"
      >
        Skip to content
      </a>
      <SmoothScroll />
      <ScrollProgress />
      <SiteHeader />
      {children}
      <SiteFooter />
      <ChatWidget />
    </>
  );
}
