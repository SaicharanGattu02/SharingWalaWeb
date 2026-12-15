import React from 'react';
import { ArrowRight, CalendarDays, CloudSun, Map, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/motion/Reveal';

const POINTS = [
  { icon: Wallet, title: 'Budget per person', text: 'Travel, stay, food and activities, for your group size and stay type.' },
  { icon: Map, title: 'Route on a map', text: 'See how far it is from your city and every way to get there.' },
  { icon: CalendarDays, title: 'Day-by-day plan', text: 'What to see, where to eat and local tips for each day.' },
  { icon: CloudSun, title: 'Live weather', text: 'Current conditions and the next few days before you go.' },
];

/** Homepage pointer to the trip planner (real data, same as the app). */
export function TripPlannerTeaser() {
  return (
    <section aria-labelledby="planner-title" className="section relative border-t border-white/[0.06]">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <Reveal y={8}>
            <p className="eyebrow mb-4">Your trip, your numbers</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="planner-title" className="text-balance font-display text-3xl font-bold leading-[1.1] text-white sm:text-4xl lg:text-5xl">
              Build a trip that fits your budget.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-slate-400 sm:text-lg">
              Compare destinations, adjust your daily spend and build an itinerary. Save a draft on this device or download a copy.
              Join a verified group going there in the app.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-8">
              <Button href="/trip-planner" size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
                Open the trip planner
              </Button>
            </div>
          </Reveal>
        </div>

        <StaggerGroup className="grid gap-4 sm:grid-cols-2">
          {POINTS.map(({ icon: Icon, title, text }) => (
            <StaggerItem key={title}>
              <div className="h-full rounded-2xl border border-white/[0.08] bg-ink-850 p-6 shadow-card">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-gold-500/10 text-brand-gold-400 ring-1 ring-inset ring-brand-gold-500/15">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{text}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
