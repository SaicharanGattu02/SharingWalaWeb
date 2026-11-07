'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Car,
  Bike,
  ShieldCheck,
  CheckCircle2,
  Smartphone,
  ArrowRight,
  TrendingUp,
  MapPin,
  Clock,
  Users,
  Compass,
  PhoneCall,
  Sparkles,
  Zap,
  Star,
  Activity,
  AlertTriangle,
  Leaf,
  Navigation,
  Check,
  Building2,
  Flame,
  Coffee,
  Laptop,
  Dumbbell,
  Dice5,
  Utensils,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Accordion } from '@/components/ui/Accordion';
import { SITE_CONFIG } from '@/lib/constants';

interface Corridor {
  id: string;
  from: string;
  to: string;
  distance: string;
  duration: string;
  soloCabCost: string;
  sharingFare: string;
  activeHosts: string;
  frequency: string;
  timeSlots: string[];
  popularFor: string;
}

const CORRIDORS: Corridor[] = [
  {
    id: 'corridor-1',
    from: 'Ameerpet Metro',
    to: 'Cyber Towers (Hitech City)',
    distance: '14 km',
    duration: '26 mins',
    soloCabCost: '₹340',
    sharingFare: '₹65',
    activeHosts: '84 verified hosts',
    frequency: 'Every 5-8 mins during rush hour',
    timeSlots: ['08:30 AM', '09:00 AM', '05:45 PM', '06:30 PM'],
    popularFor: 'Mindspace, Cyber Gateway & Cyber Towers',
  },
  {
    id: 'corridor-2',
    from: 'Miyapur / KPHB Colony',
    to: 'Gachibowli Police Station',
    distance: '18 km',
    duration: '32 mins',
    soloCabCost: '₹420',
    sharingFare: '₹75',
    activeHosts: '96 verified hosts',
    frequency: 'Every 6 mins during peak hours',
    timeSlots: ['08:15 AM', '08:45 AM', '06:00 PM', '07:00 PM'],
    popularFor: 'WaveRock, Financial District & DLF Cybercity',
  },
  {
    id: 'corridor-3',
    from: 'Secunderabad / Begumpet',
    to: 'Financial District (Nanakramguda)',
    distance: '24 km',
    duration: '42 mins',
    soloCabCost: '₹560',
    sharingFare: '₹95',
    activeHosts: '62 verified hosts',
    frequency: 'Every 10 mins during morning rush',
    timeSlots: ['08:00 AM', '08:30 AM', '05:30 PM', '06:30 PM'],
    popularFor: 'Microsoft, Amazon, Capgemini & Apple Campuses',
  },
  {
    id: 'corridor-4',
    from: 'LB Nagar / Dilsukhnagar',
    to: 'Madhapur / Inorbit Mall',
    distance: '26 km',
    duration: '48 mins',
    soloCabCost: '₹640',
    sharingFare: '₹110',
    activeHosts: '58 verified hosts',
    frequency: 'Every 12 mins during peak hours',
    timeSlots: ['07:45 AM', '08:15 AM', '06:00 PM', '06:45 PM'],
    popularFor: 'Cross-City Tech Corridors & Raheja Mindspace',
  },
  {
    id: 'corridor-5',
    from: 'Kondapur / Botanical Garden',
    to: 'Knowledge City / T-Hub',
    distance: '8 km',
    duration: '16 mins',
    soloCabCost: '₹220',
    sharingFare: '₹40',
    activeHosts: '115 verified hosts',
    frequency: 'Every 3-5 mins',
    timeSlots: ['08:45 AM', '09:15 AM', '06:15 PM', '07:15 PM'],
    popularFor: 'Quick Tech Corridor Bikepool & Carpool',
  },
];

