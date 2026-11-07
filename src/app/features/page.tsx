import React from 'react';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  Car,
  Bike,
  ShieldCheck,
  CheckCircle2,
  PhoneCall,
  Activity,
  Calendar,
  Compass,
  Users,
  Lock,
  MapPin,
  Clock,
  Sparkles,
  Smartphone,
  ArrowRight,
  Coffee,
  Laptop,
  Dumbbell,
  Music,
  Dice5,
  Utensils,
  Building2,
  ShieldAlert,
  Check,
} from 'lucide-react';

import { SITE_CONFIG } from '@/lib/constants';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Features & Safety | Advanced Carpool & Bikepool Capabilities',
  description:
    'Explore commuter features inside SharingWala: Hardware Shake SOS protection, 100% Admin KYC verification, in-app calling, and Women-Only commute filters.',
  alternates: {
    canonical: '/features',
  },
  keywords: [
    'carpool features',
    'Shake SOS safety sensor',
    'admin KYC verification carpool',
    'in-app calling',
    'women only carpool filter',
    'real time route matching',
    'bikepool features',
  ],
  openGraph: {
    title: `Platform Features & Safety Innovation | ${SITE_CONFIG.name}`,
    description:
      'Purpose-built features: Shake SOS, 100% KYC verification, in-app calling, and GPS route matching.',
    url: `https://${SITE_CONFIG.domain}/features`,
    siteName: SITE_CONFIG.name,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Features and Safety - SharingWala' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Features & Safety Innovation | ${SITE_CONFIG.name}`,
    description: 'Hardware Shake SOS, verified commuter KYC, and in-app privacy calling.',
    images: ['/twitter-image'],
  },
};

const breadcrumbsData = [
  { name: 'Home', url: '/' },
  { name: 'Features & Safety', url: '/features' },
];

