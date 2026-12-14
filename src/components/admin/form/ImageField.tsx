"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import { ImagePlus, Link2, Loader2, Trash2, Upload } from "lucide-react";
import { cn } from "@/lib/utils";
import { ACCEPTED_IMAGES, uploadImages } from "./upload";

export function ImageField({
  name,
  label,
  defaultValue = "",
  error,
  hint,
  aspect = "aspect-[16/10]",
  required,
  onChange,
}: {
  name: string;
  label: string;
  defaultValue?: string;
  error?: string;
  hint?: string;
  aspect?: string;
  required?: boolean;
  onChange?: (url: string) => void;
}) {
  const [value, setValue] = useState(defaultValue);
  const [busy, setBusy] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [showUrl, setShowUrl] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const id = useId();

  const update = (url: string) => {
    setValue(url);
    onChange?.(url);
  };

  const handleFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    setBusy(true);
    setUploadError("");
    try {
      const [url] = await uploadImages([files[0]]);
      update(url);
    } catch (e) {
      setUploadError((e as Error).message);
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const shownError = uploadError || error;

  return (
    <div>
      <p className="admin-label">
        {label}
        {required && <span className="ml-0.5 text-danger">*</span>}
      </p>
      <input type="hidden" name={name} value={value} />
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={cn(
          "group relative overflow-hidden rounded-sm border border-dashed bg-linen/60 transition-colors",
          aspect,
          dragOver ? "border-bronze bg-sand/60" : shownError ? "border-danger" : "border-espresso/20",
        )}
      >
        {value ? (
          <>
            <Image src={value} alt="" fill unoptimized className="object-cover" />
            <div className="absolute inset-0 flex items-center justify-center gap-2 bg-espresso/55 opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100">
              <button type="button" onClick={() => inputRef.current?.click()} className="btn-sm bg-white text-ink hover:bg-ivory">
                <Upload className="h-3.5 w-3.5" /> Remplacer
              </button>
              <button type="button" onClick={() => update("")} className="btn-sm bg-white text-danger hover:bg-ivory">
                <Trash2 className="h-3.5 w-3.5" /> Retirer
              </button>
            </div>
          </>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center text-stone hover:text-espresso"
          >
            <ImagePlus className="h-6 w-6" strokeWidth={1.5} />
            <span className="text-xs font-medium">Cliquer ou déposer une image</span>
            <span className="text-[0.68rem]">JPG, PNG, WebP, AVIF · 8 Mo max.</span>
          </button>
        )}
        {busy && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/70">
            <Loader2 className="h-5 w-5 animate-spin text-espresso" />
          </div>
        )}
      </div>
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept={ACCEPTED_IMAGES}
        className="sr-only"
        tabIndex={-1}
        onChange={(e) => handleFiles(e.target.files)}
      />
      <div className="mt-2 flex items-center justify-between gap-3">
        {shownError ? <p className="field-error mt-0">{shownError}</p> : <p className="admin-hint mt-0">{hint}</p>}
        <button type="button" onClick={() => setShowUrl((s) => !s)} className="inline-flex shrink-0 items-center gap-1 text-xs text-stone hover:text-espresso">
          <Link2 className="h-3.5 w-3.5" /> URL
        </button>
      </div>
      {showUrl && (
        <input
          type="text"
          value={value}
          onChange={(e) => update(e.target.value.trim())}
          placeholder="/images/… ou https://…"
          aria-label={`URL de l'image : ${label}`}
          className="admin-input mt-2 text-xs"
        />
      )}
    </div>
  );
}
