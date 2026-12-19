'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, ImagePlus, LocateFixed, ShieldCheck, Star, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Field, Notice, Skeleton, Spinner, inputClass, useToast } from '@/components/sw/ui';
import { SignedIn } from '@/components/stays/Gate';
import { useKyc } from '@/components/stays/Kyc';
import { Stepper } from '@/app/stays/StaysSearch';
import { errorMessage, shrinkImage, uploadImage } from '@/lib/sw/api';
import { AMENITIES, STAY_TYPES, homestayApi, inr, type StayDraft, type StayType, type Summary } from '@/lib/sw/homestay';
import { cn } from '@/lib/utils';
import { track } from '@/lib/firebase';

const PinMap = dynamic(() => import('./PinMap').then((m) => m.PinMap), {
  ssr: false,
  loading: () => <Skeleton className="h-72 w-full" />,
});

const STEPS = ['Basics', 'Location', 'Details', 'Amenities', 'Photos'] as const;
const MAX_PHOTOS = 10;

type Draft = Omit<StayDraft, 'latitude' | 'longitude' | 'pricePerNight'> & {
  latitude: number | null;
  longitude: number | null;
  pricePerNight: string;
};

const EMPTY: Draft = {
  title: '',
  description: '',
  stayType: 'PRIVATE_ROOM',
  address: '',
  area: '',
  city: '',
  latitude: null,
  longitude: null,
  pricePerNight: '',
  maxGuests: 2,
  bedrooms: 1,
  beds: 1,
  bathrooms: 1,
  amenities: [],
  houseRules: '',
  checkInTime: '12:00',
  checkOutTime: '11:00',
  images: [],
};

export function StayFormView() {
  return (
    <SignedIn title="List your home" body="Sign in with your mobile number to create a listing.">
      <StayForm />
    </SignedIn>
  );
}

