"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { nav } from "@/lib/content/site";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastScroll = useRef(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const previous = lastScroll.current;
      setScrolled(y > 24);

      if (!open) {
        if (y > 220 && y - previous > 4) setHidden(true);
        else if (y < 120 || previous - y > 4) setHidden(false);
      }

      lastScroll.current = y;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) setHidden(false);
  }, [open]);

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

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        onFocusCapture={() => setHidden(false)}
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[transform,background-color,border-color] duration-500 ease-editorial",
          hidden && !open ? "-translate-y-full" : "translate-y-0",
          open
            ? "border-line bg-surface"
            : scrolled
              ? "border-line bg-surface backdrop-blur-xl supports-[backdrop-filter]:bg-surface/80"
              : "border-transparent bg-transparent",
        )}
      >
        <div className="container-editorial flex h-[4.5rem] items-center justify-between gap-6">
          <Link
            href="/"
            aria-label="Abumilo home"
            className="font-display text-[1.3rem] tracking-[0.22em] text-foreground transition-colors duration-500 hover:text-accent"
            onClick={() => setOpen(false)}
          >
            ABUMILO
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {nav.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group relative inline-block py-1.5 text-label uppercase tracking-[0.18em] transition-colors duration-500 hover:text-accent",
                        active ? "text-accent" : "text-muted",
                      )}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-x-0 bottom-0 h-px origin-left bg-accent transition-transform duration-500 ease-editorial",
                          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle className="hidden sm:inline-flex" />
            <Button href="/contact" size="sm" className="hidden md:inline-flex">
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
      </header>
      {open ? (
        <div
          id="mobile-menu"
          className="menu-panel fixed inset-x-0 bottom-0 top-[4.5rem] z-50 overflow-y-auto bg-surface lg:hidden"
        >
          <div className="container-editorial flex min-h-full flex-col justify-between gap-12 py-10">
            <nav aria-label="Mobile">
              <ul className="flex flex-col">
                {nav.map((item, index) => (
                  <li
                    key={item.href}
                    className="menu-item border-b border-line"
                    style={{ animationDelay: `${60 + index * 45}ms` }}
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "group flex items-baseline justify-between gap-4 py-4 font-display text-[2.1rem] leading-none transition-colors duration-300 hover:text-accent",
                        isActive(item.href) ? "text-accent" : "text-foreground",
                      )}
                    >
                      {item.label}
                      <span className="text-label uppercase tracking-[0.18em] text-faint transition-colors duration-300 group-hover:text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div
              className="menu-item flex flex-col gap-6"
              style={{ animationDelay: `${120 + nav.length * 45}ms` }}
            >
              <Button href="/contact" onClick={() => setOpen(false)} size="md">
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
    </>
  );
}
