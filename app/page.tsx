"use client";

import { NavBar } from "@/components/sections/NavBar";
import { Hero } from "@/components/sections/Hero";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { Challenges } from "@/components/sections/Challenges";
import { Solution } from "@/components/sections/Solution";
import { Features } from "@/components/sections/Features";
import { Demo } from "@/components/sections/Demo";
import { Benefits } from "@/components/sections/Benefits";
import { Process } from "@/components/sections/Process";
import { Stats } from "@/components/sections/Stats";
import { Security } from "@/components/sections/Security";
import { Testimonials } from "@/components/sections/Testimonials";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/sections/Footer";
import { useAnimeScroll } from "@/hooks/use-anime-scroll";

export default function Home() {
  useAnimeScroll();

  return (
    <main className="relative bg-black">
      <NavBar />
      <Hero />
      <TrustedBy />
      <Challenges />
      <Solution />
      <Features />
      <Demo />
      <Benefits />
      <Process />
      <Stats />
      <Security />
      <Testimonials />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
