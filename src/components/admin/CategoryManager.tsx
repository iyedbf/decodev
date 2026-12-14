"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
import { deleteCategory, saveCategory } from "@/lib/actions/admin/categories";
import type { Category, CategoryType } from "@/types";
import { TextInput } from "./form/fields";
import { useFormAction } from "./form/use-form-action";
import { toast } from "./toast-store";

export function CategoryManager({ type, categories, usage }: { type: CategoryType; categories: Category[]; usage: Record<string, number> }) {
  const [editing, setEditing] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);

  return (
    <div className="admin-card">
      <ul className="divide-y divide-line">
        {categories.map((c) =>
          editing === c.id ? (
            <li key={c.id} className="bg-linen/40 p-4">
              <CategoryForm type={type} category={c} onDone={() => setEditing(null)} />
            </li>
          ) : (
            <li key={c.id} className="flex items-center gap-4 px-4 py-3">
              <span className="w-8 text-center text-xs text-stone">{c.sortOrder}</span>
              <div className="min-w-0 flex-1">
                <p className="font-medium">{c.name}</p>
                <p className="truncate text-xs text-stone">
                  /{c.slug}
                  {c.description && ` · ${c.description}`}
                </p>
              </div>
              <span className="hidden text-xs text-stone sm:inline">{usage[c.id] ?? 0} élément(s)</span>
              <div className="flex gap-1.5">
                <button type="button" onClick={() => setEditing(c.id)} className="btn-sm border border-espresso/15 px-2.5 hover:bg-linen" aria-label={`Modifier ${c.name}`} title="Modifier">
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <DeleteCategory category={c} used={usage[c.id] ?? 0} />
              </div>
            </li>
          ),
        )}
        {categories.length === 0 && !adding && <li className="px-4 py-8 text-center text-sm text-stone">Aucune catégorie.</li>}
      </ul>
      <div className="border-t border-line p-4">
        {adding ? (
          <CategoryForm type={type} onDone={() => setAdding(false)} />
        ) : (
          <button type="button" onClick={() => setAdding(true)} className="btn-sm border border-dashed border-espresso/25 px-4 py-2.5 text-ink/70 hover:border-espresso hover:text-espresso">
            <Plus className="h-4 w-4" /> Ajouter une catégorie
          </button>
        )}
      </div>
    </div>
  );
}

function CategoryForm({ type, category, onDone }: { type: CategoryType; category?: Category; onDone: () => void }) {
  const router = useRouter();
  const { state, pending, onSubmit, error } = useFormAction(saveCategory, {
    onSuccess: (s) => {
      toast(s.message);
      router.refresh();
      onDone();
    },
  });

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-[1fr_1fr_90px_auto] sm:items-start">
      <input type="hidden" name="type" value={type} />
      {category && <input type="hidden" name="id" value={category.id} />}
      <TextInput name="name" label="Nom" required autoFocus defaultValue={category?.name} error={error("name")} />
      <TextInput name="slug" label="Slug" placeholder="automatique" defaultValue={category?.slug} error={error("slug")} />
      <TextInput name="sortOrder" label="Ordre" type="number" min={0} defaultValue={category?.sortOrder ?? 0} error={error("sortOrder")} />
      <div className="flex gap-1.5 sm:pt-[22px]">
        <button type="submit" disabled={pending} className="btn-sm bg-espresso px-3 py-2.5 text-ivory hover:bg-ink" aria-label="Enregistrer">
          {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
        </button>
        <button type="button" onClick={onDone} className="btn-sm border border-espresso/15 px-3 py-2.5 hover:bg-white" aria-label="Annuler">
          <X className="h-4 w-4" />
        </button>
      </div>
      <TextInput name="description" label="Description (optionnelle)" defaultValue={category?.description} error={error("description")} wrapperClassName="sm:col-span-4" />
      {!state.ok && state.message && !state.errors && <p className="field-error sm:col-span-4">{state.message}</p>}
    </form>
  );
}

function DeleteCategory({ category, used }: { category: Category; used: number }) {
  const [pending, start] = useTransition();
  const router = useRouter();
  return (
    <button
      type="button"
      disabled={pending}
      title={used ? "Catégorie utilisée : réaffectez d'abord les éléments" : "Supprimer"}
      aria-label={`Supprimer ${category.name}`}
      onClick={() => {
        if (!window.confirm(`Supprimer la catégorie « ${category.name} » ?`)) return;
        start(async () => {
          const res = await deleteCategory(category.id);
          toast(res.message, res.ok ? "success" : "error");
          if (res.ok) router.refresh();
        });
      }}
      className="btn-sm border border-danger/25 px-2.5 text-danger hover:bg-danger hover:text-white"
    >
      {pending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Trash2 className="h-3.5 w-3.5" />}
    </button>
  );
}
