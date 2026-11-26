import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { ArrowUpRight } from "@/components/ui/icons";
import { navigation } from "@/data/site-content";

export function LandingNav() {
  return (
    <header className="mx-auto flex h-[72px] w-[calc(100%-38px)] items-center justify-between md:h-[92px] md:w-[calc(100%-96px)]">
      <Logo />
      <nav className="hidden gap-[35px] text-[11px] text-[#66645e] md:flex" aria-label="Main navigation">
        {navigation.landing.map((item) => (
          <a href={item.href} key={item.label}>
            {item.label}
          </a>
        ))}
      </nav>
      <Link className="flex items-center gap-[9px] p-2 text-[0px] md:border-b md:border-[#c5c1b5] md:pb-2 md:text-[10px] md:[&_svg]:size-4" href="/home">
        {navigation.exploreLabel}
        <ArrowUpRight />
      </Link>
    </header>
  );
}
