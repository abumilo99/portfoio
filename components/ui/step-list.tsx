import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export type Step = {
  number: string;
  title: string;
  description: string;
  duration?: string;
};

export function StepList({
  steps,
  className,
}: {
  steps: readonly Step[];
  className?: string;
}) {
  return (
    <ol className={cn("border-y border-line", className)}>
      {steps.map((step, index) => (
        <Reveal
          as="li"
          key={step.number}
          delay={index * 0.06}
          className="group grid gap-3 border-b border-line py-7 last:border-b-0 md:grid-cols-[6rem_1fr_auto] md:items-baseline md:gap-8"
        >
          <span className="text-label uppercase tracking-[0.18em] text-accent transition-transform duration-500 ease-editorial group-hover:translate-x-1">
            {step.number}
          </span>
          <div>
            <h3 className="text-h4 text-foreground transition-colors duration-500 group-hover:text-accent">
              {step.title}
            </h3>
            <p className="mt-2 max-w-prose text-copy-sm text-muted">{step.description}</p>
          </div>
          {step.duration ? (
            <span className="text-label uppercase tracking-[0.18em] text-faint">
              {step.duration}
            </span>
          ) : null}
        </Reveal>
      ))}
    </ol>
  );
}
