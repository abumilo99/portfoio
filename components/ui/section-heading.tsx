import { cn } from "@/lib/utils";
import { Eyebrow } from "./eyebrow";
import { MaskReveal } from "./mask-reveal";
import { Reveal } from "./reveal";

type Props = {
  label?: string;
  title: React.ReactNode;
  standfirst?: React.ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
};

export function SectionHeading({
  label,
  title,
  standfirst,
  align = "left",
  as: Tag = "h2",
  className,
}: Props) {
  return (
    <header
      className={cn(
        "flex flex-col",
        align === "center" ? "items-center text-center" : "items-start",
        className,
      )}
    >
      {label ? (
        <Reveal variant="fade">
          <Eyebrow withRule={align === "left"}>{label}</Eyebrow>
        </Reveal>
      ) : null}

      <MaskReveal as={Tag} className="mt-6 max-w-[22ch] text-h2 text-foreground">
        {title}
      </MaskReveal>

      {standfirst ? (
        <Reveal
          delay={0.12}
          variant="fade"
          className={align === "center" ? "measure mx-auto" : "measure"}
        >
          <p className="mt-6 text-body-lg font-light text-muted">{standfirst}</p>
        </Reveal>
      ) : null}
    </header>
  );
}
