import Link from "next/link";
import { shopContent } from "@/data/site-content";
import { ArrowUpRight, ChevronRight } from "@/components/ui/icons";
import { fetchCategories } from "@/lib/api";

export async function CategorySection() {
  const categories = await fetchCategories();

  return (
    <section className="mx-auto w-[calc(100%-38px)] pb-[62px] md:w-[calc(100%-96px)] md:pb-[93px]" id="collections">
      <div className="mb-5 flex items-end justify-between md:mb-7">
        <div>
          <p className="mb-[11px] text-[7px] font-semibold tracking-[1.65px] text-[#89857c] md:text-[9px]">{shopContent.categoryEyebrow}</p>
          <h2 className="m-0 font-serif text-[30px] font-normal tracking-[-1.5px] md:text-[42px]">{shopContent.categoryTitle}</h2>
        </div>
        <Link href="/shop" className="flex items-center gap-[3px] border-b border-[#c8c2b8] pb-2 text-[8px] md:gap-2 md:text-[10px]">
          {shopContent.categoryLink}
          <ArrowUpRight />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-[9px] md:grid-cols-4 md:gap-[15px]">
        {categories.map((category, index) => (
          <Link
            href={`/shop?category=${category.slug}`}
            className="group relative flex h-[185px] flex-col justify-between overflow-hidden bg-cover bg-center p-[13px] text-white before:absolute before:inset-0 before:bg-[linear-gradient(180deg,rgba(25,23,18,0.12),rgba(25,23,18,0.56))] before:transition-opacity hover:before:opacity-75 md:h-[238px] md:p-[17px]"
            style={{ backgroundImage: `url('${category.image}')` }}
            key={category.slug}
          >
            <div className="relative text-[8px] tracking-[1px] opacity-85">
              {String(index + 1).padStart(2, "0")}
            </div>
            <div className="relative">
              <h3 className="mb-1 font-serif text-2xl font-normal md:text-[27px]">{category.name}</h3>
              <span className="flex items-center text-[9px] tracking-[0.6px] opacity-90">
                {category.count}
                <ChevronRight />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
