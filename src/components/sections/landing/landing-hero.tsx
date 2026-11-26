import Link from "next/link";
import { ArrowRight } from "@/components/ui/icons";
import { landingContent } from "@/data/site-content";

export function LandingHero() {
  const content = landingContent;
  return (
    <section className="mx-auto grid min-h-[610px] w-[calc(100%-38px)] grid-cols-1 items-center gap-[25px] py-8 md:w-[calc(100%-96px)] md:grid-cols-[0.82fr_1.18fr] md:gap-[5.5%] md:py-[23px] md:pb-10">
      <div className="md:pl-[6%] md:pt-6">
        <p className="mb-5 flex items-center gap-2.5 text-[9px] font-semibold tracking-[1.65px] md:mb-[27px]">
          <span className="inline-block w-[25px] border-t border-current opacity-55" />
          {content.eyebrow}
        </p>
        <h1 className="mb-4 font-serif text-[61px] font-normal leading-[0.94] tracking-[-3px] md:mb-[25px] md:text-[76px] md:tracking-[-5px] lg:text-[clamp(68px,7.1vw,105px)]">
          {content.headline}
          <br />
          <em>{content.headlineEmphasis}</em>
        </h1>
        <p className="mb-5 w-[min(100%,300px)] text-[11px] leading-[1.9] text-[#6d6a61] md:mb-[27px] md:w-[330px] md:text-xs">{content.intro}</p>
        <Link className="inline-flex w-[218px] shrink-0 items-center justify-between gap-[33px] bg-[#29281f] px-[19px] py-4 text-[11px] text-white transition hover:-translate-y-0.5 hover:bg-[#53664e]" href="/home">
          {content.button}
          <ArrowRight />
        </Link>
        <div className="mt-[62px] hidden w-[310px] justify-between border-t border-[#d2cfc4] pt-[13px] text-[9px] tracking-[0.4px] text-[#858278] md:flex">
          <span>{content.slideCount}</span>
          <span>{content.note}</span>
        </div>
      </div>
      <div className="relative min-h-[340px] h-[57vh] max-h-[500px] bg-cover bg-[center_54%] md:mr-0 md:h-[min(67vh,550px)] md:min-h-[450px]" style={{ backgroundImage: `url('${content.imageUrl}')` }} role="img" aria-label={content.imageAlt}>
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(27,25,19,0.35),transparent_30%,rgba(24,22,17,0.06))]" />
        <div className="absolute bottom-[22px] left-[23px] right-[23px] flex justify-between text-[8px] tracking-[1.3px] text-white">
          <span>{content.imageCaption}</span>
          <span>{content.imageIndex}</span>
        </div>
        <div className="absolute right-[-20px] top-[27px] flex size-[82px] rotate-[9deg] flex-col items-center justify-center rounded-full bg-[#f4f0e7] text-[7px] leading-[1.7] tracking-[1px] md:right-[-27px] md:top-[49px] md:size-[100px] md:text-[8px]">
          {content.badge.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>
        <div className="absolute left-5 top-[19px] text-[8px] tracking-[1.4px] text-white">{content.imageCredit}</div>
      </div>
    </section>
  );
}
