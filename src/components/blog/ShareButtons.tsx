"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";
import { SocialIcon } from "@/components/brand/SocialIcons";

export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);

  const links = [
    { network: "facebook" as const, label: "Partager sur Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { network: "linkedin" as const, label: "Partager sur LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { network: "whatsapp" as const, label: "Partager sur WhatsApp", href: `https://wa.me/?text=${t}%20${u}` },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt("Copiez le lien :", url);
    }
  };

  const btn =
    "flex h-11 w-11 items-center justify-center rounded-full border border-espresso/15 text-espresso transition-colors hover:bg-espresso hover:text-ivory";

  return (
    <div className="flex items-center gap-2">
      {links.map((l) => (
        <a key={l.network} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.label} className={btn}>
          <SocialIcon network={l.network} />
        </a>
      ))}
      <button type="button" onClick={copy} aria-label="Copier le lien" className={btn}>
        {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
      </button>
      <span aria-live="polite" className="sr-only">
        {copied ? "Lien copié" : ""}
      </span>
    </div>
  );
}
