import Link from "next/link";
import { brand } from "@/data/site-content";

export function Logo() {
  return (
    <Link className="inline-flex items-center gap-2.5" href="/" aria-label={`${brand.name} home`}>
      <span className="font-serif text-[30px] leading-none tracking-[-2px]">H<span className="mx-[-2px] align-middle text-[15px]">&amp;</span>H</span>
      <span className="text-[9px] font-semibold tracking-[1.5px]">HEARTH <i className="text-[#9a8062] not-italic">&amp;</i> HAVEN</span>
    </Link>
  );
}
