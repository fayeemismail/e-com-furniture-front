import { shopContent } from "@/data/site-content";

export function ClosingNote() {
  return (
    <section
      className="mx-auto flex min-h-[175px] w-[calc(100%-38px)] flex-col items-center justify-center gap-4 md:min-h-[250px] md:w-[calc(100%-96px)] md:flex-row md:justify-between"
      id="craft"
    >
      <span className="text-[7px] tracking-[1.1px] text-[#89847a] md:text-[8px]">
        {shopContent.closingEyebrow}
      </span>
      <p className="m-0 text-center font-serif text-[21px] leading-[1.55] md:text-[25px]">
        {shopContent.closingText}
        <br />
        <em>{shopContent.closingEmphasis}</em>
      </p>
      <span className="text-[7px] tracking-[1.1px] text-[#89847a] md:text-[8px]">
        {shopContent.closingFoot}
      </span>
    </section>
  );
}
