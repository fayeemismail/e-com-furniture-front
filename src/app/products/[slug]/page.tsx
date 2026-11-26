import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ShopAnnouncement } from "@/components/sections/shop/shop-announcement";
import { ProductDetail } from "@/components/sections/product/product-detail";
import { fetchProductBySlug } from "@/lib/api";

export const dynamic = "force-dynamic";

type ProductPageProps = { params: Promise<{ slug: string }> };

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  const result = await fetchProductBySlug(slug);
  if (!result) notFound();

  return (
    <main>
      {/* <ShopAnnouncement /> */}
      <SiteHeader />
      <ProductDetail product={result.product} related={result.related} />
      <SiteFooter />
    </main>
  );
}
