import { HeroVisual } from "@/components/hero/hero-visual";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const lines = [
  { text: "Designed with intention.", className: "" },
  { text: "Built with precision.", className: "" },
  { text: "Maintained with care.", className: "italic text-accent" },
  { text: "Secured with purpose.", className: "" },
] as const;

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col overflow-hidden border-b border-line md:justify-end"
    >
      <div className="relative z-0 h-[34svh] min-h-[15rem] w-full md:absolute md:inset-0 md:h-full md:min-h-0">
        <HeroVisual />
      </div>

      <div className="container-editorial relative z-10 flex flex-1 flex-col justify-center pb-10 pt-6 md:flex-none md:justify-end md:pb-16 md:pt-32">
        <p
          className="flex animate-fade-up flex-wrap items-center gap-x-3 gap-y-1 text-label uppercase tracking-[0.18em] text-accent"
          style={{ animationDelay: "80ms" }}
        >
          <span>Web developer</span>
          <span aria-hidden="true" className="hidden h-3 w-px bg-line-strong sm:block" />
          <span>Nigeria · International</span>
        </p>

        <h1 className="mt-7 max-w-[24ch] text-[clamp(2.05rem,8.4vw,3rem)] leading-[1.02] tracking-[-0.02em] text-foreground md:mt-8 md:text-display-xl">
          {lines.map((line, index) => (
            <span key={line.text} className="hero-line">
              <span
                className={cn("hero-line-inner", line.className)}
                style={{ animationDelay: `${160 + index * 95}ms` }}
              >
                {line.text}
              </span>
            </span>
          ))}
        </h1>

        <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-16">
          <p
            className="max-w-prose animate-fade-up text-body-lg font-light text-muted"
            style={{ animationDelay: "640ms" }}
          >
            Private digital experiences for people and businesses that value excellence,
            reliability and security.
          </p>
          <div className="animate-fade-up" style={{ animationDelay: "740ms" }}>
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

        <div
          className="mt-8 hidden animate-fade-up items-center gap-4 md:mt-10 md:flex"
          style={{ animationDelay: "840ms" }}
        >
          <span aria-hidden="true" className="scroll-cue" />
          <span className="text-label uppercase tracking-[0.18em] text-faint">
            Scroll to explore
          </span>
        </div>
      </div>
    </section>
  );
}
