import Image from "next/image";
import Link from "next/link";
import { Parallax } from "@/components/ui/parallax";
import { cn } from "@/lib/utils";

type Props = {
  title: string;
  category: string;
  image: string;
  href: string | null;
  detailHref?: string;
  note?: string;
  priority?: boolean;
  wide?: boolean;
  className?: string;
};

export function WorkCard({
  title,
  category,
  image,
  href,
  detailHref,
  note,
  priority = false,
  wide = false,
  className,
}: Props) {
  const media = (
    <Image
      src={image}
      alt={`${title} · project preview`}
      fill
      priority={priority}
      sizes={wide ? "(min-width: 1024px) 90vw, 100vw" : "(min-width: 1024px) 45vw, 100vw"}
      className="object-cover object-top transition-transform duration-[1400ms] ease-editorial group-hover:scale-[1.05]"
    />
  );

  return (
    <article className={cn("group flex flex-col", className)}>
      <div
        className={cn(
          "relative overflow-hidden bg-raised",
          wide ? "aspect-[2/1]" : "aspect-[3/2]",
        )}
      >
        {detailHref ? (
          <Link
            href={detailHref}
            aria-label={`Read the ${title} case study`}
            className="absolute inset-0 block"
          >
            <Parallax className="parallax-cover">{media}</Parallax>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-700 ease-editorial group-hover:opacity-100"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-4 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full border border-white/35 bg-black/25 text-[0.95rem] text-white opacity-0 backdrop-blur-sm transition-all duration-500 ease-editorial group-hover:translate-y-0 group-hover:opacity-100 md:right-5 md:top-5"
            >
              ↗
            </span>
          </Link>
        ) : (
          <Parallax className="parallax-cover">{media}</Parallax>
        )}
      </div>

      <div className="mt-5 flex flex-1 flex-col gap-3">
        <div className="flex items-baseline justify-between gap-6">
          <h3 className="max-w-[30ch] font-display text-h4 text-foreground">
            {detailHref ? (
              <Link
                href={detailHref}
                className="transition-colors duration-300 hover:text-accent"
              >
                {title}
              </Link>
            ) : (
              title
            )}
          </h3>
          <span className="shrink-0 text-label uppercase tracking-[0.18em] text-faint transition-colors duration-500 group-hover:text-accent">
            {category}
          </span>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-line pt-3">
          <span className="text-label uppercase tracking-[0.16em] text-faint">
            Client work
          </span>
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-label uppercase tracking-[0.16em] text-accent transition-colors duration-300 hover:text-foreground"
            >
              View live site{" "}
              <span aria-hidden="true" className="link-arrow link-arrow--ne">
                ↗
              </span>
            </a>
          ) : (
            <span className="text-label uppercase tracking-[0.16em] text-faint">
              {note ?? "Not publicly available"}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
