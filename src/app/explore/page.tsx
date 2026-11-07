import React from 'react';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  Compass,
  MapPin,
  Calendar,
  Users,
  Car,
  Bike,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Coffee,
  Laptop,
  Dumbbell,
  Music,
  Dice5,
  Utensils,
  Building2,
  Clock,
} from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Explore Trips & Meetups | Workplace Corridors, Social Hangouts & Road Trips',
  description:
    'Discover popular daily carpool & bikepool routes, join verified city meetups (Coffee, Tech, Sports, Board Games, Foodies), and plan weekend getaway road trips in Hyderabad.',
  alternates: {
    canonical: '/explore',
  },
  keywords: [
    'Hyderabad carpool routes',
    'stranger meetups Hyderabad',
    'weekend tech meetups Hitech City',
    'badminton meetups Madhapur',
    'Ameerpet to Gachibowli carpool',
    'weekend road trips Hyderabad',
    'verified commuter communities',
  ],
  openGraph: {
    title: `Explore Routes, Stranger Meetups & Weekend Trips | ${SITE_CONFIG.name}`,
    description:
      'Connect with verified professionals: daily workplace corridors, weekend getaways, and local city meetups for coffee, tech, and sports.',
    url: `https://${SITE_CONFIG.domain}/explore`,
    siteName: SITE_CONFIG.name,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Explore Trips and Meetups' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Explore Trips & Meetups | ${SITE_CONFIG.name}`,
    description: 'Daily workplace corridors, weekend getaways, and local city meetups.',
    images: ['/twitter-image'],
  },
};

const breadcrumbsData = [
  { name: 'Home', url: '/' },
  { name: 'Explore Trips & Meetups', url: '/explore' },
];

