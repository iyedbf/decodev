import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

/** Mention de transparence pour les contenus provisoires ou d'illustration. */
export function DraftNotice({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      role="note"
      className={cn(
        "flex items-start gap-3 border border-bronze/25 bg-linen px-5 py-4 text-[0.82rem] leading-relaxed text-ink/75",
        className,
      )}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-bronze" strokeWidth={1.6} aria-hidden />
      <p>{children}</p>
    </div>
  );
}