export default function FeaturesPage() {
  return (
    <div>
      <JsonLd type="Breadcrumbs" data={breadcrumbsData} />
      <PageHeader
        badge="Platform Capabilities"
        title="Engineered for Safety, Savings & Trust"
        description="Every feature in the SharingWala mobile app is purpose-built to solve real daily commuter challenges—from privacy protection to hardware emergency triggers."
        breadcrumbs={[{ label: 'Features' }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-24">
        {/* Feature 1: Dual Commute Modes */}
        <section id="modes" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <Badge variant="emerald">Commute Modes</Badge>
            <h2 className="text-3xl font-black text-white tracking-tight">
              Carpool & Bikepool in One App
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Whether you travel in an air-conditioned carpool or choose the
              agility of a two-wheeler bikepool to beat narrow street gridlock,
              SharingWala gives you total flexibility.
            </p>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-carpool-emerald" />
                <span>
                  <strong>Carpooling:</strong> 3-4 seats, AC comfort, luggage
                  room, vehicle model display.
                </span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-bikepool-sapphire" />
                <span>
                  <strong>Bikepooling:</strong> 1 pillion seat, faster transit,
                  budget-friendly ₹30–₹70 fares.
                </span>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-6">
            <div className="bg-brand-dark-card border border-brand-dark-border p-6 rounded-2xl space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <Car className="w-5 h-5 text-brand-carpool-emerald" />
                  <span className="font-bold text-white text-sm">
                    Vikranth&apos;s Carpool
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-brand-gold-500" />
                </div>
                <span className="text-brand-carpool-emerald font-black text-base">
                  ₹550 /seat
                </span>
              </div>
              <div className="text-xs text-slate-400 space-y-1">
                <div>Pickup: Vasavi Sky City ➔ Drop: Nizamabad</div>
                <div>Vehicle: Maruti Eeco • 3/4 Seats Left</div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature 2: Shake SOS Safety Shield */}
        <section id="safety" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 lg:order-2 space-y-5">
            <Badge variant="gold">Hardware Safety Sensor</Badge>
            <h2 className="text-3xl font-black text-white tracking-tight">
              Shake-to-SOS Emergency Trigger
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Your safety is our foundational priority. The SharingWala mobile
              application constantly monitors device accelerometer dynamics
              via background sensors.
            </p>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-red-400" />
                <span>
                  Vigorous physical shake immediately triggers high-priority SOS.
                </span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-red-400" />
                <span>
                  Sends emergency SMS with live GPS link to up to 5 trusted
                  contacts.
                </span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-red-400" />
                <span>One-tap connection to local police and emergency helplines.</span>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-6 lg:order-1">
            <div className="bg-red-950/20 border border-red-500/30 p-8 rounded-2xl text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-red-500/20 border border-red-500/40 flex items-center justify-center text-red-400 mx-auto animate-pulse">
                <Activity className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black text-white">
                Shake Detection Active
              </h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Real-time accelerometer listener running securely during every
                active trip.
              </p>
            </div>
          </div>
        </section>

        {/* Feature 3: In-App Calls & Communication Privacy */}
        <section id="communication" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <Badge variant="sapphire">Zero Number Exposure</Badge>
            <h2 className="text-3xl font-black text-white tracking-tight">
              In-App Chat & Calling
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Never worry about sharing your personal phone number.
              Coordinate pickups by calling or texting directly inside the app.
            </p>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-bikepool-sapphire" />
                <span>Free in-app calling directly to your ride host or co-riders.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-bikepool-sapphire" />
                <span>Instant in-app chat for quick pickup coordination.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-bikepool-sapphire" />
                <span>Your private phone number stays 100% confidential.</span>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-6">
            <div className="bg-brand-dark-card border border-brand-dark-border p-6 rounded-2xl space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-gold-500/20 text-brand-gold-400 flex items-center justify-center font-bold">
                    V
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Vikranth</div>
                    <div className="text-xs text-emerald-400 font-semibold">
                      Online • Trip Captain
                    </div>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-brand-bikepool/20 flex items-center justify-center text-brand-bikepool-sapphire">
                  <PhoneCall className="w-4 h-4" />
                </div>
              </div>
              <div className="bg-brand-dark-surface p-3 rounded-lg text-xs text-slate-300">
                &quot;I am near Ameerpet pillar 1045, white Honda Activa.&quot;
              </div>
            </div>
          </div>
        </section>

        {/* Feature 4: Stranger Meetups & City Hangouts */}
        <section className="space-y-8 pt-8 border-t border-white/5">
          <div className="max-w-3xl space-y-3">
            <Badge variant="gold">City Hangouts & Networking</Badge>
            <h2 className="text-3xl font-black text-white tracking-tight">
              Stranger Meetups: Connect Beyond the Daily Commute
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              SharingWala doesn’t stop when the workday ends. Verified members can organize or join local meetups in their neighborhood: weekend coffee conversations, turf badminton doubles, AI developer chats, board game evenings, and night food walks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card hoverEffect className="space-y-3">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                <Coffee className="w-5 h-5" />
                <span>Coffee & Cafes</span>
              </div>
              <h4 className="text-base font-bold text-white">Cafe Hangouts & Casual Chats</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Meet fellow professionals at local specialty cafes like Roastery, Third Wave, or Starbucks for weekend morning brews and relaxed conversations.
              </p>
            </Card>

            <Card hoverEffect className="space-y-3">
              <div className="flex items-center gap-2 text-sky-400 font-bold text-sm">
                <Laptop className="w-5 h-5" />
                <span>Tech & Startup</span>
              </div>
              <h4 className="text-base font-bold text-white">Founder & Developer Circles</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Connect with engineers, product designers, and founders near T-Hub and Knowledge City to demo MVPs and exchange industry insights.
              </p>
            </Card>

            <Card hoverEffect className="space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <Dumbbell className="w-5 h-5" />
                <span>Sports & Fitness</span>
              </div>
              <h4 className="text-base font-bold text-white">Turf Cricket & Badminton</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Find players for weekend badminton doubles, morning cycling groups along Outer Ring Road, or box cricket matches with court expenses split equally.
              </p>
            </Card>
          </div>
        </section>

        {/* Feature 5: Admin Supervision, Verification & Fare Guardrails */}
        <section className="bg-brand-dark-card border border-brand-dark-border rounded-3xl p-8 sm:p-12 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <Badge variant="verified">Administrative Governance</Badge>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Backend Admin Portal: Strict Verification & Fare Guardrails
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Behind every ride and meetup, the SharingWala Admin Portal actively protects our community. Every host document is verified by human compliance staff, while strict per-kilometer price ceilings prevent commercial surge pricing and profiteering.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300 font-semibold">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Manual Driver License & RC Audits</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Capped Fuel Splitting per Kilometer</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>24/7 SOS Incident Dispatch Center</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Zero Commercial Surge Margins</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-950/80 p-6 rounded-2xl border border-brand-gold-500/20 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs">
                <span className="font-bold text-white flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-brand-gold-500" />
                  Admin Compliance Desk
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                  Active 24/7
                </span>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="p-3 rounded-xl bg-white/5 flex items-center justify-between">
                  <span className="text-slate-400">KYC Review Turnaround:</span>
                  <span className="font-bold text-white">&lt; 2-4 Hours</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 flex items-center justify-between">
                  <span className="text-slate-400">Fare Guardrail Formula:</span>
                  <span className="font-bold text-brand-gold-400">Direct Fuel & Toll Only</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 flex items-center justify-between">
                  <span className="text-slate-400">Bad Actor Policy:</span>
                  <span className="font-bold text-red-400">Immediate Permanent Ban</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature 6: Campus & Corporate Communities */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="space-y-4">
            <div className="w-12 h-12 rounded-xl bg-brand-gold-500/15 text-brand-gold-500 flex items-center justify-center">
              <Building2 className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-white">
              Workplace & Campus Communities
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Join exclusive community circles for your office building, tech park, apartment society, or college. Find carpools and meetups filtered exclusively to your neighbors and colleagues.
            </p>
          </Card>

          <Card className="space-y-4">
            <div className="w-12 h-12 rounded-xl bg-purple-500/15 text-purple-400 flex items-center justify-center">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-white">
              Stranger Mode Weekend Trips
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Planning a weekend road trip to Srisailam, Ananthagiri Hills, or Gandikota? Post your outstation trip, review traveler profiles, share fuel and highway toll expenses, and travel with verified companions.
            </p>
          </Card>
        </section>

        {/* Final CTA */}
        <section className="bg-brand-dark-card border border-brand-dark-border rounded-2xl p-8 sm:p-12 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Ready to Experience These Features Firsthand?
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
            Download the free SharingWala mobile app and connect with verified
            commuters on your daily route and for weekend city meetups.
          </p>
          <div className="flex justify-center">
            <Button href="/download" variant="primary" size="md" leftIcon={<Smartphone className="w-4 h-4" />}>
              Download Mobile App
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}

