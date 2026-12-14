"use client";

import Link from "next/link";
import type { FormEvent, ReactNode } from "react";
import { ExternalLink, Loader2, Save } from "lucide-react";
import type { ActionState } from "@/types";
import { FormMessage } from "./fields";

export function EditorShell({
  onSubmit,
  state,
  pending,
  main,
  aside,
  cancelHref,
  viewHref,
  submitLabel = "Enregistrer",
  extraActions,
}: {
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  state: ActionState;
  pending: boolean;
  main: ReactNode;
  aside: ReactNode;
  cancelHref: string;
  viewHref?: string;
  submitLabel?: string;
  extraActions?: ReactNode;
}) {
  return (
    <form onSubmit={onSubmit} noValidate className="pb-24">
      {state.message && !state.ok && (
        <div className="mb-6">
          <FormMessage state={state} />
        </div>
      )}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="grid content-start gap-6">{main}</div>
        <div className="grid content-start gap-6">{aside}</div>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 backdrop-blur lg:left-64">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-8 lg:px-10">
          <div className="flex items-center gap-2">
            <Link href={cancelHref} className="btn-sm border border-espresso/15 px-4 py-2.5 hover:bg-linen">
              Annuler
            </Link>
            {viewHref && (
              <Link href={viewHref} target="_blank" className="btn-sm hidden px-3 py-2.5 text-stone hover:text-espresso sm:inline-flex">
                <ExternalLink className="h-3.5 w-3.5" /> Voir sur le site
              </Link>
            )}
          </div>
          <div className="flex items-center gap-2">
            {extraActions}
            {!extraActions && (
              <button type="submit" disabled={pending} className="btn-sm bg-espresso px-5 py-2.5 text-ivory hover:bg-ink">
                {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} {submitLabel}
              </button>
            )}
          </div>
        </div>
      </div>
    </form>
  );
}
