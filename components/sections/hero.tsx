import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-end border-b border-line pb-12 pt-32 md:pb-16"
    >
      <div className="container-editorial">
        <p
          className="flex animate-fade-up flex-wrap items-center gap-x-3 gap-y-1 text-label uppercase tracking-[0.18em] text-accent"
          style={{ animationDelay: "80ms" }}
        >
          <span>Private digital work</span>
          <span aria-hidden="true" className="hidden h-3 w-px bg-line-strong sm:block" />
          <span>Nigeria · International</span>
        </p>

        <h1 className="mt-8 max-w-[22ch] text-display-xl text-foreground">
          <span className="block animate-fade-up" style={{ animationDelay: "160ms" }}>
            Designed with intention.
          </span>
          <span className="block animate-fade-up" style={{ animationDelay: "240ms" }}>
            Built with precision.
          </span>
          <span
            className="block animate-fade-up italic text-accent"
            style={{ animationDelay: "320ms" }}
          >
            Maintained with care.
          </span>
          <span className="block animate-fade-up" style={{ animationDelay: "400ms" }}>
            Secured with purpose.
          </span>
        </h1>

        <div className="mt-10 grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-16">
          <p
            className="max-w-prose animate-fade-up text-body-lg font-light text-muted"
            style={{ animationDelay: "480ms" }}
          >
            Private digital experiences for people and businesses that value excellence,
            reliability and security.
          </p>
          <div className="animate-fade-up" style={{ animationDelay: "560ms" }}>
            <Button
              href="#contact"
              size="lg"
              withArrow
              className="w-full justify-between px-5 text-[0.6875rem] tracking-[0.14em] sm:w-auto sm:justify-center sm:px-9 sm:text-[0.8125rem] sm:tracking-[0.16em]"
            >
              Request a consultation
            </Button>
          </div>
        </div>
      </div>

      <div className="container-editorial mt-14 hidden items-center gap-4 md:flex">
        <span aria-hidden="true" className="h-px w-14 bg-line" />
        <span className="text-label uppercase tracking-[0.18em] text-faint">
          Scroll to explore
        </span>
      </div>
    </section>
  );
}
