'use client';

import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, X, ArrowRight, MessageCircleQuestion } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/motion/Reveal';
import { FaqAccordion } from '@/components/sections/ed-FaqAccordion';
import { cn } from '@/lib/utils';

export function FaqClient() {
  const params = useSearchParams();
  // /faq?q=... (used by the Help Center links) pre-fills the search.
  const [searchQuery, setSearchQuery] = useState(params.get('q') ?? '');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const faqs = [
    {
      id: 'g-1',
      category: 'General',
      title: 'What is SharingWala (Share2Go)?',
      content:
        'SharingWala is a peer-to-peer workplace carpooling and bikepooling technology platform. It connects verified working professionals traveling along identical routes to share empty seats, split direct fuel and toll costs, and reduce single-occupancy vehicle traffic.',
    },
    {
      id: 'g-2',
      category: 'General',
      title: 'Is carpooling legal in India?',
      content:
        'Yes. Non-commercial, peer-to-peer carpooling is entirely legal. SharingWala operates strictly as a cost-sharing community where hosts and riders share actual vehicle operating expenses without commercial taxi profits or surge tariffs.',
    },
    {
      id: 'a-1',
      category: 'Account & Login',
      title: 'How do I register an account?',
      content:
        'You register using your 10-digit mobile number and receive a secure 6-digit OTP via SMS. After quick verification, you can complete your profile with your company email and preferred commute times.',
    },
    {
      id: 'a-2',
      category: 'Account & Login',
      title: 'Can I switch between passenger and driver roles?',
      content:
        'Yes! You can toggle between Passenger mode (Find Rides) and Host mode (Offer Ride) anytime directly from the top bar or profile tab with a single tap.',
    },
    {
      id: 'k-1',
      category: 'Driver KYC',
      title: 'What documents are required to become a verified host?',
      content:
        'To host rides, you must upload: 1) A clear photo of your valid Government Driving License (DL), 2) Vehicle Registration Certificate (RC), and 3) A clean profile photo. Our administrative compliance team manually reviews these before awarding the Gold Verified Badge.',
    },
    {
      id: 'k-2',
      category: 'Driver KYC',
      title: 'How long does KYC document review take?',
      content:
        'Most KYC submissions are thoroughly reviewed and processed within 2 to 4 business hours during working days.',
    },
    {
      id: 'r-1',
      category: 'Rides & Pricing',
      title: 'How is the seat price or fuel contribution determined?',
      content:
        'The app calculates fair, direct fuel cost-sharing based on the total route kilometers, vehicle mileage category, and toll expenses. Hosts cannot charge arbitrary commercial taxi rates.',
    },
    {
      id: 'r-2',
      category: 'Rides & Pricing',
      title: 'What does Route Match Percentage mean?',
      content:
        'Route Match Percentage indicates how closely a host’s departure trajectory overlaps with your pickup and drop-off points. Higher percentages (e.g. 95%+) mean minimal detours and faster transit.',
    },
    {
      id: 's-1',
      category: 'Safety & SOS',
      title: 'How does the hardware Shake SOS work?',
      content:
        'Using your smartphone accelerometer sensors, the app listens for rapid, vigorous physical shakes during any active commute. When triggered, it immediately broadcasts your real-time GPS coordinates and emergency SMS notifications to your 5 registered trusted contacts.',
    },
    {
      id: 's-2',
      category: 'Safety & SOS',
      title: 'What is the Women-Only commute filter?',
      content:
        'Our Women-Only toggle lets female drivers and female commuters restrict search results and ride visibility exclusively to other verified women, ensuring complete comfort and safety.',
    },
    {
      id: 'p-1',
      category: 'Privacy & Calls',
      title: 'Will other passengers see my mobile phone number?',
      content:
        'No. You can chat and call directly inside the app to coordinate pickups without ever revealing your personal phone number.',
    },
  ];

  const categories = ['All', 'General', 'Account & Login', 'Driver KYC', 'Rides & Pricing', 'Safety & SOS', 'Privacy & Calls'];

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return faqs.filter((faq) => {
      const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
      const matchesSearch = !q || faq.title.toLowerCase().includes(q) || faq.content.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
    // faqs is static content defined above.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, selectedCategory]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
  };

  return (
    <div>
      <PageHeader
        badge="FAQ"
        title="Questions? We've got answers"
        description="Clear answers about carpooling rules, driver verification, Shake-to-SOS safety and fair cost-sharing."
        breadcrumbs={[{ label: 'FAQ' }]}
      />

      <section className="section">
        <div className="mx-auto max-w-3xl space-y-8 px-4 sm:px-6">
          <Reveal>
            <label htmlFor="faq-search" className="sr-only">
              Search questions
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" aria-hidden="true" />
              <input
                id="faq-search"
                type="search"
                inputMode="search"
                autoComplete="off"
                placeholder="Search — try “KYC”, “SOS” or “fuel cost”"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="min-h-[56px] w-full rounded-2xl border border-white/10 bg-brand-dark-card/80 pl-12 pr-12 text-base text-white shadow-card placeholder:text-slate-500 transition-colors focus:border-brand-gold-500/70 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-xl text-slate-400 hover:bg-white/[0.06] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0" role="group" aria-label="Filter by topic">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={selectedCategory === cat}
                  className={cn(
                    'min-h-[40px] flex-shrink-0 rounded-full px-4 text-sm font-semibold transition-all duration-300',
                    selectedCategory === cat
                      ? 'bg-brand-gold-500 text-slate-950 shadow-glow-gold'
                      : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Reveal>

          <p className="text-sm text-slate-500" aria-live="polite">
            {filteredFaqs.length === 1 ? '1 answer' : `${filteredFaqs.length} answers`}
            {searchQuery.trim() ? ` for “${searchQuery.trim()}”` : ''}
          </p>

          {filteredFaqs.length > 0 ? (
            <FaqAccordion
              key={`${selectedCategory}-${searchQuery}`}
              items={filteredFaqs}
              highlight={searchQuery}
            />
          ) : (
            <div className="rounded-3xl border border-dashed border-white/15 px-6 py-14 text-center">
              <MessageCircleQuestion className="mx-auto h-10 w-10 text-slate-600" />
              <p className="mt-4 font-display text-lg font-bold text-white">No answers match that yet</p>
              <p className="mx-auto mt-2 max-w-sm text-sm text-slate-400">
                Try a different word, browse all topics, or ask our support team directly.
              </p>
              <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button variant="secondary" onClick={resetFilters}>
                  Show all questions
                </Button>
                <Button href="/contact" rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Ask support
                </Button>
              </div>
            </div>
          )}

          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-brand-gold-500/10 to-brand-dark-card p-8 text-center">
              <h2 className="font-display text-2xl font-extrabold text-white">Still have a question?</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
                Our support team helps with verification, safety, rides and your account.
              </p>
              <Button href="/contact" className="mt-6" rightIcon={<ArrowRight className="h-4 w-4" />}>
                Contact support
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
