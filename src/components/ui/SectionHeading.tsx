import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
  as?: "h1" | "h2";
}

/** Titre de section : sur-titre espacé, capitales serif et mot d'accent italique (<em>). */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className,
  as: Tag = "h2",
}: SectionHeadingProps) {
  return (
    <Reveal className={cn(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      {eyebrow && <p className={cn("eyebrow mb-5", tone === "light" && "text-ivory/60")}>{eyebrow}</p>}
      <Tag
        className={cn(
          "display-title text-[2.4rem] sm:text-5xl lg:text-[3.6rem]",
          tone === "light" && "text-ivory",
        )}
      >
        {title}
      </Tag>
      {description && (
        <p
          className={cn(
            "mt-6 text-[0.98rem] leading-relaxed",
            tone === "light" ? "text-ivory/70" : "text-ink/70",
            align === "center" && "mx-auto max-w-xl",
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
