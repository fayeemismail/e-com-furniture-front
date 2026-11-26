"use client";

import { useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const TAG_OPTIONS = [
  { label: "All edits", value: "" },
  { label: "Bestseller", value: "BESTSELLER" },
  { label: "New Arrival", value: "NEW ARRIVAL" },
  { label: "Made to Order", value: "MADE TO ORDER" },
  { label: "Studio Favorite", value: "A STUDIO FAVORITE" },
  { label: "Small Batch", value: "SMALL BATCH" },
  { label: "Last Chance", value: "LAST CHANCE" },
];

const PRICE_OPTIONS = [
  { label: "All prices", value: "" },
  { label: "Under AED 500", value: "0-500" },
  { label: "AED 500 – AED 1,500", value: "500-1500" },
  { label: "Over AED 1,500", value: "1500-" },
];

const SORT_OPTIONS = [
  { label: "Featured", value: "featured" },
  { label: "Newest", value: "newest" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
];

type ListingControlsProps = {
  category?: string;
  search?: string;
  tag?: string;
  sort?: string;
  minPrice?: string;
  maxPrice?: string;
};

export function ListingControls({
  category,
  search,
  tag,
  sort = "featured",
  minPrice,
  maxPrice,
}: ListingControlsProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const currentPriceValue =
    minPrice || maxPrice ? `${minPrice ?? "0"}-${maxPrice ?? ""}` : "";

  function pushParams(overrides: Record<string, string | undefined>) {
    const next = new URLSearchParams();
    const merged: Record<string, string | undefined> = {
      category,
      search,
      tag,
      sort: sort !== "featured" ? sort : undefined,
      minPrice,
      maxPrice,
      ...overrides,
    };

    for (const [k, v] of Object.entries(merged)) {
      if (v && v.trim()) next.set(k, v.trim());
    }

    const qs = next.toString();
    startTransition(() => {
      router.push(qs ? `/shop?${qs}` : "/shop");
    });
  }

  function handlePriceChange(value: string) {
    if (!value) {
      pushParams({ minPrice: undefined, maxPrice: undefined });
      return;
    }
    const [min, max] = value.split("-");
    pushParams({
      minPrice: min || undefined,
      maxPrice: max || undefined,
    });
  }

  const hasActiveFilters = Boolean(search || tag || minPrice || maxPrice || (sort && sort !== "featured"));

  return (
    <section className="mx-auto mb-3 w-[calc(100%-38px)] border-y border-[#e6e2d9] py-2.5 md:w-[calc(100%-54px)] lg:w-[calc(100%-96px)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Filter by edit"
            value={tag ?? ""}
            onChange={(e) => pushParams({ tag: e.target.value || undefined })}
            className="border border-[#d4cfc5] bg-[#f7f5ef] px-3 py-2 text-[10px] text-[#29281f] outline-none focus:border-[#29281f]"
          >
            {TAG_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by price"
            value={currentPriceValue}
            onChange={(e) => handlePriceChange(e.target.value)}
            className="border border-[#d4cfc5] bg-[#f7f5ef] px-3 py-2 text-[10px] text-[#29281f] outline-none focus:border-[#29281f]"
          >
            {PRICE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          {hasActiveFilters && (
            <Link
              href={category ? `/shop?category=${category}` : "/shop"}
              className="text-[10px] text-[#77736b] underline hover:text-[#29281f]"
            >
              Reset
            </Link>
          )}
        </div>

        <select
          aria-label="Sort products"
          value={sort}
          onChange={(e) =>
            pushParams({ sort: e.target.value === "featured" ? undefined : e.target.value })
          }
          className="border border-[#d4cfc5] bg-[#f7f5ef] px-3 py-2 text-[10px] text-[#29281f] outline-none focus:border-[#29281f]"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              Sort: {opt.label}
            </option>
          ))}
        </select>
      </div>
      {isPending && (
        <p className="mt-2 text-[10px] text-[#77736b]">Updating...</p>
      )}
    </section>
  );
}
