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
    <section
      className={cn(
        "relative overflow-hidden border-b border-line pb-16 pt-36 md:pb-20 md:pt-44",
        className,
      )}
    >
      <div className="container-editorial">
        <div className="animate-fade-up">
          <Eyebrow withRule>{label}</Eyebrow>
        </div>

        <h1 className="mt-7 max-w-[20ch] text-display text-foreground">
          <span className="rise-mask">
            <span className="rise-inner" style={{ animationDelay: "90ms" }}>
              {title}
            </span>
          </span>
        </h1>

        {standfirst ? (
          <p
            className="mt-7 max-w-prose animate-fade-up text-body-lg font-light text-muted"
            style={{ animationDelay: "260ms" }}
          >
            {standfirst}
          </p>
        ) : null}

        {meta?.length ? (
          <dl className="mt-12 grid gap-x-10 gap-y-6 border-t border-line pt-7 sm:grid-cols-2 lg:grid-cols-4">
            {meta.map((item, index) => (
              <div
                key={item.label}
                className="animate-fade-up"
                style={{ animationDelay: `${340 + index * 70}ms` }}
              >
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
