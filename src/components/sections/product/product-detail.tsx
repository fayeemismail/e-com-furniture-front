"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Product } from "@/types/catalog";
import { formatPrice } from "@/data/catalog";
import { productContent } from "@/data/site-content";
import { ProductCard } from "@/components/products/product-card";
import { useStore } from "@/context/store-context";

export function ProductDetail({
  product,
  related = [],
}: {
  product: Product;
  related?: Product[];
}) {
  const router = useRouter();
  const { user, addToCart } = useStore();
  const [selectedColor, setSelectedColor] = useState(product.colors[0] ?? "");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const isOutOfStock = product.stock !== undefined && product.stock <= 0;
  const isLowStock = product.stock !== undefined && product.stock > 0 && product.stock <= 3;

  async function handleAddToBag() {
    if (!user) {
      router.push(`/login?redirect=${encodeURIComponent(`/products/${product.slug}`)}`);
      return;
    }

    setSubmitting(true);
    setFeedback(null);
    try {
      await addToCart(product.id, selectedColor, 1);
      setFeedback("Added to your bag");
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : "Could not add to bag");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <section className="mx-auto flex w-[calc(100%-38px)] flex-col gap-[26px] pb-[55px] pt-[23px] md:w-[calc(100%-54px)] md:pb-[70px] md:pt-[35px] lg:grid lg:w-[calc(100%-96px)] lg:grid-cols-[1.1fr_0.9fr] lg:gap-[7%] lg:pb-[88px] lg:pt-[46px]">
        <div
          className="min-h-[370px] bg-[#e5e0d6] bg-cover bg-center lg:min-h-[550px]"
          style={{ backgroundImage: `url('${product.image}')` }}
          aria-label={product.name}
          role="img"
        />
        <div className="lg:pr-[4%] lg:pt-[10px]">
          <Link className="mb-6 inline-block text-[10px] text-[#77736b] hover:text-[#29281f] lg:mb-[35px]" href="/shop">
            {productContent.backLabel}
          </Link>
          <p className="mb-3 text-[8px] tracking-[1.65px] text-[#89857c]">{product.material}</p>
          <h1 className="mb-[13px] mt-0 font-serif text-[45px] font-normal leading-[1.05] tracking-[-2px] md:text-[52px] lg:text-[clamp(42px,4vw,59px)]">{product.name}</h1>
          <p className="mb-[22px] text-sm">{formatPrice(product.price)}</p>
          <p className="mb-[29px] w-[min(100%,440px)] text-xs leading-[1.9] text-[#77736b]">{product.detail}</p>
          <h2 className="mb-3 text-[11px] font-medium">{productContent.colorHeading}</h2>
          <div className="mb-6 flex flex-wrap gap-2">
            {product.colors.map((color) => {
              const active = selectedColor === color;
              return (
                <button
                  className={`border px-3 py-[9px] text-[9px] transition ${
                    active
                      ? "border-[#29281f] bg-[#29281f] text-white"
                      : "border-[#d4cfc5] bg-transparent hover:border-[#29281f]"
                  }`}
                  type="button"
                  key={color}
                  onClick={() => setSelectedColor(color)}
                >
                  {color}
                </button>
              );
            })}
          </div>
          <button
            className="inline-flex w-full items-center justify-between gap-[33px] border-0 bg-[#29281f] px-[19px] py-4 text-[11px] text-white hover:bg-[#53664e] disabled:cursor-not-allowed disabled:bg-[#9b968d]"
            type="button"
            disabled={submitting || isOutOfStock}
            onClick={handleAddToBag}
          >
            {isOutOfStock ? "Out of stock" : submitting ? "Adding..." : productContent.addToBag}
            <span>{formatPrice(product.price)}</span>
          </button>
          {isLowStock && (
            <p className="mt-2 text-center text-[10px] text-[#9b3b2e]">
              Only {product.stock} left in stock
            </p>
          )}
          {feedback && (
            <p className="mt-2 text-center text-[10px] text-[#53664e]">{feedback}</p>
          )}
          <p className="border-b border-[#ded9d0] py-[13px] pb-5 text-center text-[9px] text-[#77736b]">{productContent.shippingNote}</p>
          <div>
            <details className="border-b border-[#ded9d0] py-[15px]" open>
              <summary className="flex cursor-pointer list-none justify-between text-[10px] after:content-['+'] open:after:content-['−']">{productContent.detailsHeading}</summary>
              <p className="text-[10px] leading-[1.7] text-[#77736b]">{product.detail}</p>
            </details>
            <details className="border-b border-[#ded9d0] py-[15px]">
              <summary className="flex cursor-pointer list-none justify-between text-[10px] after:content-['+'] open:after:content-['−']">{productContent.dimensionsHeading}</summary>
              <p className="text-[10px] leading-[1.7] text-[#77736b]">{product.dimensions}</p>
            </details>
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="bg-[#eeece4] py-[55px] pt-[65px] md:pb-[95px]">
          <div className="mx-auto w-[calc(100%-38px)] md:w-[calc(100%-54px)] lg:w-[calc(100%-96px)]">
            <div className="mb-5 flex items-end justify-between md:mb-7">
              <div>
                <p className="mb-[11px] text-[7px] font-semibold tracking-[1.65px] text-[#89857c] md:text-[9px]">{productContent.relatedEyebrow}</p>
                <h2 className="m-0 font-serif text-[30px] font-normal tracking-[-1.5px] md:text-[42px]">{productContent.relatedTitle}</h2>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-x-[10px] gap-y-[23px] md:grid-cols-3 md:gap-[15px]">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
