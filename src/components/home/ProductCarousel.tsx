"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/cards/ProductCard";
import type { WithCategory } from "@/lib/data/queries";
import type { Product } from "@/types";

export function ProductCarousel({ products }: { products: WithCategory<Product>[] }) {
  const track = useRef<HTMLUListElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div className="mb-8 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => scroll(-1)}
          aria-label="Articles précédents"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-espresso/20 transition-colors hover:bg-espresso hover:text-ivory"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => scroll(1)}
          aria-label="Articles suivants"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-espresso/20 transition-colors hover:bg-espresso hover:text-ivory"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
      <ul
        ref={track}
        className="scrollbar-none -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0"
      >
        {products.map((p) => (
          <li key={p.id} className="w-[72%] shrink-0 snap-start sm:w-[42%] lg:w-[calc((100%-72px)/4)]">
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
    </div>
  );
}
