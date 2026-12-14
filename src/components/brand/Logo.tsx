import { cn } from "@/lib/utils";
import { logoAssets } from "./logo-assets";

interface LogoProps {
  variant?: keyof typeof logoAssets;
  className?: string;
  /** Logo personnalisé envoyé depuis l'administration (remplace le logo officiel). */
  customSrc?: string;
  title?: string;
}

/**
 * Logo officiel : les lettres prennent la couleur du texte (currentColor),
 * les éléments dorés restent dorés quel que soit le fond.
 */
export function Logo({ variant = "horizontal", className, customSrc, title = "Décor et Développement" }: LogoProps) {
  if (customSrc) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={customSrc} alt={title} className={cn("h-full w-auto object-contain", className)} />;
  }
  const { width, height, ink, gold } = logoAssets[variant];
  const mask = `url(${ink}) center / 100% 100% no-repeat`;
  return (
    <span
      role="img"
      aria-label={title}
      className={cn("relative inline-block h-full shrink-0", className)}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <span aria-hidden className="absolute inset-0 bg-current" style={{ mask, WebkitMask: mask }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={gold} alt="" aria-hidden width={width} height={height} className="absolute inset-0 h-full w-full" />
    </span>
  );
}