export default function ExplorePage() {
  const popularCorridors = [
    {
      from: 'Ameerpet Metro (Gate 3)',
      to: 'Gachibowli Police Station / DLF',
      mode: 'Bikepool & Carpool',
      fare: '₹50 - ₹90',
      activeDaily: '85+ rides daily',
      time: '~28 mins',
    },
    {
      from: 'Miyapur / KPHB Colony',
      to: 'Cyber Towers, Hitech City',
      mode: 'Carpool & Bikepool',
      fare: '₹40 - ₹80',
      activeDaily: '95+ rides daily',
      time: '~24 mins',
    },
    {
      from: 'Secunderabad Railway Station',
      to: 'Financial District, Nanakramguda',
      mode: 'Carpool (AC)',
      fare: '₹90 - ₹140',
      activeDaily: '60+ rides daily',
      time: '~42 mins',
    },
    {
      from: 'LB Nagar / Dilsukhnagar',
      to: 'Madhapur / Inorbit Mall',
      mode: 'Carpool & Bikepool',
      fare: '₹80 - ₹130',
      activeDaily: '55+ rides daily',
      time: '~46 mins',
    },
  ];

  const strangerMeetups = [
    {
      title: 'Weekend Coffee & Casual Networking',
      category: 'Coffee & Cafes',
      icon: <Coffee className="w-5 h-5 text-amber-400" />,
      colorBadge: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
      venue: 'Roastery Coffee House, Jubilee Hills',
      time: 'This Saturday • 05:00 PM - 07:00 PM',
      slots: '4 of 6 Joined',
      vibe: 'Startup chats, work stories & great brews',
      policy: 'Self-order & split bills at venue',
    },
    {
      title: 'Weekend Badminton Doubles & Fitness',
      category: 'Sports & Fitness',
      icon: <Dumbbell className="w-5 h-5 text-emerald-400" />,
      colorBadge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
      venue: 'Gamepoint Arena, Madhapur',
      time: 'This Sunday • 07:00 AM - 09:00 AM',
      slots: '3 of 4 Joined',
      vibe: 'Friendly doubles match, non-marking shoes',
      policy: 'Court booking split (~₹120/person)',
    },
    {
      title: 'AI Founders, Devs & Indie Hackers',
      category: 'Tech & Startup',
      icon: <Laptop className="w-5 h-5 text-sky-400" />,
      colorBadge: 'bg-sky-500/20 text-sky-300 border-sky-500/30',
      venue: 'Third Wave Coffee, Knowledge City (T-Hub)',
      time: 'This Friday • 06:30 PM - 08:30 PM',
      slots: '6 of 8 Joined',
      vibe: 'Building products, LLMs, and demoing MVPs',
      policy: 'Self-order coffee & snacks',
    },
    {
      title: 'Tabletop Catan & Strategy Game Night',
      category: 'Board Games',
      icon: <Dice5 className="w-5 h-5 text-orange-400" />,
      colorBadge: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
      venue: 'The Board Game Lounge, Gachibowli',
      time: 'Saturday Evening • 07:30 PM - 10:00 PM',
      slots: '4 of 6 Joined',
      vibe: 'Settlers of Catan, Codenames & Splendor',
      policy: 'Cover charge & cafe split',
    },
    {
      title: 'Midnight Old City Biryani & Chai Trail',
      category: 'Foodies',
      icon: <Utensils className="w-5 h-5 text-rose-400" />,
      colorBadge: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
      venue: 'Hotel Nayab / Charminar, Hyderabad',
      time: 'This Saturday • 10:00 PM - 12:00 AM',
      slots: '5 of 8 Joined',
      vibe: 'Irani chai, Malai bun & midnight biryani',
      policy: 'Split food bills equally',
    },
    {
      title: 'Sunset Acoustic Jam & Music Circle',
      category: 'Music & Jam',
      icon: <Music className="w-5 h-5 text-purple-400" />,
      colorBadge: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
      venue: 'Durgam Cheruvu Lake Amphitheatre',
      time: 'Sunday Sunset • 05:00 PM - 07:00 PM',
      slots: '6 of 10 Joined',
      vibe: 'Bring your acoustic guitar, cajon, or voice',
      policy: '100% Free Open Circle',
    },
  ];

  const strangerTrips = [
    {
      destination: 'Ananthagiri Hills Trek & Camping',
      from: 'Gachibowli Outer Ring Road',
      type: 'Weekend Getaway',
      duration: '2 Days / 1 Night',
      vibe: 'Nature trails, night campfires & stargazing',
      slots: '3 Seats Left',
      estFuelSplit: '₹350 / person',
    },
    {
      destination: 'Srisailam Dam & Highway Forest Drive',
      from: 'LB Nagar Ring Road',
      type: 'Scenic Road Trip',
      duration: 'Weekend Drive',
      vibe: 'Ghat roads, temple heritage & river view',
      slots: '2 Seats Left',
      estFuelSplit: '₹480 / person',
    },
    {
      destination: 'Nagarjuna Sagar Waterfall Escape',
      from: 'Uppal Metro Station',
      type: 'Day Tour',
      duration: 'Full Day Drive',
      vibe: 'Dam views, Ethipothala falls & highway dhabas',
      slots: '4 Seats Left',
      estFuelSplit: '₹320 / person',
    },
  ];

  const communities = [
    {
      name: 'Cyber Towers & Mindspace IT Community',
      type: 'Office Park',
      members: '540+ Verified Commuters',
      location: 'Madhapur / Hitech City',
    },
    {
      name: 'Financial District Corporate Commuters',
      type: 'Workplace Hub',
      members: '620+ Verified Commuters',
      location: 'Nanakramguda / Gachibowli',
    },
    {
      name: 'My Home Bhooja & Bio-Diversity Residents',
      type: 'Apartment Community',
      members: '310+ Verified Residents',
      location: 'Raidurg / Hitech City',
    },
    {
      name: 'WaveRock SEZ & DLF Tech Community',
      type: 'Campus Community',
      members: '430+ Verified Commuters',
      location: 'Gachibowli / Nanakramguda',
    },
  ];

  return (
    <div className="bg-[#080C14] text-slate-100">
      <JsonLd type="Breadcrumbs" data={breadcrumbsData} />
      <PageHeader
        badge="Community Hub"
        title="Explore Commutes, Meetups & Weekend Trips"
        description="Connect with verified peers for daily office carpools, city weekend hangouts (Coffee, Sports, Tech, Music), and unforgettable outstation road trips."
        breadcrumbs={[{ label: 'Explore Trips & Meetups' }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-24">
        {/* Section 1: Popular Daily Commute Corridors */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <Badge variant="emerald">Daily Office Corridors</Badge>
              <h2 className="text-2xl sm:text-3xl font-black text-white mt-2">
                Popular Workplace Commutes
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Frequent peer-to-peer carpool and bikepool routes connecting residential hubs to IT parks.
              </p>
            </div>
            <span className="text-xs font-bold text-slate-400">
              Zero Surge Tariffs • Fair Mileage Split
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {popularCorridors.map((c, i) => (
              <Card key={i} hoverEffect className="space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="gold">{c.mode}</Badge>
                  <span className="text-xs font-bold text-brand-carpool-emerald">
                    {c.activeDaily}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-2.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">
                        Pickup Landmark
                      </span>
                      <span className="text-sm sm:text-base font-bold text-white">
                        {c.from}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-brand-gold-400 mt-1.5 flex-shrink-0" />
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">
                        Drop-Off Landmark
                      </span>
                      <span className="text-sm sm:text-base font-bold text-white">
                        {c.to}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-3 border-t border-white/5 text-xs">
                  <span className="text-slate-400">Est. Transit Time: <strong className="text-slate-200">{c.time}</strong></span>
                  <span className="text-sm font-black text-brand-gold-400">
                    {c.fare}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Section 2: Stranger Meetups (THE MEETUP CONCEPT) */}
        <section className="space-y-8 pt-6 border-t border-white/5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <Badge variant="gold">City Hangouts & Networking</Badge>
              <h2 className="text-2xl sm:text-3xl font-black text-white mt-2">
                Stranger Meetups in Your City
              </h2>
              <p className="text-sm text-slate-400 mt-1 max-w-2xl">
                SharingWala extends beyond office hours. Join or host verified city meetups
                for coffee, sports turfs, founder chats, board games, and food trails.
              </p>
            </div>
            <Button href="/download" variant="primary" size="sm" className="w-fit text-xs font-bold">
              Host a Meetup on App
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {strangerMeetups.map((m, idx) => (
              <Card key={idx} hoverEffect className="space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border flex items-center gap-1.5 ${m.colorBadge}`}>
                      {m.icon}
                      <span>{m.category}</span>
                    </span>
                    <span className="text-xs font-bold text-emerald-400">
                      {m.slots}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white leading-snug">
                    {m.title}
                  </h3>

                  <div className="space-y-2 text-xs text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                      <span className="truncate">{m.venue}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-brand-gold-500 flex-shrink-0" />
                      <span>{m.time}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-300">
                      <Sparkles className="w-3.5 h-3.5 text-brand-gold-400 flex-shrink-0" />
                      <span className="italic">{m.vibe}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/5 space-y-2">
                  <div className="text-[11px] text-slate-400">
                    Expense: <span className="font-semibold text-slate-300">{m.policy}</span>
                  </div>
                  <Button href="/download" variant="secondary" size="sm" className="w-full text-xs font-bold">
                    RSVP on Mobile App
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Section 3: Stranger Trips & Weekend Escapes */}
        <section className="space-y-8 pt-6 border-t border-white/5">
          <div>
            <Badge variant="sapphire">Stranger Mode Getaways</Badge>
            <h2 className="text-2xl sm:text-3xl font-black text-white mt-2">
              Weekend Road Trips & Scenic Drives
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Have extra seats on your weekend roadtrip? Post your trip, share fuel and toll costs, and travel with verified road companions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {strangerTrips.map((t, idx) => (
              <Card key={idx} hoverEffect className="space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                      {t.type}
                    </span>
                    <span className="text-xs font-semibold text-brand-gold-400">
                      {t.slots}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white">{t.destination}</h3>

                  <div className="space-y-2 text-xs text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      <span>Starts: {t.from}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-500" />
                      <span>{t.duration}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-brand-gold-500" />
                      <span>{t.vibe}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/5 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">Est. Fuel Cost:</span>
                    <span className="font-bold text-emerald-400">{t.estFuelSplit}</span>
                  </div>
                  <Button href="/download" variant="secondary" size="sm" className="w-full text-xs font-bold">
                    Join Trip via App
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Section 4: Corporate & Campus Communities */}
        <section className="space-y-8 pt-6 border-t border-white/5">
          <div>
            <Badge variant="verified">Closed Trusted Networks</Badge>
            <h2 className="text-2xl sm:text-3xl font-black text-white mt-2">
              Workplace & Campus Communities
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Join your specific company, tech park, or apartment gated community to coordinate carpools and meetups exclusively with neighbors and colleagues.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {communities.map((comm, idx) => (
              <div
                key={idx}
                className="bg-brand-dark-card border border-brand-dark-border p-5 rounded-2xl space-y-3"
              >
                <div className="flex items-center justify-between">
                  <Building2 className="w-5 h-5 text-brand-gold-500" />
                  <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-400 font-bold border border-white/10">
                    {comm.type}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white leading-snug">
                  {comm.name}
                </h3>
                <div className="text-xs text-slate-400 space-y-1">
                  <div>{comm.location}</div>
                  <div className="text-emerald-400 font-semibold">{comm.members}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
