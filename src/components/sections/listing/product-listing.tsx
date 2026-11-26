import Link from "next/link";
import { ProductCard } from "@/components/products/product-card";
import type { PaginationMeta, Product } from "@/types/catalog";
import { listingContent } from "@/data/site-content";

type ProductListingProps = {
  products: Product[];
  pagination?: PaginationMeta;
  queryParams?: Record<string, string | undefined>;
};

function buildPageHref(page: number, queryParams?: Record<string, string | undefined>): string {
  const params = new URLSearchParams();
  if (queryParams) {
    for (const [key, value] of Object.entries(queryParams)) {
      if (value && key !== "page") params.set(key, value);
    }
  }
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return qs ? `/shop?${qs}` : "/shop";
}

export function ProductListing({ products, pagination, queryParams }: ProductListingProps) {
  const totalCount = pagination?.total ?? products.length;
  const currentPage = pagination?.page ?? 1;
  const totalPages = pagination?.totalPages ?? 1;

  return (
    <section className="mx-auto w-[calc(100%-38px)] pb-[60px] md:w-[calc(100%-54px)] md:pb-[75px] lg:w-[calc(100%-96px)] lg:pb-[90px]">
      <p className="mb-3 text-[10px] text-[#77736b]">
        {totalCount} {listingContent.resultLabel}
      </p>

      {products.length === 0 ? (
        <div className="border border-[#e6e2d9] py-16 text-center">
          <p className="mb-4 text-xs text-[#77736b]">No pieces matched your filters.</p>
          <Link href="/shop" className="inline-block border border-[#29281f] px-5 py-2.5 text-[10px] hover:bg-[#29281f] hover:text-white">
            View all furniture
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-[10px] gap-y-[23px] md:grid-cols-3 md:gap-[15px] lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <nav className="mt-12 flex items-center justify-center gap-2" aria-label="Pagination">
          {pagination?.hasPrevPage ? (
            <Link
              href={buildPageHref(currentPage - 1, queryParams)}
              className="border border-[#d9d4c9] px-3.5 py-2 text-[10px] text-[#29281f] hover:border-[#29281f]"
            >
              Previous
            </Link>
          ) : (
            <span className="border border-[#e6e2d9] px-3.5 py-2 text-[10px] text-[#b5b0a6]">
              Previous
            </span>
          )}

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
            <Link
              key={pageNum}
              href={buildPageHref(pageNum, queryParams)}
              className={`border px-3.5 py-2 text-[10px] transition ${
                pageNum === currentPage
                  ? "border-[#29281f] bg-[#29281f] text-white"
                  : "border-[#d9d4c9] text-[#6c685f] hover:border-[#29281f]"
              }`}
            >
              {pageNum}
            </Link>
          ))}

          {pagination?.hasNextPage ? (
            <Link
              href={buildPageHref(currentPage + 1, queryParams)}
              className="border border-[#d9d4c9] px-3.5 py-2 text-[10px] text-[#29281f] hover:border-[#29281f]"
            >
              Next
            </Link>
          ) : (
            <span className="border border-[#e6e2d9] px-3.5 py-2 text-[10px] text-[#b5b0a6]">
              Next
            </span>
          )}
        </nav>
      )}
    </section>
  );
}
