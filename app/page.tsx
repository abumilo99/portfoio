import { Button } from "@/components/ui/button";

/**
 * Temporary root while the rebuild is in progress.
 * Stage 3 replaces this with the real home page.
 */
export default function Page() {
  return (
    <main id="main" className="container-editorial flex min-h-screen flex-col justify-center">
      <p className="text-label uppercase tracking-[0.18em] text-accent">Stage 2</p>
      <h1 className="mt-6 max-w-[20ch] text-display text-foreground">
        The design system is in place.
      </h1>
      <p className="mt-6 max-w-prose text-body-lg font-light text-muted">
        Tokens, type, grid and twelve components are built and running. The production home page
        is assembled in Stage 3, once the visual direction is approved.
      </p>
      <div className="mt-10">
        <Button href="/design" withArrow>
          Open the design system
        </Button>
      </div>
    </main>
  );
}
