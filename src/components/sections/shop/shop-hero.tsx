import Link from "next/link";
import { ArrowRight } from "@/components/ui/icons";
import { shopContent } from "@/data/site-content";

export function ShopHero() {
  const content = shopContent;
  return (
    <section className="mx-auto flex w-[calc(100%-38px)] flex-col gap-6 pb-[62px] pt-[30px] md:grid md:w-[calc(100%-96px)] md:grid-cols-[0.75fr_1.25fr] md:items-center md:gap-[6%] md:py-[45px] md:pb-[92px]">
      <div className="md:pl-[7%] md:pt-[15px]">
        <p className="mb-[18px] flex items-center gap-2.5 text-[9px] font-semibold tracking-[1.65px] md:mb-[23px]">
          <span className="inline-block w-[25px] border-t border-current opacity-55" />
          {content.heroEyebrow}
        </p>
        <h1 className="mb-[14px] font-serif text-[67px] font-normal leading-[0.94] tracking-[-2px] md:mb-[19px] md:text-[clamp(61px,6vw,84px)] md:tracking-[-3px]">
          {content.heroTitle}
          <br />
          <em>{content.heroEmphasis}</em>
        </h1>
        <p className="mb-[18px] w-[min(100%,300px)] text-[10px] leading-[1.85] text-[#757168] md:mb-6 md:w-[300px] md:text-[11px]">{content.heroDescription}</p>
        <Link href="/shop#bestsellers" className="inline-flex w-[218px] shrink-0 items-center justify-between gap-[33px] bg-[#29281f] px-[19px] py-4 text-[11px] text-white transition hover:-translate-y-0.5 hover:bg-[#53664e]">
          {content.heroButton}
          <ArrowRight />
        </Link>
        <div className="mt-[45px] hidden w-[300px] justify-between border-t border-[#ddd8cf] pt-3 text-[8px] tracking-[0.75px] text-[#847f74] md:flex">
          <span>{content.heroFoot}</span>
          <span>{content.heroFootNote}</span>
        </div>
      </div>
      <div className="relative h-[340px] bg-cover bg-[center_55%] md:h-[410px]" style={{ backgroundImage: `url('${content.heroImageUrl}')` }}>
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(22,20,16,0.2),transparent_32%)]" />
        <div className="absolute bottom-[18px] right-[18px] z-10 text-[8px] tracking-[1.2px] text-white">{content.heroImageLabel}</div>
        <div className="absolute bottom-[18px] left-[18px] z-10 text-[8px] tracking-[1.2px] text-white">{content.heroImageNumber}</div>
      </div>
    </section>
  );
}
