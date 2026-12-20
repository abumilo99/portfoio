import Image from "next/image";
import { Parallax } from "@/components/ui/parallax";
import { cn } from "@/lib/utils";

const ratios = {
  "4/5": "aspect-[4/5]",
  "3/2": "aspect-[3/2]",
  "1/1": "aspect-square",
  "16/9": "aspect-video",
} as const;

type Props = {
  src: string;
  alt: string;
  aspect?: keyof typeof ratios;
  caption?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
};

export function ImageFrame({
  src,
  alt,
  aspect = "3/2",
  caption,
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className,
}: Props) {
  return (
    <figure className={cn("group", className)}>
      <div className={cn("relative overflow-hidden bg-raised", ratios[aspect])}>
        <Parallax className="parallax-cover" strength={14}>
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover transition-transform duration-[1400ms] ease-editorial group-hover:scale-[1.04]"
          />
        </Parallax>
      </div>
      {caption ? (
        <figcaption className="mt-3 text-label uppercase tracking-[0.18em] text-faint">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
