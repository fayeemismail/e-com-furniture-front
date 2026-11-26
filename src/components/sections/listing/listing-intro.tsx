import Link from "next/link";
import { listingContent } from "@/data/site-content";
import type { Category } from "@/types/catalog";

export function ListingIntro({
  selectedCategory,
  searchQuery,
  categories,
}: {
  selectedCategory?: string;
  searchQuery?: string;
  categories: Category[];
}) {
  const activeCategory = categories.find((category) => category.slug === selectedCategory);

  return (
    <section className="mx-auto w-[calc(100%-38px)] pb-3 pt-6 md:w-[calc(100%-54px)] md:pb-4 md:pt-8 lg:w-[calc(100%-96px)] lg:pt-9">
      <p className="flex items-center gap-2.5 text-[9px] font-semibold tracking-[1.65px] text-[#89857c]">
        <span className="inline-block w-[25px] border-t border-current opacity-55" />
        {listingContent.eyebrow}
      </p>
      <h1 className="my-1.5 font-serif text-[40px] font-normal leading-[1.05] tracking-[-2px] md:text-[48px] lg:text-[clamp(40px,4.5vw,56px)]">
        {searchQuery ? `Results for "${searchQuery}"` : (activeCategory?.name ?? listingContent.title)}
      </h1>
      <p className="m-0 text-xs text-[#77736b]">{listingContent.description}</p>
      <nav className="mt-4 flex flex-wrap gap-[7px] md:mt-5 md:gap-2" aria-label={listingContent.allCategories}>
        <Link className={`border px-[11px] py-[9px] text-[9px] text-[#6c685f] transition hover:border-[#29281f] hover:bg-[#29281f] hover:text-white md:px-[15px] md:text-[10px] ${!selectedCategory ? "border-[#29281f] bg-[#29281f] text-white" : "border-[#d9d4c9]"}`} href="/shop">
          {listingContent.allCategories}
        </Link>
        {categories.map((category) => (
          <Link
            className={`border px-[11px] py-[9px] text-[9px] text-[#6c685f] transition hover:border-[#29281f] hover:bg-[#29281f] hover:text-white md:px-[15px] md:text-[10px] ${selectedCategory === category.slug ? "border-[#29281f] bg-[#29281f] text-white" : "border-[#d9d4c9]"}`}
            href={`/shop?category=${category.slug}`}
            key={category.slug}
          >
            {category.name}
          </Link>
        ))}
      </nav>
    </section>
  );
}
