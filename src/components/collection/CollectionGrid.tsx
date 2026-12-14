"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ProductCard } from "@/components/cards/ProductCard";
import type { WithCategory } from "@/lib/data/queries";
import type { Category, Product } from "@/types";
import { cn } from "@/lib/utils";

export function CollectionGrid({ products, categories }: { products: WithCategory<Product>[]; categories: Category[] }) {
  const [active, setActive] = useState("all");
  const used = useMemo(() => categories.filter((c) => products.some((p) => p.categoryId === c.id)), [categories, products]);
  const filtered = active === "all" ? products : products.filter((p) => p.categoryId === active);

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
      <aside className="min-w-0 lg:col-span-3">
        <div className="lg:sticky lg:top-28">
          <p className="eyebrow mb-5 hidden lg:block">Catégories</p>
          <ul className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:gap-0 lg:px-0">
            {[{ id: "all", name: "Toute la collection" }, ...used].map((c) => {
              const count = c.id === "all" ? products.length : products.filter((p) => p.categoryId === c.id).length;
              const selected = active === c.id;
              return (
                <li key={c.id} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setActive(c.id)}
                    aria-pressed={selected}
                    className={cn(
                      "flex w-full items-center justify-between gap-6 border px-4 py-2.5 text-left text-sm transition-colors lg:border-0 lg:border-b lg:border-espresso/10 lg:px-0 lg:py-4",
                      selected
                        ? "border-espresso bg-espresso text-ivory lg:bg-transparent lg:font-semibold lg:text-espresso"
                        : "border-espresso/15 text-ink/70 hover:text-espresso",
                    )}
                  >
                    <span>{c.name}</span>
                    <span className={cn("text-xs", selected ? "opacity-80" : "text-stone")}>{count}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>
      <div className="min-w-0 lg:col-span-9">
        <motion.ul layout className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProductCard product={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        {filtered.length === 0 && <p className="py-16 text-center text-sm text-stone">Aucun article dans cette catégorie.</p>}
      </div>
    </div>
  );
}
