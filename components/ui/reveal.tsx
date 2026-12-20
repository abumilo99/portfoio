"use client";

import { createElement, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type RevealVariant = "up" | "fade" | "left" | "right" | "scale";

type RevealTag = "div" | "li" | "article" | "section" | "figure" | "span";

/**
 * The single reveal animation used across the site.
 * One movement family, one easing curve. Nothing bounces.
 *
 * CSS drives the transition so that reduced-motion users (and anyone whose
 * JavaScript fails after paint) still see the content: the reduced-motion
 * media query forces the visible state without waiting for the observer.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  variant = "up",
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  variant?: RevealVariant;
  as?: RevealTag;
}) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return createElement(
    as,
    {
      ref,
      className: cn("reveal", className),
      "data-shown": shown ? "true" : "false",
      "data-variant": variant,
      style: delay ? { transitionDelay: `${delay}s` } : undefined,
    },
    children,
  );
}
