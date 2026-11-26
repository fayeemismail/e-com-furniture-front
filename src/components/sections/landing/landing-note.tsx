import { landingContent } from "@/data/site-content";

export function LandingNote() {
  return (
    <section className="mx-auto flex min-h-[69px] w-[calc(100%-38px)] items-center justify-between border-t border-[#d5d1c6] md:h-[85px] md:w-[calc(100%-96px)]" id="story">
      <p className="text-[8px] tracking-[1.6px] md:text-[9px]">{landingContent.bottomTitle}</p>
      <p className="w-[160px] text-right font-serif text-xs italic text-[#737066] md:w-auto md:text-sm">{landingContent.bottomNote}</p>
    </section>
  );
}
