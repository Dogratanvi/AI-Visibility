import { Hero } from "@/components/Hero";
import { WhatIsIt } from "@/components/WhatIsIt";
import { TechStack } from "@/components/TechStack";
import { RankingKeywords } from "@/components/RankingKeywords";
import { Competitors } from "@/components/Competitors";
import { ApiEcosystem } from "@/components/ApiEcosystem";
import { Benefits } from "@/components/Benefits";
import { CTA } from "@/components/CTA";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-white pb-20">
      {/* Dynamic Background Glow */}
      <div className="fixed inset-0 z-[-1] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/10 via-background to-background"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Hero />
        <WhatIsIt />
        <TechStack />
        <RankingKeywords />
        <Competitors />
        <ApiEcosystem />
        <Benefits />
        <CTA />
      </div>
    </main>
  );
}
