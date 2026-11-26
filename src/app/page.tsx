import { LandingNav } from "@/components/sections/landing/landing-nav";
import { LandingHero } from "@/components/sections/landing/landing-hero";
import { LandingNote } from "@/components/sections/landing/landing-note";

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#eeece3]">
      <LandingNav />
      <LandingHero />
      <LandingNote />
    </main>
  );
}
