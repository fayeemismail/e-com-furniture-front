import { brand, footerContent } from "@/data/site-content";
import { Logo } from "@/components/ui/logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#e3dfd6]">
      <div className="mx-auto flex h-[62px] w-[calc(100%-38px)] items-center justify-between text-[7px] tracking-[1px] text-[#77736b] md:h-[70px] md:w-[calc(100%-54px)] md:text-[8px] lg:w-[calc(100%-96px)]">
        <span>{brand.copyright}</span>
        <span className="hidden md:inline">{footerContent.tagline}</span>
        <Logo />
      </div>
    </footer>
  );
}