export function HomeClient() {
  // Hero Live Card Mode: 'car' | 'bike'
  const [heroMode, setHeroMode] = useState<'car' | 'bike'>('car');

  // Savings Calculator States
  const [calcVehicle, setCalcVehicle] = useState<'car' | 'bike'>('car');
  const [commuteDistance, setCommuteDistance] = useState<number>(22);

  // Corridor Explorer State
  const [activeCorridorIndex, setActiveCorridorIndex] = useState<number>(0);

  // Interactive Shake SOS simulation trigger
  const [sosSimulated, setSosSimulated] = useState<boolean>(false);

  // Calculations
  const ratePerKmSolo = calcVehicle === 'car' ? 7.8 : 3.8;
  const ratePerKmSharing = calcVehicle === 'car' ? 2.2 : 1.3;
  const monthlySoloCost = Math.round(commuteDistance * 2 * 22 * ratePerKmSolo);
  const monthlySharingCost = Math.round(commuteDistance * 2 * 22 * ratePerKmSharing);
  const estimatedSavings = monthlySoloCost - monthlySharingCost;
  const co2OffsetKg = Math.round(commuteDistance * 2 * 22 * (calcVehicle === 'car' ? 0.16 : 0.07));
  const hoursSavedMonthly = Math.round((commuteDistance * 0.4 * 22) / 60);

  const selectedCorridor = CORRIDORS[activeCorridorIndex];

  const homeFaqs = [
    {
      id: 'faq-1',
      title: 'Is SharingWala legal and non-commercial?',
      content:
        'Yes! SharingWala strictly operates under peer-to-peer personal vehicle cost-pooling principles. Vehicle hosts and passengers share actual fuel and toll costs without commercial surge pricing or profit-seeking taxi margins.',
    },
    {
      id: 'faq-2',
      title: 'How does driver verification work?',
      content:
        'Every ride host must submit their Government Driving License, Vehicle Registration Certificate (RC), and Profile details. Our administrative compliance team manually reviews and approves documentation before awarding the Gold Verified Badge.',
    },
    {
      id: 'faq-3',
      title: 'What is the Shake SOS feature?',
      content:
        'Built directly into our mobile application, the Shake SOS feature utilizes the smartphone accelerometer. In any critical situation, vigorously shaking the phone instantly broadcasts your live GPS location and sends emergency SMS/call notifications to your registered trusted contacts.',
    },
    {
      id: 'faq-4',
      title: 'Do I have to share my phone number with other co-riders?',
      content:
        'No. You can chat and call directly inside the app to coordinate pickups without ever revealing your personal phone number.',
    },
    {
      id: 'faq-5',
      title: 'Can women choose to ride only with other women?',
      content:
        'Yes. Our dedicated "Women-Only" filter enables female riders and drivers to exclusively search for and match with verified female commuters.',
    },
  ];

  return (
    <div className="relative overflow-hidden pt-20 bg-[#080C14] text-slate-100">
      {/* ---------------- 0. LIVE COMMUTE PULSE TICKER ---------------- */}
      <div className="border-b border-white/5 bg-slate-950/80 backdrop-blur-md text-[11px] font-semibold text-slate-400 py-2.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-white font-bold tracking-wide">
              LIVE NETWORK
            </span>
            <span className="hidden sm:inline text-slate-500">•</span>
            <span className="text-slate-300">
              840+ Daily Seats Active across Hyderabad Tech Parks
            </span>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <span className="hidden md:inline">
              Zero Surge Tariffs • Fair Mileage Fuel-Split
            </span>
            <Link
              href="/download"
              className="text-brand-gold-400 hover:text-brand-gold-300 flex items-center gap-1 font-bold transition-colors"
            >
              <span>Get Android / iOS App</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>

      {/* ---------------- 1. HERO SECTION ---------------- */}
      <section className="relative min-h-[92vh] flex items-center justify-center py-16 lg:py-24 bg-grid-subtle">
        {/* Ambient Radial Mesh Lights */}
        <div className="hero-ambient-glow absolute inset-0 pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-brand-gold-500/10 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute top-1/3 left-10 w-[400px] h-[400px] bg-brand-carpool/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Content Column */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 text-center lg:text-left space-y-7"
            >
              {/* Trust Badge */}
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
                <span className="flex h-2 w-2 rounded-full bg-brand-gold-500" />
                <span className="text-xs font-bold text-slate-200">
                  Smart Workplace Carpooling & Bikepooling
                </span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-brand-carpool/20 text-brand-carpool-emerald font-bold">
                  Zero Surge
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.12]">
                Stop Driving Alone.{' '}
                <span className="text-gradient-gold block mt-1">
                  Commute With Verified Peers.
                </span>
              </h1>

              {/* Persuasive Subtext */}
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Connect with verified professionals heading to Hitech City,
                Gachibowli, Financial District, and Cyber Towers. Slash monthly fuel
                bills up to 70%, eliminate cab booking rejections, and travel safely
                with instant Shake SOS protection.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Button
                  href="/download"
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto text-base shadow-xl shadow-brand-gold-500/20 font-black"
                  leftIcon={<Smartphone className="w-5 h-5" />}
                >
                  Download Free App
                </Button>
                <Button
                  href="/how-it-works"
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto text-base border-white/10 hover:border-white/20"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  See How It Works
                </Button>
              </div>

              {/* Social Proof Tech Park Chips */}
              <div className="pt-6 border-t border-white/5 space-y-3">
                <div className="text-xs font-semibold text-slate-400">
                  Commuters active across major corporate campuses:
                </div>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs font-bold text-slate-300">
                  <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10">
                    Cyber Towers
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10">
                    Raheja Mindspace
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10">
                    WaveRock SEZ
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10">
                    Financial District
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10">
                    Knowledge City
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Right Interactive App Deck Column */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="w-full max-w-md relative">
                {/* Background Ambient Glow */}
                <div className="absolute -inset-1.5 bg-gradient-to-r from-brand-gold-500/25 via-brand-carpool/20 to-brand-bikepool/20 rounded-3xl blur-2xl opacity-75" />

                {/* Main Interactive Deck */}
                <div className="relative glass-card-elevated rounded-3xl p-6 sm:p-7 space-y-5">
                  {/* Mode Switcher Tabs */}
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <div className="flex items-center gap-1.5 bg-slate-900/90 p-1 rounded-xl border border-white/10">
                      <button
                        onClick={() => setHeroMode('car')}
                        className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-black transition-all ${
                          heroMode === 'car'
                            ? 'bg-brand-gold-500 text-slate-950 shadow-md'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <Car className="w-3.5 h-3.5" />
                        <span>Carpool</span>
                      </button>
                      <button
                        onClick={() => setHeroMode('bike')}
                        className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-black transition-all ${
                          heroMode === 'bike'
                            ? 'bg-brand-bikepool-sapphire text-white shadow-md'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <Bike className="w-3.5 h-3.5" />
                        <span>Bikepool</span>
                      </button>
                    </div>

                    <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Instant Match
                    </span>
                  </div>

                  {/* Host Profile Info */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-brand-gold-500/20 to-brand-carpool/20 border border-brand-gold-500/40 flex items-center justify-center font-black text-brand-gold-400 text-base shadow-inner">
                        {heroMode === 'car' ? 'P' : 'R'}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h4 className="text-sm font-black text-white">
                            {heroMode === 'car' ? 'Priya Sharma' : 'Rahul Varma'}
                          </h4>
                          <span className="text-[10px] px-1.5 py-0.2 rounded bg-brand-gold-500/20 text-brand-gold-400 font-bold border border-brand-gold-500/30">
                            Gold KYC
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-400 flex items-center gap-1">
                          <Building2 className="w-3 h-3 text-slate-500" />
                          <span>
                            {heroMode === 'car'
                              ? 'Consultant @ Deloitte (Hitech City)'
                              : 'Software Eng. @ Infosys (Gachibowli)'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-2xl font-black text-brand-gold-400">
                        {heroMode === 'car' ? '₹75' : '₹45'}
                      </div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        per seat
                      </div>
                    </div>
                  </div>

                  {/* Route Visualizer Card */}
                  <div className="bg-slate-950/70 rounded-2xl p-4 border border-white/5 space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="flex flex-col items-center mt-1">
                        <div className="w-3 h-3 rounded-full bg-emerald-400 ring-4 ring-emerald-500/20" />
                        <div className="w-0.5 h-8 bg-gradient-to-b from-emerald-400 via-slate-600 to-brand-gold-400" />
                        <div className="w-3 h-3 rounded-full bg-brand-gold-400 ring-4 ring-brand-gold-400/20" />
                      </div>
                      <div className="flex-1 space-y-3">
                        <div>
                          <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                            Origin Landmark
                          </div>
                          <div className="text-xs sm:text-sm font-bold text-white flex items-center justify-between">
                            <span>
                              {heroMode === 'car'
                                ? 'Ameerpet Metro Gate 3'
                                : 'Miyapur Metro Station'}
                            </span>
                            <span className="text-[11px] text-slate-400 font-medium">
                              08:45 AM
                            </span>
                          </div>
                        </div>

                        <div>
                          <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                            Destination
                          </div>
                          <div className="text-xs sm:text-sm font-bold text-white flex items-center justify-between">
                            <span>
                              {heroMode === 'car'
                                ? 'Cyber Towers Main Entrance'
                                : 'Gachibowli Circle / DLF'}
                            </span>
                            <span className="text-[11px] text-slate-400 font-medium">
                              09:15 AM
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Vehicle & Seat Availability Badge */}
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 flex items-center gap-2">
                      <Navigation className="w-4 h-4 text-brand-gold-400 flex-shrink-0" />
                      <div>
                        <div className="text-[10px] text-slate-400">Vehicle</div>
                        <div className="font-bold text-slate-200 truncate">
                          {heroMode === 'car'
                            ? 'Tata Nexon EV (AC)'
                            : 'Hunter 350 (Helmet)'}
                        </div>
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 flex items-center gap-2">
                      <Users className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <div>
                        <div className="text-[10px] text-slate-400">Seats Open</div>
                        <div className="font-bold text-emerald-400">
                          {heroMode === 'car' ? '2 of 3 Seats' : '1 Seat (Pillion)'}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Shake SOS Simulator Pill */}
                  <div className="pt-1">
                    <button
                      onClick={() => setSosSimulated(!sosSimulated)}
                      className={`w-full py-2.5 px-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-between ${
                        sosSimulated
                          ? 'bg-red-500/20 border-red-500/50 text-red-300'
                          : 'bg-white/5 border-white/10 text-slate-300 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Activity className={`w-4 h-4 ${sosSimulated ? 'text-red-400 animate-bounce' : 'text-slate-400'}`} />
                        <span>
                          {sosSimulated
                            ? 'Shake SOS Active: Live GPS Dispatched'
                            : 'Interactive Demo: Test Shake SOS'}
                        </span>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-slate-300">
                        {sosSimulated ? 'Tap to Reset' : 'Try it'}
                      </span>
                    </button>
                  </div>

                  {/* Direct Book CTA */}
                  <Button
                    href="/download"
                    variant={heroMode === 'car' ? 'primary' : 'secondary'}
                    size="md"
                    className="w-full text-xs font-black shadow-lg"
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                  >
                    Find Matching Rides on Route
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ---------------- 2. INTERACTIVE COMMUTER CORRIDOR EXPLORER ---------------- */}
      <section className="py-24 border-y border-white/5 bg-slate-950/60 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <Badge variant="gold">Popular Workplace Corridors</Badge>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Real Routes. Zero Commercial Cab Surges.
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Click any daily corridor below to preview actual commute timings,
              direct shared fares, and active commuter frequencies.
            </p>
          </div>

          {/* Corridor Selection Pills */}
          <div className="flex items-center justify-start lg:justify-center gap-2.5 overflow-x-auto pb-4 scrollbar-none">
            {CORRIDORS.map((corridor, idx) => {
              const isSelected = activeCorridorIndex === idx;
              return (
                <button
                  key={corridor.id}
                  onClick={() => setActiveCorridorIndex(idx)}
                  className={`flex-shrink-0 px-4 py-2.5 rounded-2xl text-xs font-black border transition-all duration-200 ${
                    isSelected
                      ? 'bg-brand-gold-500 text-slate-950 border-brand-gold-400 shadow-lg shadow-brand-gold-500/20'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:border-white/20 hover:text-white'
                  }`}
                >
                  <span>{corridor.from.split('/')[0]}</span>
                  <span className="mx-1.5 opacity-60">➔</span>
                  <span>{corridor.to.split('(')[0]}</span>
                </button>
              );
            })}
          </div>

          {/* Detailed Active Corridor Stage */}
          <div className="glass-card-elevated rounded-3xl p-6 sm:p-10 border border-white/10 max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Route Trajectory Left */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-brand-carpool/20 text-brand-carpool-emerald border border-brand-carpool/30">
                    High Frequency Corridor
                  </span>
                  <span className="text-xs text-slate-400 font-semibold">
                    {selectedCorridor.frequency}
                  </span>
                </div>

                <div className="space-y-4 bg-slate-900/60 rounded-2xl p-5 border border-white/5">
                  <div className="flex items-start gap-3">
                    <div className="w-3 h-3 rounded-full bg-emerald-400 mt-1 flex-shrink-0" />
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                        Origin Station
                      </div>
                      <div className="text-base font-extrabold text-white">
                        {selectedCorridor.from}
                      </div>
                    </div>
                  </div>

                  <div className="w-0.5 h-6 bg-slate-700 ml-1.5" />

                  <div className="flex items-start gap-3">
                    <div className="w-3 h-3 rounded-full bg-brand-gold-400 mt-1 flex-shrink-0" />
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                        Destination Tech Hub
                      </div>
                      <div className="text-base font-extrabold text-white">
                        {selectedCorridor.to}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Popular Departure Slots */}
                <div>
                  <div className="text-xs font-bold text-slate-400 mb-2">
                    Daily Departure Windows:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedCorridor.timeSlots.map((slot) => (
                      <span
                        key={slot}
                        className="px-3 py-1 rounded-lg bg-white/5 text-xs font-bold text-slate-300 border border-white/10"
                      >
                        {slot}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Price & Savings Comparison Right */}
              <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-slate-950 p-6 sm:p-7 rounded-2xl border border-brand-gold-500/25 space-y-5 text-center sm:text-left">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Fair Commute Economics
                </div>

                <div className="flex items-baseline justify-between border-b border-white/5 pb-4">
                  <div>
                    <div className="text-[11px] text-slate-400">SharingWala Shared Fare</div>
                    <div className="text-3xl font-black text-brand-gold-400">
                      {selectedCorridor.sharingFare}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] text-slate-400">Solo Cab / Surge Cost</div>
                    <div className="text-lg font-bold text-slate-500 line-through">
                      {selectedCorridor.soloCabCost}
                    </div>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-slate-300">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Estimated Duration:</span>
                    <span className="font-bold text-white">{selectedCorridor.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">One-way Distance:</span>
                    <span className="font-bold text-white">{selectedCorridor.distance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Active Daily Seats:</span>
                    <span className="font-bold text-emerald-400">{selectedCorridor.activeHosts}</span>
                  </div>
                </div>

                <Button
                  href="/explore"
                  variant="primary"
                  size="sm"
                  className="w-full text-xs font-bold"
                  rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                >
                  Explore All Hyderabad Routes
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 3. INTERACTIVE FUEL & CO2 SAVINGS CALCULATOR ---------------- */}
      <section className="py-24 relative overflow-hidden bg-dot-matrix">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <Badge variant="emerald">Cost Splitting Math</Badge>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Calculate Your Direct Monthly Savings
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              See how much you save on petrol, tolls, and maintenance by sharing
              seats with verified co-travelers instead of driving alone.
            </p>
          </div>

          <div className="glass-card-elevated rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl space-y-8">
            {/* Vehicle Mode Switcher */}
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => setCalcVehicle('car')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-black border transition-all ${
                  calcVehicle === 'car'
                    ? 'bg-brand-gold-500 text-slate-950 border-brand-gold-400 shadow-md'
                    : 'bg-white/5 border-white/10 text-slate-300 hover:text-white'
                }`}
              >
                <Car className="w-4 h-4" />
                <span>I Drive a Car</span>
              </button>
              <button
                onClick={() => setCalcVehicle('bike')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-black border transition-all ${
                  calcVehicle === 'bike'
                    ? 'bg-brand-bikepool-sapphire text-white border-blue-400 shadow-md'
                    : 'bg-white/5 border-white/10 text-slate-300 hover:text-white'
                }`}
              >
                <Bike className="w-4 h-4" />
                <span>I Ride a Bike</span>
              </button>
            </div>

            {/* Slider Row */}
            <div className="space-y-4 max-w-2xl mx-auto">
              <div className="flex justify-between items-center">
                <label className="text-sm font-bold text-slate-200">
                  Your One-Way Daily Commute Distance:
                </label>
                <span className="text-2xl font-black text-brand-gold-400">
                  {commuteDistance} km
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="50"
                step="1"
                value={commuteDistance}
                onChange={(e) => setCommuteDistance(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-brand-gold-500"
              />
              <div className="flex justify-between text-[11px] font-semibold text-slate-400">
                <span>5 km (Local IT corridor)</span>
                <span>25 km (City commute)</span>
                <span>50 km (Outer ring corridor)</span>
              </div>
            </div>

            {/* Impact Metric Cards Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-white/5">
              <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/5 text-center sm:text-left">
                <div className="text-[11px] font-semibold text-slate-400">Monthly Saved</div>
                <div className="text-2xl sm:text-3xl font-black text-brand-carpool-emerald mt-1">
                  ₹{estimatedSavings.toLocaleString('en-IN')}
                </div>
                <div className="text-[10px] text-slate-500 mt-1">Direct fuel offset</div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/5 text-center sm:text-left">
                <div className="text-[11px] font-semibold text-slate-400">Annual Saved</div>
                <div className="text-2xl sm:text-3xl font-black text-brand-gold-400 mt-1">
                  ₹{(estimatedSavings * 12).toLocaleString('en-IN')}
                </div>
                <div className="text-[10px] text-slate-500 mt-1">In your savings account</div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/5 text-center sm:text-left">
                <div className="text-[11px] font-semibold text-slate-400 flex items-center gap-1 justify-center sm:justify-start">
                  <Leaf className="w-3.5 h-3.5 text-emerald-400" />
                  <span>CO₂ Avoided</span>
                </div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-300 mt-1">
                  {co2OffsetKg} kg
                </div>
                <div className="text-[10px] text-slate-500 mt-1">Per month reduced</div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/5 text-center sm:text-left">
                <div className="text-[11px] font-semibold text-slate-400 flex items-center gap-1 justify-center sm:justify-start">
                  <Clock className="w-3.5 h-3.5 text-blue-400" />
                  <span>Hours Reclaimed</span>
                </div>
                <div className="text-2xl sm:text-3xl font-black text-blue-300 mt-1">
                  ~{hoursSavedMonthly} hrs
                </div>
                <div className="text-[10px] text-slate-500 mt-1">From bus/cab queues</div>
              </div>
            </div>

            <div className="text-center pt-2">
              <Button
                href="/download"
                variant="primary"
                size="md"
                className="font-bold text-xs shadow-lg"
              >
                Claim Your Commute Savings Today
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 4. BESPOKE ASYMMETRIC SAFETY & TRUST BENTO GRID ---------------- */}
      <section className="py-24 border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <Badge variant="verified">Trust & Safety Architecture</Badge>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Safety Built into Every Kilometer
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Unlike unmonitored WhatsApp groups or anonymous social boards,
              SharingWala implements hardware sensors and mandatory compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Bento Card 1: Shake SOS (Wide 7 cols) */}
            <div className="md:col-span-7 glass-card-elevated rounded-3xl p-8 border border-white/10 relative overflow-hidden flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 text-red-400 text-xs font-bold border border-red-500/20">
                  <Activity className="w-3.5 h-3.5 animate-pulse" />
                  <span>Hardware Sensor Security</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white">
                  Shake SOS Emergency Alert
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed max-w-lg">
                  In any distress situation, vigorously shaking your smartphone
                  triggers an instantaneous background emergency response: your live GPS
                  coordinates are broadcast to 5 designated trusted contacts and local
                  helplines without touching the screen.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/5 text-xs">
                <div className="p-3 rounded-xl bg-white/5">
                  <div className="font-bold text-white">0.4 Sec</div>
                  <div className="text-[10px] text-slate-400">Trigger Response</div>
                </div>
                <div className="p-3 rounded-xl bg-white/5">
                  <div className="font-bold text-white">5 Contacts</div>
                  <div className="text-[10px] text-slate-400">Instant SMS Alert</div>
                </div>
                <div className="p-3 rounded-xl bg-white/5">
                  <div className="font-bold text-white">Live GPS</div>
                  <div className="text-[10px] text-slate-400">Pinpoint Accuracy</div>
                </div>
              </div>
            </div>

            {/* Bento Card 2: 100% Admin KYC (5 cols) */}
            <div className="md:col-span-5 glass-card-elevated rounded-3xl p-8 border border-white/10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-brand-gold-500/15 border border-brand-gold-500/30 text-brand-gold-400 flex items-center justify-center font-bold">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  100% Admin Document Verification
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  Every ride host must upload their Government Driving License and
                  Vehicle Registration Certificate. Our compliance team manually
                  validates each profile before awarding the Gold Badge.
                </p>
              </div>

              <div className="space-y-2 text-xs font-bold text-slate-300">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Valid Government Driving License</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Vehicle Registration Certificate (RC)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Workplace Corporate Email Verification</span>
                </div>
              </div>
            </div>

            {/* Bento Card 3: Women-Only Commutes (5 cols) */}
            <div className="md:col-span-5 glass-card-elevated rounded-3xl p-8 border border-white/10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-pink-500/15 border border-pink-500/30 text-pink-400 flex items-center justify-center font-bold">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  Dedicated Women-Only Commutes
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  Female commuters can toggle the Women-Only filter to exclusively match
                  and share rides with verified female drivers and riders.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-pink-500/10 border border-pink-500/20 text-xs text-pink-300 font-semibold flex items-center justify-between">
                <span>Women-Only Filter Active</span>
                <span className="w-3 h-3 rounded-full bg-pink-400 shadow-sm shadow-pink-500" />
              </div>
            </div>

            {/* Bento Card 4: In-App Chat & Calling (7 cols) */}
            <div className="md:col-span-7 glass-card-elevated rounded-3xl p-8 border border-white/10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-bikepool/10 text-brand-bikepool-sapphire text-xs font-bold border border-brand-bikepool/20">
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Zero Number Exposure</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white">
                  In-App Chat & Calling
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed max-w-lg">
                  Coordinate pickup points and timing changes smoothly. In-app calling
                  and chat ensure your personal phone number remains 100% private at all
                  times.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-brand-gold-500/20 text-brand-gold-400 flex items-center justify-center font-bold text-xs">
                    SW
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Caller ID Hidden</div>
                    <div className="text-[10px] text-slate-400">In-App Voice Call Active</div>
                  </div>
                </div>
                <span className="text-xs font-extrabold text-emerald-400">Private & Secure</span>
              </div>
            </div>

            {/* Bento Card 5: Stranger Meetups & Social Hangouts (7 cols) */}
            <div className="md:col-span-7 glass-card-elevated rounded-3xl p-8 border border-white/10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold border border-amber-500/20">
                  <Coffee className="w-3.5 h-3.5" />
                  <span>Connect Beyond Commutes</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white">
                  Stranger Meetups & City Hangouts
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed max-w-lg">
                  Meetup with verified professionals in your city: weekend coffee at local cafes, badminton doubles, AI developer chats, and board game nights with self-split bills.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="font-bold text-amber-400 flex items-center gap-1.5">
                    <Coffee className="w-4 h-4" />
                    <span>Coffee & Cafes</span>
                  </div>
                  <div className="text-[11px] text-slate-300">Roastery, Jubilee Hills</div>
                  <div className="text-[10px] text-emerald-400 font-semibold">4 / 6 RSVP&apos;d</div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="font-bold text-sky-400 flex items-center gap-1.5">
                    <Laptop className="w-4 h-4" />
                    <span>Tech & Startup</span>
                  </div>
                  <div className="text-[11px] text-slate-300">T-Hub / Knowledge City</div>
                  <div className="text-[10px] text-emerald-400 font-semibold">6 / 8 RSVP&apos;d</div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="font-bold text-emerald-400 flex items-center gap-1.5">
                    <Dumbbell className="w-4 h-4" />
                    <span>Sports & Turfs</span>
                  </div>
                  <div className="text-[11px] text-slate-300">Gamepoint, Madhapur</div>
                  <div className="text-[10px] text-emerald-400 font-semibold">3 / 4 RSVP&apos;d</div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/explore"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-gold-400 hover:text-brand-gold-300"
                >
                  <span>Explore all upcoming city meetups</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Bento Card 6: Admin Supervision & Fare Guardrails (5 cols) */}
            <div className="md:col-span-5 glass-card-elevated rounded-3xl p-8 border border-white/10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-brand-gold-500/15 border border-brand-gold-500/30 text-brand-gold-400 flex items-center justify-center font-bold">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  Admin Supervision & Fare Guardrails
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  Our central administrative portal actively audits every host document, sets strict non-commercial fuel splitting caps per kilometer, and operates 24/7 emergency incident resolution.
                </p>
              </div>

              <div className="space-y-2 text-xs font-bold text-slate-300">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Manual Driving License & RC Audits</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Strict Non-Commercial Fare Ceilings</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>24/7 SOS Incident Center Resolution</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 5. SIMPLE 4-STEP COMMUTER TIMELINE ---------------- */}
      <section className="py-24 border-t border-white/5 bg-slate-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <Badge variant="gold">Friction-Free Onboarding</Badge>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Start Sharing in Under 3 Minutes
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              No complex forms or paperwork. Download, verify via OTP, and join
              trusted daily commutes immediately.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass-card-elevated rounded-3xl p-6 sm:p-7 space-y-4 relative">
              <div className="text-4xl font-black text-brand-gold-500/20">01</div>
              <h3 className="text-lg font-bold text-white">Install & OTP Login</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Download the SharingWala app for Android or iOS. Enter your 10-digit
                mobile number and verify with an instant 6-digit SMS OTP.
              </p>
            </div>

            <div className="glass-card-elevated rounded-3xl p-6 sm:p-7 space-y-4 relative">
              <div className="text-4xl font-black text-brand-gold-500/20">02</div>
              <h3 className="text-lg font-bold text-white">Choose Role & Route</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Ride as a passenger or offer empty seats as a driver. Add your regular
                home and office landmarks to get automatic matching.
              </p>
            </div>

            <div className="glass-card-elevated rounded-3xl p-6 sm:p-7 space-y-4 relative">
              <div className="text-4xl font-black text-brand-gold-500/20">03</div>
              <h3 className="text-lg font-bold text-white">Find or Post Seats</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Browse rides by departure timings and route overlap %. Coordinate
                pickup landmarks via in-app chat and calling.
              </p>
            </div>

            <div className="glass-card-elevated rounded-3xl p-6 sm:p-7 space-y-4 relative">
              <div className="text-4xl font-black text-brand-gold-500/20">04</div>
              <h3 className="text-lg font-bold text-white">Commute & Save</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Enjoy a punctual commute with Shake SOS monitoring. Share direct
                fuel expenses smoothly and rate your co-travelers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 6. FAQ PREVIEW ---------------- */}
      <section className="py-24 border-t border-white/5 bg-slate-950/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3">
            <Badge variant="gold">Common Questions</Badge>
            <h2 className="text-3xl font-black text-white tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-slate-400">
              Clear answers regarding safety, legal cost-pooling, and day-to-day commute guidelines.
            </p>
          </div>

          <Accordion items={homeFaqs} />

          <div className="text-center pt-4">
            <Button
              href="/faq"
              variant="secondary"
              size="sm"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Browse All FAQs
            </Button>
          </div>
        </div>
      </section>

      {/* ---------------- 7. HIGH-CONVERTING FINAL CTA BANNER ---------------- */}
      <section className="py-24 relative overflow-hidden border-t border-white/10">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-gold-500/15 via-brand-carpool/10 to-brand-bikepool/15 pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-7">
          <Badge variant="verified">Join the Commuter Network</Badge>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Ready to Reclaim Your Commute & Cut Fuel Costs?
          </h2>

          <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto">
            Available 100% free for verified professionals across Android and iOS.
            Experience punctual workplace carpools and bikepools today.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3">
            <Button
              href="/download"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto font-black shadow-xl shadow-brand-gold-500/20 text-base"
              leftIcon={<Smartphone className="w-5 h-5" />}
            >
              Get Free Mobile App
            </Button>
            <Button
              href="/contact"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto text-base border-white/10 hover:border-white/20"
            >
              Contact Support Desk
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