function StayForm() {
  const params = useParams<{ id?: string }>();
  const editId = params?.id;
  const router = useRouter();
  const toast = useToast();
  const { run, openKyc } = useKyc();
  const [d, setD] = useState<Draft>(EMPTY);
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(Boolean(editId));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(0);
  const [locating, setLocating] = useState(false);
  const [summary, setSummary] = useState<Summary | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => {
    setD((x) => ({ ...x, [k]: v }));
    setErrors((e) => ({ ...e, [k]: '' }));
  };

  useEffect(() => {
    homestayApi.summary().then(setSummary).catch(() => {});
    if (!editId) return;
    homestayApi
      .myStays()
      .then((all) => {
        const s = all.find((x) => x.id === editId);
        if (!s) throw new Error('not found');
        setD({
          title: s.title,
          description: s.description,
          stayType: s.stayType,
          address: s.address ?? '',
          area: s.area,
          city: s.city,
          latitude: s.latitude,
          longitude: s.longitude,
          pricePerNight: String(s.pricePerNight),
          maxGuests: s.maxGuests,
          bedrooms: s.bedrooms,
          beds: s.beds,
          bathrooms: s.bathrooms,
          amenities: s.amenities,
          houseRules: s.houseRules,
          checkInTime: s.checkInTime,
          checkOutTime: s.checkOutTime,
          images: s.images,
        });
      })
      .catch(() => {
        toast('We couldn’t find that listing', 'error');
        router.replace('/stays/host?tab=stays');
      })
      .finally(() => setLoading(false));
  }, [editId, router, toast]);

  function validate(i: number) {
    const e: Record<string, string> = {};
    if (i === 0) {
      if (d.title.trim().length < 5) e.title = 'Give your stay a title of at least 5 characters.';
    }
    if (i === 1) {
      if (d.address.trim().length < 5) e.address = 'Enter the full address (only shared with confirmed guests).';
      if (d.city.trim().length < 2) e.city = 'City is required.';
      if (d.latitude === null || d.longitude === null) e.pin = 'Place the pin on your home.';
    }
    if (i === 2) {
      const p = Number(d.pricePerNight);
      if (!Number.isFinite(p) || p < 100) e.pricePerNight = 'Price per night must be at least ₹100.';
      else if (p > 100000) e.pricePerNight = 'That price looks too high.';
      if (d.beds < 1) e.beds = 'Add at least one bed.';
    }
    if (i === 4) {
      if (d.images.length === 0) e.images = 'Add at least one photo. Listings with 5+ photos get more requests.';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function next() {
    if (!validate(step)) return;
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function locate() {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setLocating(false);
        set('latitude', Number(p.coords.latitude.toFixed(7)));
        set('longitude', Number(p.coords.longitude.toFixed(7)));
        setErrors((e) => ({ ...e, pin: '' }));
      },
      () => {
        setLocating(false);
        toast('Couldn’t get your location. Tap the map instead.', 'error');
      },
      { enableHighAccuracy: true, timeout: 12_000 }
    );
  }

  async function addPhotos(files: FileList | null) {
    if (!files?.length) return;
    const room = MAX_PHOTOS - d.images.length;
    const list = Array.from(files).slice(0, room);
    if (files.length > room) toast(`You can add ${room} more photo${room === 1 ? '' : 's'} (max ${MAX_PHOTOS}).`, 'error');
    setUploading((n) => n + list.length);
    for (const f of list) {
      try {
        const url = await uploadImage(await shrinkImage(f));
        setD((x) => ({ ...x, images: [...x.images, url].slice(0, MAX_PHOTOS) }));
        setErrors((e) => ({ ...e, images: '' }));
      } catch (e) {
        toast(errorMessage(e), 'error');
      } finally {
        setUploading((n) => n - 1);
      }
    }
  }

  async function save() {
    for (let i = 0; i < STEPS.length; i++) {
      if (!validate(i)) {
        setStep(i);
        return;
      }
    }
    const body: StayDraft = {
      ...d,
      title: d.title.trim(),
      description: d.description.trim(),
      address: d.address.trim(),
      area: d.area.trim(),
      city: d.city.trim(),
      houseRules: d.houseRules.trim(),
      latitude: d.latitude!,
      longitude: d.longitude!,
      pricePerNight: Number(d.pricePerNight),
    };
    setSaving(true);
    const res = await run(() => (editId ? homestayApi.updateStay(editId, body) : homestayApi.createStay(body)), {
      actionLabel: 'list your home',
    });
    setSaving(false);
    if (res) {
      toast(editId ? 'Listing updated' : 'Your stay is live 🎉');
      if (!editId) track('homestay_listing_created', { stay_type: body.stayType });
      router.push('/stays/host?tab=stays');
    }
  }

  if (loading) {
    return (
      <div className="container-x max-w-3xl space-y-4">
        <Skeleton className="h-8 w-1/2" />
        <Skeleton className="h-96 rounded-3xl" />
      </div>
    );
  }

  const last = step === STEPS.length - 1;
  const notVerified = summary && !summary.verification.isVerified;

  return (
    <div className="container-x max-w-3xl">
      <Link href="/stays/host?tab=stays" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white">
        <ArrowLeft className="h-4 w-4" /> Hosting
      </Link>
      <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl">{editId ? 'Edit your listing' : 'List your home'}</h1>

      {notVerified && !editId && (
        <Notice tone={summary.verification.status === 'PENDING' ? 'info' : 'warn'} className="mt-5 flex flex-wrap items-center gap-3">
          <ShieldCheck className="h-5 w-5 flex-shrink-0" />
          <span className="flex-1">
            {summary.verification.status === 'PENDING'
              ? 'Your ID check is under review. You can fill this in now and publish once approved.'
              : 'Hosts need a one-time ID check before publishing.'}
          </span>
          {summary.verification.status !== 'PENDING' && (
            <button type="button" onClick={() => openKyc('list your home')} className="font-bold underline underline-offset-4">
              Verify now
            </button>
          )}
        </Notice>
      )}

      {/* Progress */}
      <ol className="mt-8 grid grid-cols-5 gap-2" aria-label="Steps">
        {STEPS.map((s, i) => (
          <li key={s}>
            <button
              type="button"
              onClick={() => (i < step || editId ? setStep(i) : undefined)}
              className="group flex w-full flex-col gap-2 text-left"
              aria-current={i === step ? 'step' : undefined}
            >
              <span className={cn('h-1.5 rounded-full transition-colors', i <= step ? 'bg-brand-gold-500' : 'bg-white/10')} />
              <span className={cn('hidden text-xs font-semibold sm:block', i === step ? 'text-white' : i < step ? 'text-slate-400' : 'text-slate-600')}>
                {i < step && <Check className="mr-1 inline h-3 w-3" />}
                {s}
              </span>
            </button>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-sm text-slate-500 sm:hidden">
        Step {step + 1} of {STEPS.length}: <span className="font-semibold text-slate-300">{STEPS[step]}</span>
      </p>

      <div className="mt-8 rounded-3xl border border-white/[0.08] bg-ink-850 p-5 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.2 }}>
            {step === 0 && (
              <div className="space-y-6">
                <fieldset>
                  <legend className="mb-3 text-sm font-semibold text-slate-200">What will guests have?</legend>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {STAY_TYPES.map((t) => (
                      <button
                        key={t.value}
                        type="button"
                        aria-pressed={d.stayType === t.value}
                        onClick={() => set('stayType', t.value as StayType)}
                        className={cn(
                          'rounded-2xl border-2 p-4 text-left transition-colors',
                          d.stayType === t.value ? 'border-brand-gold-500 bg-brand-gold-500/[0.08]' : 'border-white/10 hover:border-white/25'
                        )}
                      >
                        <p className="font-bold text-white">{t.label}</p>
                        <p className="mt-1 text-xs text-slate-400">{t.blurb}</p>
                      </button>
                    ))}
                  </div>
                </fieldset>
                <Field label="Title" htmlFor="title" error={errors.title} hint={`${d.title.length}/120 · e.g. “Cosy room with balcony near Gachibowli”`}>
                  <input id="title" maxLength={120} value={d.title} onChange={(e) => set('title', e.target.value)} className={inputClass} />
                </Field>
                <Field label="Description" htmlFor="desc" hint="What makes your place special? The neighbourhood, the food, the view…">
                  <textarea
                    id="desc"
                    rows={5}
                    maxLength={2000}
                    value={d.description}
                    onChange={(e) => set('description', e.target.value)}
                    className={cn(inputClass, 'resize-y')}
                  />
                </Field>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-6">
                <Field label="Full address" htmlFor="addr" error={errors.address} hint="Shared only with guests after you confirm their booking.">
                  <textarea id="addr" rows={2} maxLength={500} value={d.address} onChange={(e) => set('address', e.target.value)} className={cn(inputClass, 'resize-none')} />
                </Field>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Area / locality" htmlFor="area" hint="Shown publicly">
                    <input id="area" maxLength={120} value={d.area} onChange={(e) => set('area', e.target.value)} className={inputClass} placeholder="e.g. Madhapur" />
                  </Field>
                  <Field label="City" htmlFor="city" error={errors.city}>
                    <input id="city" maxLength={80} value={d.city} onChange={(e) => set('city', e.target.value)} className={inputClass} placeholder="e.g. Hyderabad" />
                  </Field>
                </div>
                <div>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-slate-200">Pin your home</p>
                    <button type="button" onClick={locate} disabled={locating} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-gold-400">
                      {locating ? <Spinner className="h-4 w-4" /> : <LocateFixed className="h-4 w-4" />} Use my location
                    </button>
                  </div>
                  <PinMap
                    lat={d.latitude}
                    lng={d.longitude}
                    onChange={(la, ln) => {
                      set('latitude', Number(la.toFixed(7)));
                      set('longitude', Number(ln.toFixed(7)));
                      setErrors((e) => ({ ...e, pin: '' }));
                    }}
                  />
                  <p className={cn('mt-2 text-xs', errors.pin ? 'font-medium text-rose-400' : 'text-slate-500')}>
                    {errors.pin || 'Tap the map or drag the pin. Guests only see the approximate area until you confirm them.'}
                  </p>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div className="divide-y divide-white/[0.06] rounded-2xl border border-white/10 px-4">
                  <Stepper label="Guests" value={d.maxGuests} min={1} max={20} onChange={(n) => set('maxGuests', n)} />
                  <Stepper label="Bedrooms" value={d.bedrooms} min={0} max={20} onChange={(n) => set('bedrooms', n)} />
                  <Stepper label="Beds" value={d.beds} min={1} max={40} onChange={(n) => set('beds', n)} />
                  <Stepper label="Bathrooms" value={d.bathrooms} min={0} max={20} onChange={(n) => set('bathrooms', n)} />
                </div>
                <Field label="Price per night" htmlFor="price" error={errors.pricePerNight} hint="Guests pay you directly at check-in. SharingWala takes no commission.">
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-display text-lg font-bold text-slate-400">₹</span>
                    <input
                      id="price"
                      inputMode="numeric"
                      value={d.pricePerNight}
                      onChange={(e) => set('pricePerNight', e.target.value.replace(/\D/g, '').slice(0, 6))}
                      className={cn(inputClass, 'pl-9 font-display text-lg font-bold')}
                      placeholder="1500"
                    />
                  </div>
                </Field>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Check-in from" htmlFor="cin">
                    <input id="cin" type="time" value={d.checkInTime} onChange={(e) => set('checkInTime', e.target.value)} className={inputClass} />
                  </Field>
                  <Field label="Check-out by" htmlFor="cout">
                    <input id="cout" type="time" value={d.checkOutTime} onChange={(e) => set('checkOutTime', e.target.value)} className={inputClass} />
                  </Field>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <fieldset>
                  <legend className="mb-3 text-sm font-semibold text-slate-200">What do you offer?</legend>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {AMENITIES.map((a) => {
                      const on = d.amenities.includes(a.value);
                      return (
                        <button
                          key={a.value}
                          type="button"
                          aria-pressed={on}
                          onClick={() => set('amenities', on ? d.amenities.filter((x) => x !== a.value) : [...d.amenities, a.value])}
                          className={cn(
                            'flex min-h-[52px] items-center gap-2.5 rounded-2xl border-2 px-3 text-left text-sm font-semibold transition-colors',
                            on ? 'border-brand-gold-500 bg-brand-gold-500/[0.08] text-white' : 'border-white/10 text-slate-300 hover:border-white/25'
                          )}
                        >
                          <span aria-hidden="true">{a.emoji}</span> {a.label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
                <Field label="House rules (optional)" htmlFor="rules" hint="e.g. No smoking inside · Quiet after 10 pm · ID needed at check-in">
                  <textarea id="rules" rows={4} maxLength={2000} value={d.houseRules} onChange={(e) => set('houseRules', e.target.value)} className={cn(inputClass, 'resize-y')} />
                </Field>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-200">
                    Photos <span className="font-normal text-slate-500">({d.images.length}/{MAX_PHOTOS})</span>
                  </p>
                  <p className="text-xs text-slate-500">The first photo is your cover</p>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {d.images.map((src, i) => (
                    <div key={src} className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink-800">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={src} alt={`Photo ${i + 1}`} className="h-full w-full object-cover" />
                      {i === 0 && <span className="on-dark absolute left-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-bold text-white">Cover</span>}
                      <div className="on-dark absolute right-2 top-2 flex gap-1">
                        {i > 0 && (
                          <button
                            type="button"
                            aria-label="Make cover photo"
                            onClick={() => set('images', [src, ...d.images.filter((x) => x !== src)])}
                            className="grid h-8 w-8 place-items-center rounded-full bg-black/60 text-white hover:bg-black/80"
                          >
                            <Star className="h-4 w-4" />
                          </button>
                        )}
                        <button
                          type="button"
                          aria-label="Remove photo"
                          onClick={() => set('images', d.images.filter((x) => x !== src))}
                          className="grid h-8 w-8 place-items-center rounded-full bg-black/60 text-white hover:bg-black/80"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                  {Array.from({ length: uploading }, (_, i) => (
                    <div key={`u${i}`} className="grid aspect-[4/3] place-items-center rounded-2xl bg-ink-800">
                      <Spinner />
                    </div>
                  ))}
                  {d.images.length + uploading < MAX_PHOTOS && (
                    <button
                      type="button"
                      onClick={() => fileRef.current?.click()}
                      className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-white/15 text-sm font-semibold text-slate-400 transition-colors hover:border-brand-gold-500/60 hover:text-white"
                    >
                      <ImagePlus className="h-7 w-7" /> Add photos
                    </button>
                  )}
                </div>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) => {
                    addPhotos(e.target.files);
                    e.target.value = '';
                  }}
                />
                {errors.images && <p className="text-sm font-medium text-rose-400">{errors.images}</p>}

                {/* Preview */}
                {d.images.length > 0 && (
                  <div className="mt-6 rounded-2xl bg-white/[0.04] p-4 text-sm text-slate-300">
                    <p className="font-bold text-white">{d.title || 'Your stay'}</p>
                    <p className="text-slate-400">
                      {[d.area, d.city].filter(Boolean).join(', ')} · {d.maxGuests} guests · {inr(Number(d.pricePerNight) || 0)} / night
                    </p>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="sticky bottom-0 z-30 -mx-5 mt-6 flex items-center justify-between gap-3 border-t border-white/[0.08] bg-ink-950/95 px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-xl sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:px-0 sm:backdrop-blur-none">
        <Button variant="ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} leftIcon={<ArrowLeft className="h-4 w-4" />}>
          Back
        </Button>
        {last || editId ? (
          <div className="flex gap-2">
            {editId && !last && (
              <Button variant="secondary" onClick={next} rightIcon={<ArrowRight className="h-4 w-4" />}>
                Next
              </Button>
            )}
            <Button onClick={save} isLoading={saving} disabled={uploading > 0 || saving}>
              {editId ? 'Save changes' : 'Publish listing'}
            </Button>
          </div>
        ) : (
          <Button onClick={next} rightIcon={<ArrowRight className="h-4 w-4" />}>
            Next
          </Button>
        )}
      </div>
    </div>
  );
}
