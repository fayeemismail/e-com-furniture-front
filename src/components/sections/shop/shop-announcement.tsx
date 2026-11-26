import { shopContent } from "@/data/site-content";
import { SparkleIcon } from "@/components/ui/icons";

export function ShopAnnouncement() {
  return (
    <div className="flex h-[29px] items-center justify-center gap-2.5 bg-[#4e5c47] text-[8px] tracking-[0.35px] text-[#f6f4ee] md:h-[31px] md:text-[9px]">
      {shopContent.announcement}
      <span className="text-[#cbb891]">
        <SparkleIcon />
      </span>
    </div>
  );
}
