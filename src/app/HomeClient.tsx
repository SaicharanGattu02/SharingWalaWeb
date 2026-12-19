import { gallerySummary } from '@/lib/publicPlanner';
import {DestinationGallery} from '@/components/trip/DestinationGallery';
import React from 'react';
import type { PublicStats } from '@/lib/api';
import { HomeHero } from '@/components/home/HomeHero';
import { StatsStrip } from '@/components/home/StatsStrip';
import { RideModes } from '@/components/home/RideModes';
import { HowItWorksSteps } from '@/components/home/HowItWorksSteps';
import { SafetyBento } from '@/components/home/SafetyBento';
import { WhyChoose } from '@/components/home/WhyChoose';
import { TripPlannerTeaser } from '@/components/home/TripPlannerTeaser';
import { AppExtras } from '@/components/home/AppExtras';
import { CorridorExplorer } from '@/components/home/CorridorExplorer';
import { SavingsCalculator } from '@/components/home/SavingsCalculator';
import { HomeFaq, type HomeFaqItem } from '@/components/home/HomeFaq';
import { FinalCta } from '@/components/home/FinalCta';

/**
 * Home page composition: what it is → the two ride modes → how it works →
 * safety → why it beats the alternatives → real savings → questions → download.
 * Interactive parts are small client components under components/home.
 */
export async function HomeClient({ stats, faqs }: { stats: PublicStats | null; faqs: HomeFaqItem[] }) {
  return (
    <div className="home-story relative overflow-hidden bg-ink-950 text-slate-100">
      <HomeHero />
      <StatsStrip stats={stats} />
      <DestinationGallery data={await gallerySummary()} />
      <RideModes />
      <HowItWorksSteps />
      <SafetyBento />
      <WhyChoose />
      
      <TripPlannerTeaser />
      <AppExtras />
      <CorridorExplorer />
      <SavingsCalculator />
      <HomeFaq faqs={faqs} />
      <FinalCta />
    </div>
  );
}
