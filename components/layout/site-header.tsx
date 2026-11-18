"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./theme-toggle";

const NAV = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#approach", label: "Approach" },
  { href: "#contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500",
        scrolled || open ? "border-line bg-surface" : "border-transparent",
      )}
    >
      <div className="container-editorial flex h-[4.5rem] items-center justify-between gap-6">
        <a
          href="#home"
          className="font-display text-[1.3rem] tracking-[0.22em] text-foreground"
          onClick={() => setOpen(false)}
        >
          ABUMILO
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-label uppercase tracking-[0.18em] text-muted transition-colors duration-500 hover:text-accent"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle className="hidden sm:inline-flex" />
          <Button href="#contact" size="sm" className="hidden md:inline-flex">
            Start a conversation
          </Button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative flex h-10 w-10 flex-col items-center justify-center gap-[6px] border border-line text-foreground transition-colors duration-300 hover:border-accent lg:hidden"
          >
            <span
              aria-hidden="true"
              className={cn(
                "h-px w-4 bg-current transition-transform duration-300",
                open && "translate-y-[3.5px] rotate-45",
              )}
            />
            <span
              aria-hidden="true"
              className={cn(
                "h-px w-4 bg-current transition-transform duration-300",
                open && "-translate-y-[3.5px] -rotate-45",
              )}
            />
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[4.5rem] z-40 overflow-y-auto bg-surface lg:hidden"
        >
          <div className="container-editorial flex min-h-full flex-col justify-between gap-12 py-10">
            <nav aria-label="Mobile">
              <ul className="flex flex-col">
                {NAV.map((item, index) => (
                  <li key={item.href} className="border-b border-line">
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between gap-4 py-4 font-display text-[2.1rem] leading-none text-foreground transition-colors duration-300 hover:text-accent"
                    >
                      {item.label}
                      <span className="text-label uppercase tracking-[0.18em] text-faint">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex flex-col gap-6">
              <Button href="#contact" onClick={() => setOpen(false)} size="md">
                Start a conversation
              </Button>
              <div className="flex items-center justify-between border-t border-line pt-5">
                <span className="text-label uppercase tracking-[0.18em] text-faint">
                  Nigeria · International
                </span>
                <ThemeToggle />
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
