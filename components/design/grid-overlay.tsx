"use client";

import { useState } from "react";

/**
 * Preview-only tool for judging the 12-column rhythm. Not part of the
 * production site; it lives under /design.
 */
export function GridOverlay() {
  const [visible, setVisible] = useState(false);

  return (
    <>
      {visible ? (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40"
        >
          <div className="container-editorial h-full">
            <div className="grid h-full grid-cols-12 gap-4 md:gap-6 lg:gap-8">
              {Array.from({ length: 12 }).map((_, index) => (
                <div
                  key={index}
                  className="h-full bg-[rgb(184_151_90_/_0.06)] ring-1 ring-inset ring-[rgb(184_151_90_/_0.2)]"
                />
              ))}
            </div>
          </div>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setVisible((value) => !value)}
        aria-pressed={visible}
        className="fixed bottom-6 left-6 z-50 hidden border border-line-strong bg-surface px-4 py-3 text-label uppercase tracking-[0.16em] text-muted transition-colors duration-300 hover:border-accent hover:text-accent md:inline-block"
      >
        {visible ? "Hide grid" : "Show grid"}
      </button>
    </>
  );
}
