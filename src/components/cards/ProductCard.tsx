import Image from "next/image";
import Link from "next/link";
import type { WithCategory } from "@/lib/data/queries";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";

export function ProductCard({ product, className }: { product: WithCategory<Product>; className?: string }) {
  const [first, second] = product.images;
  return (
    <Link href={`/collection/${product.slug}`} prefetch className={cn("group block", className)}>
      <div className="relative aspect-[4/5] overflow-hidden bg-linen">
        <Image
          src={first}
          alt={product.name}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
          className={cn("img-zoom object-cover", second && "transition-opacity duration-700 group-hover:opacity-0")}
        />
        {second && (
          <Image
            src={second}
            alt=""
            fill
            sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          />
        )}
      </div>
      <div className="pt-5">
        {product.category && <p className="eyebrow mb-2 truncate">{product.category.name}</p>}
        <h3 className="font-display text-xl leading-snug font-medium transition-colors group-hover:text-bronze-dark">{product.name}</h3>
        {product.priceLabel && (
          <p className="mt-2 text-[0.68rem] font-semibold tracking-[0.14em] text-bronze-dark uppercase">{product.priceLabel}</p>
        )}
      </div>
    </Link>
  );
}
