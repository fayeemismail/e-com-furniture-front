import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ShopAnnouncement } from "@/components/sections/shop/shop-announcement";
import { ShopHero } from "@/components/sections/shop/shop-hero";
import { CategorySection } from "@/components/sections/shop/category-section";
import { BestsellersSection } from "@/components/sections/shop/bestsellers-section";
import { ClosingNote } from "@/components/sections/shop/closing-note";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <main>
      <ShopAnnouncement />
      <SiteHeader />
      <ShopHero />
      <CategorySection />
      <BestsellersSection />
      <ClosingNote />
      <SiteFooter />
    </main>
  );
}
