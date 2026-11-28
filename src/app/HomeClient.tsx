import React from 'react';
import type { PublicStats } from '@/lib/api';
import { HomeHero } from '@/components/home/HomeHero';
import { StatsStrip } from '@/components/home/StatsStrip';
import { CorridorExplorer } from '@/components/home/CorridorExplorer';
import { SavingsCalculator } from '@/components/home/SavingsCalculator';
import { SafetyBento } from '@/components/home/SafetyBento';
import { HowItWorksSteps } from '@/components/home/HowItWorksSteps';
import { HomeFaq, type HomeFaqItem } from '@/components/home/HomeFaq';
import { FinalCta } from '@/components/home/FinalCta';

/**
 * Home page composition. Interactive parts (hero animation, route explorer,
 * calculator, FAQ) are small client components under components/home.
 */
export function HomeClient({ stats, faqs }: { stats: PublicStats | null; faqs: HomeFaqItem[] }) {
  return (
    <div className="relative overflow-hidden bg-[#080C14] text-slate-100">
      <HomeHero />
      <StatsStrip stats={stats} />
      <SafetyBento />
      <CorridorExplorer />
      <SavingsCalculator />
      <HowItWorksSteps />
      <HomeFaq faqs={faqs} />
      <FinalCta />
    </div>
  );
}
