"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface GalleryProps {
  images: string[];
  alt: string;
  className?: string;
}

const layouts = ["sm:col-span-2 sm:row-span-2", "", "", "sm:col-span-2", "", ""];

/** Galerie en grille avec visionneuse plein écran (clavier + gestes). */
export function Gallery({ images, alt, className }: GalleryProps) {
  const [index, setIndex] = useState<number | null>(null);
  const open = index !== null;

  const go = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, go]);

  if (images.length === 0) return null;

  return (
    <>
      <ul className={cn("grid auto-rows-[200px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:grid-cols-4 lg:gap-4", className)}>
        {images.map((src, i) => (
          <li key={`${src}-${i}`} className={cn(images.length > 2 && layouts[i % layouts.length], images.length <= 2 && "col-span-1 row-span-2 sm:col-span-2")}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group relative block h-full w-full overflow-hidden bg-sand"
              aria-label={`Agrandir l'image ${i + 1} sur ${images.length}`}
            >
              <Image src={src} alt={`${alt} — vue ${i + 1}`} fill sizes="(min-width: 640px) 50vw, 50vw" className="img-zoom object-cover" />
              <span className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/90 text-espresso opacity-0 transition-opacity group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Visionneuse d'images"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-espresso/95 backdrop-blur"
            onClick={() => setIndex(null)}
          >
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              drag={images.length > 1 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -80) go(1);
                if (info.offset.x > 80) go(-1);
              }}
              className="relative h-[78vh] w-[92vw] max-w-6xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={images[index]} alt={`${alt} — vue ${index + 1}`} fill sizes="92vw" quality={90} className="object-contain" />
            </motion.div>
            <p className="absolute top-6 left-6 text-xs tracking-[0.2em] text-ivory/70">
              {index + 1} / {images.length}
            </p>
            <button type="button" onClick={() => setIndex(null)} aria-label="Fermer" className="absolute top-4 right-4 flex h-12 w-12 items-center justify-center text-ivory">
              <X className="h-6 w-6" />
            </button>
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(-1);
                  }}
                  aria-label="Image précédente"
                  className="absolute left-3 flex h-12 w-12 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:bg-ivory hover:text-espresso sm:left-6"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(1);
                  }}
                  aria-label="Image suivante"
                  className="absolute right-3 flex h-12 w-12 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:bg-ivory hover:text-espresso sm:right-6"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
