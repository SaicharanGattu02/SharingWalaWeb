'use client';

import React, { useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Accordion } from '@/components/ui/Accordion';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Search, ArrowRight } from 'lucide-react';

export function FaqClient() {
  const [searchQuery, setSearchQuery] = useState('');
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
        'Route Match Percentage indicates how closely a host&apos;s departure trajectory overlaps with your pickup and drop-off points. Higher percentages (e.g. 95%+) mean minimal detours and faster transit.',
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

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory =
      selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesSearch =
      faq.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      <PageHeader
        badge="Frequently Asked Questions"
        title="Everything You Need to Know"
        description="Clear, transparent answers about carpooling regulations, driver KYC verification, Shake SOS safety, and daily cost splitting."
        breadcrumbs={[{ label: 'FAQ' }]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12">
        {/* Search Bar */}
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search questions (e.g., 'KYC', 'Shake SOS', 'Fuel cost', 'Women-only')..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-brand-dark-card border border-brand-dark-border text-white text-sm focus:outline-none focus:border-brand-gold-500 transition-colors shadow-lg"
          />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-brand-gold-500 text-slate-950 font-extrabold shadow-md'
                  : 'bg-brand-dark-card text-slate-400 border border-brand-dark-border hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQ Accordion List */}
        {filteredFaqs.length > 0 ? (
          <Accordion
            items={filteredFaqs.map((f) => ({
              id: f.id,
              title: f.title,
              content: f.content,
            }))}
            allowMultiple
          />
        ) : (
          <div className="text-center py-12 text-slate-400 space-y-3">
            <p className="text-base font-semibold">
              No matching questions found for &quot;{searchQuery}&quot;.
            </p>
            <p className="text-xs">
              Try searching a different keyword or contact our support team.
            </p>
          </div>
        )}

        {/* Contact CTA */}
        <div className="bg-brand-dark-card border border-brand-dark-border p-8 rounded-2xl text-center space-y-4">
          <h3 className="text-xl font-bold text-white">Still Have Questions?</h3>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            Our support desk is happy to answer any questions regarding driver
            approval, safety, or routes.
          </p>
          <Button href="/contact" variant="primary" size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
            Contact Support Desk
          </Button>
        </div>
      </div>
    </div>
  );
}

