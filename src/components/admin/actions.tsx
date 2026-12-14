"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "./toast-store";

export function PublishToggle({
  published,
  onToggle,
  labels = { on: "Dépublier", off: "Publier" },
}: {
  published: boolean;
  onToggle: (next: boolean) => Promise<unknown>;
  labels?: { on: string; off: string };
}) {
  const [pending, start] = useTransition();
  const router = useRouter();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() =>
        start(async () => {
          await onToggle(!published);
          toast(published ? "Élément retiré du site." : "Élément publié sur le site.");
          router.refresh();
        })
      }
      title={published ? labels.on : labels.off}
      aria-label={published ? labels.on : labels.off}
      className="btn-sm border border-espresso/15 px-2.5 text-ink/70 hover:bg-linen hover:text-espresso"
    >
      {pending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : published ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
      <span className="hidden xl:inline">{published ? labels.on : labels.off}</span>
    </button>
  );
}

export function DeleteButton({
  onDelete,
  itemLabel,
  compact = true,
  redirectTo,
}: {
  onDelete: () => Promise<unknown>;
  itemLabel: string;
  compact?: boolean;
  redirectTo?: string;
}) {
  const [open, setOpen] = useState(false);
  const [pending, start] = useTransition();
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const confirm = () =>
    start(async () => {
      await onDelete();
      setOpen(false);
      toast("Élément supprimé.");
      if (redirectTo) router.push(redirectTo);
      else router.refresh();
    });

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Supprimer ${itemLabel}`}
        title="Supprimer"
        className={cn(
          "btn-sm border border-danger/25 text-danger hover:bg-danger hover:text-white",
          compact ? "px-2.5" : "px-4",
        )}
      >
        <Trash2 className="h-3.5 w-3.5" />
        {!compact && "Supprimer"}
      </button>
      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && !pending && setOpen(false)}
        className="m-auto w-[min(92vw,440px)] rounded-sm bg-white p-0 shadow-2xl backdrop:bg-espresso/50 backdrop:backdrop-blur-sm"
      >
        <div className="p-6">
          <h2 className="font-sans text-base font-semibold text-ink">Supprimer définitivement ?</h2>
          <p className="mt-2 text-sm text-ink/70">
            « <strong>{itemLabel}</strong> » sera supprimé. Cette action est irréversible.
          </p>
          <div className="mt-6 flex justify-end gap-2">
            <button type="button" onClick={() => setOpen(false)} disabled={pending} className="btn-sm border border-espresso/15 px-4 hover:bg-linen">
              Annuler
            </button>
            <button type="button" onClick={confirm} disabled={pending} className="btn-sm bg-danger px-4 text-white hover:bg-danger/90">
              {pending && <Loader2 className="h-3.5 w-3.5 animate-spin" />} Supprimer
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
