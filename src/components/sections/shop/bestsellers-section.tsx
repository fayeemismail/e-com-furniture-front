import Link from "next/link";
import { shopContent } from "@/data/site-content";
import { ProductCard } from "@/components/products/product-card";
import { ArrowUpRight } from "@/components/ui/icons";
import { fetchProducts } from "@/lib/api";

export async function BestsellersSection() {
  const { products } = await fetchProducts({ limit: 8 });

  return (
    <section className="bg-[#eeece4] py-[55px] md:py-[79px] md:pb-[95px]" id="bestsellers">
      <div className="mx-auto w-[calc(100%-38px)] md:w-[calc(100%-96px)]">
        <div className="mb-5 flex items-end justify-between md:mb-7">
          <div>
            <p className="mb-[11px] text-[7px] font-semibold tracking-[1.65px] text-[#89857c] md:text-[9px]">{shopContent.productEyebrow}</p>
            <h2 className="m-0 font-serif text-[30px] font-normal tracking-[-1.5px] md:text-[42px]">{shopContent.productTitle}</h2>
          </div>
          <Link href="/shop" className="flex items-center gap-[3px] border-b border-[#c8c2b8] pb-2 text-[8px] md:gap-2 md:text-[10px]">
            {shopContent.productLink}
            <ArrowUpRight />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-[10px] gap-y-[23px] md:grid-cols-4 md:gap-[15px]">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
