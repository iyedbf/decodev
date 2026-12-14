"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ImagePlus, Loader2, Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ACCEPTED_IMAGES, uploadImages } from "./upload";

export function GalleryField({
  name,
  label,
  defaultValue = [],
  max = 24,
  error,
  hint,
}: {
  name: string;
  label: string;
  defaultValue?: string[];
  max?: number;
  error?: string;
  hint?: string;
}) {
  const [images, setImages] = useState<string[]>(defaultValue);
  const [busy, setBusy] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [url, setUrl] = useState("");
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const add = async (files: FileList | null) => {
    if (!files?.length) return;
    const room = max - images.length;
    if (room <= 0) return setUploadError(`${max} images maximum.`);
    setBusy(true);
    setUploadError("");
    try {
      const urls = await uploadImages(Array.from(files).slice(0, Math.min(room, 12)));
      setImages((prev) => [...prev, ...urls]);
    } catch (e) {
      setUploadError((e as Error).message);
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const move = (from: number, to: number) => {
    if (to < 0 || to >= images.length) return;
    setImages((prev) => {
      const next = [...prev];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      return next;
    });
  };

  const addUrl = () => {
    const v = url.trim();
    if (!v || images.length >= max) return;
    setImages((prev) => [...prev, v]);
    setUrl("");
  };

  const shownError = uploadError || error;

  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between">
        <p className="admin-label mb-0">{label}</p>
        <span className="text-xs text-stone">
          {images.length}/{max}
        </span>
      </div>
      <input type="hidden" name={name} value={JSON.stringify(images)} />
      <ul
        className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          if (dragIndex === null && e.dataTransfer.files.length) {
            e.preventDefault();
            add(e.dataTransfer.files);
          }
        }}
      >
        {images.map((src, i) => (
          <li
            key={`${src}-${i}`}
            draggable
            onDragStart={() => setDragIndex(i)}
            onDragEnd={() => setDragIndex(null)}
            onDrop={(e) => {
              e.preventDefault();
              if (dragIndex !== null && dragIndex !== i) move(dragIndex, i);
              setDragIndex(null);
            }}
            className={cn(
              "group relative aspect-square cursor-grab overflow-hidden rounded-sm bg-linen",
              dragIndex === i && "opacity-40",
            )}
          >
            <Image src={src} alt="" fill unoptimized className="object-cover" />
            <span className="absolute top-1 left-1 rounded-sm bg-espresso/70 px-1.5 text-[0.65rem] text-white">{i + 1}</span>
            <div className="absolute inset-x-0 bottom-0 flex justify-between bg-gradient-to-t from-espresso/80 to-transparent p-1 opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100">
              <span className="flex gap-1">
                <button type="button" onClick={() => move(i, i - 1)} aria-label="Déplacer à gauche" className="rounded-sm bg-white/90 p-1 text-ink">
                  <ArrowLeft className="h-3 w-3" />
                </button>
                <button type="button" onClick={() => move(i, i + 1)} aria-label="Déplacer à droite" className="rounded-sm bg-white/90 p-1 text-ink">
                  <ArrowRight className="h-3 w-3" />
                </button>
              </span>
              <button
                type="button"
                onClick={() => setImages((prev) => prev.filter((_, j) => j !== i))}
                aria-label="Retirer l'image"
                className="rounded-sm bg-white/90 p-1 text-danger"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          </li>
        ))}
        {images.length < max && (
          <li>
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={busy}
              className="flex aspect-square w-full flex-col items-center justify-center gap-1.5 rounded-sm border border-dashed border-espresso/20 bg-linen/50 text-stone transition-colors hover:border-espresso hover:text-espresso"
            >
              {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <ImagePlus className="h-5 w-5" strokeWidth={1.5} />}
              <span className="text-[0.68rem] font-medium">{busy ? "Envoi…" : "Ajouter"}</span>
            </button>
          </li>
        )}
      </ul>
      <input ref={inputRef} type="file" multiple accept={ACCEPTED_IMAGES} className="sr-only" tabIndex={-1} onChange={(e) => add(e.target.files)} />
      <div className="mt-2 flex gap-2">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addUrl();
            }
          }}
          placeholder="Ou coller une URL d'image (/images/… ou https://…)"
          aria-label="Ajouter une image par URL"
          className="admin-input py-2 text-xs"
        />
        <button type="button" onClick={addUrl} className="btn-sm shrink-0 border border-espresso/15 hover:bg-linen" aria-label="Ajouter l'URL">
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
      {shownError ? (
        <p className="field-error">{shownError}</p>
      ) : (
        <p className="admin-hint">{hint ?? "Glissez-déposez pour réordonner. La première image sert de vignette."}</p>
      )}
    </div>
  );
}
