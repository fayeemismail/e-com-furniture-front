import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ShopAnnouncement } from "@/components/sections/shop/shop-announcement";
import { ListingIntro } from "@/components/sections/listing/listing-intro";
import { ListingControls } from "@/components/sections/listing/listing-controls";
import { ProductListing } from "@/components/sections/listing/product-listing";
import { fetchCategories, fetchProducts } from "@/lib/api";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 12;

type ShopPageProps = {
  searchParams: Promise<{
    category?: string;
    search?: string;
    tag?: string;
    sort?: string;
    minPrice?: string;
    maxPrice?: string;
    page?: string;
  }>;
};

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const { category, search, tag, sort, minPrice, maxPrice, page } = await searchParams;
  const currentPage = Math.max(1, Number.parseInt(page ?? "1", 10) || 1);

  const [categories, productResult] = await Promise.all([
    fetchCategories(),
    fetchProducts({
      category,
      search,
      tag,
      sort,
      minPrice,
      maxPrice,
      page: currentPage,
      limit: PAGE_SIZE,
    }),
  ]);

  return (
    <main>
      {/* <ShopAnnouncement /> */}
      <SiteHeader />
      <ListingIntro selectedCategory={category} searchQuery={search} categories={categories} />
      <ListingControls
        category={category}
        search={search}
        tag={tag}
        sort={sort}
        minPrice={minPrice}
        maxPrice={maxPrice}
      />
      <ProductListing
        products={productResult.products}
        pagination={productResult.pagination}
        queryParams={{ category, search, tag, sort, minPrice, maxPrice }}
      />
      <SiteFooter />
    </main>
  );
}
