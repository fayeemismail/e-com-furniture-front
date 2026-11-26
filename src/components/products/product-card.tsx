"use client";

import type { Product } from "@/types/catalog";
import Link from "next/link";
import { formatPrice } from "@/data/catalog";

export function ProductCard({ product }: { product: Product }) {
  const isOutOfStock = product.stock !== undefined && product.stock <= 0;

  return (
    <article>
      <Link href={`/products/${product.slug}`}>
        <div
          className={`relative h-[220px] bg-cover bg-center md:h-[230px] lg:h-[290px] ${
            isOutOfStock ? "grayscale-[75%]" : ""
          }`}
          style={{ backgroundImage: `url('${product.image}')` }}
        >
          {isOutOfStock ? (
            <div className="absolute inset-0 grid place-items-center bg-[#29281f]/45">
              <span className="bg-[#f7f5ef] px-3.5 py-2 text-[9px] font-semibold tracking-[1.4px] text-[#29281f] shadow-sm">
                OUT OF STOCK
              </span>
            </div>
          ) : (
            <span className="absolute left-3 top-3 bg-[#f7f5ef]/90 px-[9px] py-[7px] text-[7px] tracking-[0.85px]">
              {product.tag}
            </span>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            className="absolute right-3 top-2.5 z-10 grid size-[27px] place-items-center rounded-full border-0 bg-[#f7f5ef]/80 text-[17px] leading-none"
            aria-label={`Save ${product.name} to favorites`}
          >
            ♡
          </button>
          <span className="absolute bottom-3 left-3 z-10 text-[7px] tracking-[1px] text-white [text-shadow:0_1px_5px_#333]">
            {product.material}
          </span>
        </div>
        <div className={`flex justify-between gap-2 pt-[13px] ${isOutOfStock ? "opacity-60" : ""}`}>
          <div>
            <h3 className="mb-[5px] font-serif text-[14px] font-normal md:text-base">{product.name}</h3>
            <p className="m-0 text-[8px] text-[#827d73] md:text-[9px]">{product.description}</p>
          </div>
          <span className="whitespace-nowrap pt-0.5 text-[10px] md:text-[11px]">{formatPrice(product.price)}</span>
        </div>
      </Link>
    </article>
  );
}
