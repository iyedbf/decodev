"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { subscribe, toast, type Toast } from "./toast-store";

const FLASH: Record<string, string> = {
  created: "Élément créé avec succès.",
  updated: "Modifications enregistrées.",
  deleted: "Élément supprimé.",
  published: "Article publié.",
  draft: "Brouillon enregistré.",
};

/** Affiche les notifications et convertit le paramètre ?ok= posé après redirection. */
export function Toaster() {
  const [items, setItems] = useState<Toast[]>([]);
  const params = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => subscribe(setItems), []);

  useEffect(() => {
    const ok = params.get("ok");
    if (!ok) return;
    toast(FLASH[ok] ?? "Opération réussie.");
    const next = new URLSearchParams(params);
    next.delete("ok");
    const qs = next.toString();
    router.replace(`${pathname}${qs ? `?${qs}` : ""}`, { scroll: false });
  }, [params, pathname, router]);

  return (
    <div aria-live="polite" className="pointer-events-none fixed right-4 bottom-4 z-[80] flex w-[min(92vw,360px)] flex-col gap-2">
      <AnimatePresence>
        {items.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 24 }}
            className={cn(
              "pointer-events-auto flex items-start gap-2.5 rounded-sm px-4 py-3 text-sm shadow-lg",
              t.tone === "success" ? "bg-espresso text-ivory" : "bg-danger text-white",
            )}
          >
            {t.tone === "success" ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />}
            {t.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
