"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const HeroScene = dynamic(() => import("./hero-scene"), { ssr: false });

type NetworkInformation = {
  saveData?: boolean;
  effectiveType?: string;
};

/**
 * Hosts the 3D hero. The scene (and three.js) is only fetched after first
 * paint, on capable connections, so it never competes with the headline for
 * bandwidth. A CSS armillary stands in while loading, on Save-Data, or if
 * WebGL is unavailable — the hero is never empty.
 */
export function HeroVisual() {
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const connection = (
      navigator as Navigator & { connection?: NetworkInformation }
    ).connection;

    if (connection?.saveData) return;
    if (connection?.effectiveType && /(^|-)2g$/.test(connection.effectiveType)) return;

    let idleId: number | undefined;
    let timeoutId: number | undefined;

    const enable = () => setEnabled(true);

    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof idleWindow.requestIdleCallback === "function") {
      idleId = idleWindow.requestIdleCallback(enable, { timeout: 500 });
    } else {
      timeoutId = window.setTimeout(enable, 120);
    }

    return () => {
      if (idleId !== undefined) idleWindow.cancelIdleCallback?.(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div className="hero-stage" aria-hidden="true">
      <div className="hero-glow" />
      <div className="hero-fallback" data-hidden={ready && !failed ? "true" : "false"}>
        <span className="hero-fallback-ring hero-fallback-ring--a" />
        <span className="hero-fallback-ring hero-fallback-ring--b" />
        <span className="hero-fallback-ring hero-fallback-ring--c" />
        <span className="hero-fallback-core" />
      </div>
      {enabled && !failed ? (
        <HeroScene onReady={() => setReady(true)} onError={() => setFailed(true)} />
      ) : null}
    </div>
  );
}
