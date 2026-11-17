import { cn } from "@/lib/utils";
import { Eyebrow } from "./eyebrow";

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
      {label ? <Eyebrow withRule={align === "left"}>{label}</Eyebrow> : null}
      <Tag className="mt-6 max-w-[22ch] text-h2 text-foreground">{title}</Tag>
      {standfirst ? (
        <p
          className={cn(
            "mt-6 text-body-lg font-light text-muted",
            align === "center" ? "measure mx-auto" : "measure",
          )}
        >
          {standfirst}
        </p>
      ) : null}
    </header>
  );
}
