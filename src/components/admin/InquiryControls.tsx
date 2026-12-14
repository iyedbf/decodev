"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Save } from "lucide-react";
import { saveInquiryNote, setInquiryStatus } from "@/lib/actions/admin/inquiries";
import { inquiryStatusLabels } from "@/config/site";
import { cn } from "@/lib/utils";
import type { InquiryStatus } from "@/types";
import { useFormAction } from "./form/use-form-action";
import { toast } from "./toast-store";

const STATUSES = Object.keys(inquiryStatusLabels) as InquiryStatus[];

export function InquiryStatusSwitch({ id, status }: { id: string; status: InquiryStatus }) {
  const [pending, start] = useTransition();
  const router = useRouter();
  return (
    <div role="radiogroup" aria-label="Statut de la demande" className="grid grid-cols-3 gap-1 rounded-sm bg-linen p-1">
      {STATUSES.map((s) => (
        <button
          key={s}
          type="button"
          role="radio"
          aria-checked={status === s}
          disabled={pending}
          onClick={() =>
            status !== s &&
            start(async () => {
              await setInquiryStatus(id, s);
              toast(`Statut : ${inquiryStatusLabels[s]}`);
              router.refresh();
            })
          }
          className={cn(
            "rounded-sm px-2 py-2 text-xs font-semibold transition-colors",
            status === s
              ? s === "new"
                ? "bg-danger text-white"
                : s === "in_progress"
                  ? "bg-warning text-white"
                  : "bg-success text-white"
              : "text-ink/60 hover:bg-white",
          )}
        >
          {inquiryStatusLabels[s]}
        </button>
      ))}
      {pending && <Loader2 className="col-span-3 mx-auto h-4 w-4 animate-spin text-stone" />}
    </div>
  );
}

export function InquiryNoteForm({ id, note }: { id: string; note: string }) {
  const { pending, onSubmit } = useFormAction(saveInquiryNote, { onSuccess: (s) => toast(s.message) });
  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      <input type="hidden" name="id" value={id} />
      <label htmlFor="internalNote" className="sr-only">
        Note interne
      </label>
      <textarea
        id="internalNote"
        name="internalNote"
        rows={5}
        maxLength={4000}
        defaultValue={note}
        placeholder="Suivi, rappel, montant estimé… (visible uniquement dans l'administration)"
        className="admin-input resize-y"
      />
      <button type="submit" disabled={pending} className="btn-sm justify-self-end border border-espresso/15 px-4 py-2 hover:bg-linen">
        {pending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />} Enregistrer la note
      </button>
    </form>
  );
}
