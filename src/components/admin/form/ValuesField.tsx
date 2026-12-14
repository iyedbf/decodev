"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Plus, X } from "lucide-react";
import type { Value } from "@/types";

export function ValuesField({ name, label, defaultValue = [], max = 8, hint }: { name: string; label: string; defaultValue?: Value[]; max?: number; hint?: string }) {
  const [items, setItems] = useState<Value[]>(defaultValue);

  const update = (i: number, patch: Partial<Value>) => setItems((prev) => prev.map((v, j) => (j === i ? { ...v, ...patch } : v)));
  const move = (i: number, d: -1 | 1) =>
    setItems((prev) => {
      const j = i + d;
      if (j < 0 || j >= prev.length) return prev;
      const next = [...prev];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });

  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between">
        <p className="admin-label mb-0">{label}</p>
        <span className="text-xs text-stone">
          {items.length}/{max}
        </span>
      </div>
      <input type="hidden" name={name} value={JSON.stringify(items)} />
      <ol className="grid gap-2">
        {items.map((v, i) => (
          <li key={i} className="grid grid-cols-[1fr_auto] gap-2 rounded-sm border border-espresso/10 bg-linen/40 p-3">
            <div className="grid gap-2">
              <input
                value={v.title}
                onChange={(e) => update(i, { title: e.target.value })}
                maxLength={80}
                placeholder="Titre"
                aria-label={`Titre ${i + 1}`}
                className="admin-input font-medium"
              />
              <textarea
                value={v.description}
                onChange={(e) => update(i, { description: e.target.value })}
                maxLength={300}
                rows={2}
                placeholder="Description"
                aria-label={`Description ${i + 1}`}
                className="admin-input resize-y"
              />
            </div>
            <div className="flex flex-col gap-1">
              <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Monter" className="rounded-sm p-1.5 text-stone hover:bg-white disabled:opacity-30">
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button type="button" onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label="Descendre" className="rounded-sm p-1.5 text-stone hover:bg-white disabled:opacity-30">
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button type="button" onClick={() => setItems((prev) => prev.filter((_, j) => j !== i))} aria-label="Retirer" className="rounded-sm p-1.5 text-danger hover:bg-white">
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </li>
        ))}
      </ol>
      {items.length < max && (
        <button
          type="button"
          onClick={() => setItems((prev) => [...prev, { title: "", description: "" }])}
          className="btn-sm mt-2 border border-dashed border-espresso/25 px-3.5 text-ink/70 hover:border-espresso hover:text-espresso"
        >
          <Plus className="h-3.5 w-3.5" /> Ajouter
        </button>
      )}
      {hint && <p className="admin-hint">{hint}</p>}
    </div>
  );
}
