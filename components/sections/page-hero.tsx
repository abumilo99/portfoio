import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/utils";

type Meta = { label: string; value: string };

export function PageHero({
  label,
  title,
  standfirst,
  meta,
  className,
}: {
  label: string;
  title: React.ReactNode;
  standfirst?: React.ReactNode;
  meta?: readonly Meta[];
  className?: string;
}) {
  return (
    <section className={cn("border-b border-line pb-16 pt-36 md:pb-20 md:pt-44", className)}>
      <div className="container-editorial">
        <Eyebrow withRule>{label}</Eyebrow>

        <h1 className="mt-7 max-w-[20ch] text-display text-foreground">{title}</h1>

        {standfirst ? (
          <p className="mt-7 max-w-prose text-body-lg font-light text-muted">{standfirst}</p>
        ) : null}

        {meta?.length ? (
          <dl className="mt-12 grid gap-x-10 gap-y-6 border-t border-line pt-7 sm:grid-cols-2 lg:grid-cols-4">
            {meta.map((item) => (
              <div key={item.label}>
                <dt className="text-label uppercase tracking-[0.18em] text-faint">
                  {item.label}
                </dt>
                <dd className="mt-2 text-copy-sm text-foreground">{item.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </section>
  );
}
