"use client";

import { createElement, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type MaskTag = "div" | "h1" | "h2" | "h3" | "h4" | "p" | "span" | "blockquote";

/**
 * Heading reveal: type rises from behind its own baseline when it enters
 * the viewport. The outer clip keeps layout height stable so nothing jumps.
 */
export function MaskReveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: MaskTag;
}) {
  const ref = useRef<HTMLDivElement>(null);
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

  return (
    <div ref={ref} className="mask-clip" data-shown={shown ? "true" : "false"}>
      {createElement(
        as,
        {
          className: cn("mask-inner", className),
          style: delay ? { transitionDelay: `${delay}s` } : undefined,
        },
        children,
      )}
    </div>
  );
}
