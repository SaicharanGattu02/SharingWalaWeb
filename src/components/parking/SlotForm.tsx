'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { ImagePlus, LocateFixed, Star, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Field, Notice, Skeleton, Spinner, inputClass, useToast } from '@/components/sw/ui';
import { PageTitle, SignedIn } from '@/components/stays/Gate';
import { useKyc } from '@/components/stays/Kyc';
import { errorMessage, shrinkImage, uploadImage } from '@/lib/sw/api';
import { VEHICLES, WEEK_HOURS, MONTH_HOURS, parkingApi, type SlotDraft, type VehicleType } from '@/lib/sw/parking';
import { inr } from '@/lib/sw/homestay';
import { track } from '@/lib/firebase';
import { cn } from '@/lib/utils';

const PinMap = dynamic(() => import('@/components/stays/PinMap').then((m) => m.PinMap), {
  ssr: false,
  loading: () => <Skeleton className="h-72 w-full" />,
});

const MAX_PHOTOS = 6;

const EMPTY: Omit<SlotDraft, 'latitude' | 'longitude'> & { latitude: number | null; longitude: number | null } = {
  title: '',
  address: '',
  latitude: null,
  longitude: null,
  vehicleTypes: ['car'],
  pricePerHour: 30,
  allowWeekly: true,
  weeklyDiscountPercent: 15,
  allowMonthly: true,
  monthlyDiscountPercent: 25,
  images: [],
  description: '',
  isAvailable: true,
};

export function SlotFormView({ editId }: { editId?: string }) {
  return (
    <SignedIn title="List your parking" body="Sign in to list a parking space and start earning." browse={{ href: '/parking', label: 'Find parking' }}>
      <Form editId={editId} />
    </SignedIn>
  );
}

function Form({ editId }: { editId?: string }) {
  const router = useRouter();
  const toast = useToast();
  const { run } = useKyc();
  const [d, setD] = useState(EMPTY);
  const [loaded, setLoaded] = useState(!editId);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [uploading, setUploading] = useState(0);
  const [saving, setSaving] = useState(false);
  const [locating, setLocating] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!editId) return;
    parkingApi
      .slot(editId)
      .then((s) => {
        setD({
          title: s.title,
          address: s.address,
          latitude: s.latitude,
          longitude: s.longitude,
          vehicleTypes: s.vehicleTypes,
          pricePerHour: s.pricePerHour,
          allowWeekly: s.allowWeekly,
          weeklyDiscountPercent: s.weeklyDiscountPercent,
          allowMonthly: s.allowMonthly,
          monthlyDiscountPercent: s.monthlyDiscountPercent,
          images: s.images,
          description: s.description,
          isAvailable: s.isAvailable,
        });
        setLoaded(true);
      })
      .catch((e) => {
        toast(errorMessage(e), 'error');
        router.replace('/parking/host');
      });
  }, [editId, router, toast]);

  const set = <K extends keyof typeof d>(k: K, v: (typeof d)[K]) => {
    setD((x) => ({ ...x, [k]: v }));
    setErrors((e) => ({ ...e, [k]: '' }));
  };

  const locate = () => {
    if (!navigator.geolocation) return toast('Location isn’t available in this browser.', 'error');
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setLocating(false);
        set('latitude', p.coords.latitude);
        setD((x) => ({ ...x, longitude: p.coords.longitude }));
      },
      () => {
        setLocating(false);
        toast('Allow location access, or tap the map to drop the pin.', 'error');
      },
      { enableHighAccuracy: true, timeout: 12_000 }
    );
  };

  const addPhotos = async (files: FileList | null) => {
    if (!files?.length) return;
    const room = MAX_PHOTOS - d.images.length;
    const list = Array.from(files).slice(0, room);
    if (files.length > room) toast(`You can add ${room} more photo${room === 1 ? '' : 's'} (max ${MAX_PHOTOS}).`, 'error');
    setUploading((n) => n + list.length);
    for (const f of list) {
      try {
        const url = await uploadImage(await shrinkImage(f));
        setD((x) => ({ ...x, images: [...x.images, url].slice(0, MAX_PHOTOS) }));
      } catch (e) {
        toast(errorMessage(e), 'error');
      } finally {
        setUploading((n) => n - 1);
      }
    }
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!d.title.trim()) e.title = 'Give your space a short name.';
    if (d.address.trim().length < 3) e.address = 'Enter the address so drivers can find it.';
    if (d.latitude == null || d.longitude == null) e.pin = 'Drop the pin on the map.';
    if (!d.vehicleTypes.length) e.vehicleTypes = 'Pick at least one vehicle type.';
    if (!(d.pricePerHour > 0)) e.pricePerHour = 'Set a price per hour.';
    setErrors(e);
    if (Object.keys(e).length) {
      document.getElementById(`f-${Object.keys(e)[0]}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return false;
    }
    return true;
  };

  const save = async () => {
    if (!validate()) return;
    setSaving(true);
    const body: SlotDraft = {
      ...d,
      title: d.title.trim(),
      address: d.address.trim(),
      description: d.description.trim(),
      latitude: d.latitude!,
      longitude: d.longitude!,
    };
    const res = await run(() => (editId ? parkingApi.updateSlot(editId, body) : parkingApi.createSlot(body)), {
      loginReason: 'Sign in to list your parking',
      actionLabel: 'list parking',
    });
    setSaving(false);
    if (res) {
      if (!editId) track('parking_listing_created', { vehicles: body.vehicleTypes.join(',') });
      toast(editId ? 'Parking space updated' : 'Your parking space is live 🎉');
      router.push('/parking/host');
    }
  };

  if (!loaded) {
    return (
      <div className="container-x max-w-3xl space-y-4">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-96" />
      </div>
    );
  }

  const weekly = d.pricePerHour * WEEK_HOURS * (1 - d.weeklyDiscountPercent / 100);
  const monthly = d.pricePerHour * MONTH_HOURS * (1 - d.monthlyDiscountPercent / 100);
  const card = 'rounded-3xl border border-white/[0.08] bg-ink-850 p-5 sm:p-6';

  return (
    <div className="container-x max-w-3xl pb-28">
      <PageTitle eyebrow="Parking" title={editId ? 'Edit parking space' : 'List your parking space'} />

      <div className="mt-8 space-y-6">
        <section className={card}>
          <h2 className="font-display text-lg font-bold text-white">Basics</h2>
          <div className="mt-4 space-y-4">
            <Field label="Name" error={errors.title} htmlFor="f-title">
              <input id="f-title" value={d.title} onChange={(e) => set('title', e.target.value)} maxLength={150} className={inputClass} placeholder="e.g. Covered basement slot near metro" />
            </Field>
            <Field label="Vehicles you can fit" error={errors.vehicleTypes}>
              <div id="f-vehicleTypes" className="flex flex-wrap gap-2">
                {VEHICLES.map((v) => {
                  const on = d.vehicleTypes.includes(v.value);
                  return (
                    <button
                      key={v.value}
                      type="button"
                      aria-pressed={on}
                      onClick={() => set('vehicleTypes', on ? d.vehicleTypes.filter((x) => x !== v.value) : ([...d.vehicleTypes, v.value] as VehicleType[]))}
                      className={cn('rounded-full border px-4 py-2 text-sm font-semibold', on ? 'border-brand-gold-500/60 bg-brand-gold-500/10 text-brand-gold-400' : 'border-white/10 text-slate-300')}
                    >
                      {v.emoji} {v.label}
                    </button>
                  );
                })}
              </div>
            </Field>
            <Field label="About the space" hint="Optional: covered or open, gate timings, how to find it.">
              <textarea value={d.description} onChange={(e) => set('description', e.target.value)} maxLength={1000} rows={3} className={inputClass} />
            </Field>
          </div>
        </section>

        <section className={card}>
          <h2 className="font-display text-lg font-bold text-white">Location</h2>
          <div className="mt-4 space-y-4">
            <Field label="Address" error={errors.address} htmlFor="f-address">
              <input id="f-address" value={d.address} onChange={(e) => set('address', e.target.value)} maxLength={500} className={inputClass} placeholder="Building, street, area, city" />
            </Field>
            <div id="f-pin">
              <div className="mb-2 flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-slate-300">Pin the exact spot</p>
                <Button size="sm" variant="secondary" onClick={locate} isLoading={locating} leftIcon={<LocateFixed className="h-4 w-4" />}>
                  Use my location
                </Button>
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/[0.08]">
                <PinMap lat={d.latitude} lng={d.longitude} onChange={(lat, lng) => (set('latitude', lat), setD((x) => ({ ...x, longitude: lng })), setErrors((e) => ({ ...e, pin: '' })))} />
              </div>
              {errors.pin && <p className="mt-2 text-sm text-rose-300">{errors.pin}</p>}
            </div>
          </div>
        </section>

        <section className={card}>
          <h2 className="font-display text-lg font-bold text-white">Price</h2>
          <div className="mt-4 space-y-4">
            <Field label="Price per hour (₹)" error={errors.pricePerHour} htmlFor="f-pricePerHour">
              <input id="f-pricePerHour" type="number" inputMode="decimal" min={1} value={d.pricePerHour || ''} onChange={(e) => set('pricePerHour', Number(e.target.value))} className={inputClass} />
            </Field>
            {(
              [
                { k: 'Weekly', on: 'allowWeekly', pct: 'weeklyDiscountPercent', price: weekly },
                { k: 'Monthly', on: 'allowMonthly', pct: 'monthlyDiscountPercent', price: monthly },
              ] as const
            ).map((p) => (
              <div key={p.k} className="rounded-2xl border border-white/[0.08] p-4">
                <label className="flex cursor-pointer items-center justify-between gap-3">
                  <span>
                    <span className="block font-semibold text-white">{p.k} plan</span>
                    <span className="text-sm text-slate-500">{d[p.on] ? `${inr(p.price)} per ${p.k === 'Weekly' ? 'week' : 'month'}` : 'Off'}</span>
                  </span>
                  <input type="checkbox" checked={d[p.on]} onChange={(e) => set(p.on, e.target.checked)} className="h-5 w-5 accent-[#f5b301]" />
                </label>
                {d[p.on] && (
                  <label className="mt-3 flex items-center gap-3 text-sm text-slate-400">
                    Discount
                    <input type="range" min={0} max={60} step={5} value={d[p.pct]} onChange={(e) => set(p.pct, Number(e.target.value))} className="flex-1 accent-[#f5b301]" />
                    <span className="w-10 text-right font-semibold text-white">{d[p.pct]}%</span>
                  </label>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className={card}>
          <h2 className="font-display text-lg font-bold text-white">Photos</h2>
          <p className="mt-1 text-sm text-slate-500">Clear photos get more bookings. Up to {MAX_PHOTOS}; the first is the cover.</p>
          <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
            {d.images.map((src, i) => (
              <div key={src} className="group relative aspect-square overflow-hidden rounded-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={`Photo ${i + 1}`} className="h-full w-full object-cover" />
                {i === 0 && <span className="on-dark absolute left-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-bold text-white">Cover</span>}
                <div className="on-dark absolute right-2 top-2 flex gap-1">
                  {i > 0 && (
                    <button type="button" aria-label="Make cover" onClick={() => set('images', [src, ...d.images.filter((x) => x !== src)])} className="grid h-8 w-8 place-items-center rounded-full bg-black/60 text-white">
                      <Star className="h-4 w-4" />
                    </button>
                  )}
                  <button type="button" aria-label="Remove photo" onClick={() => set('images', d.images.filter((x) => x !== src))} className="grid h-8 w-8 place-items-center rounded-full bg-black/60 text-white">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
            {Array.from({ length: uploading }).map((_, i) => (
              <div key={`u${i}`} className="grid aspect-square place-items-center rounded-2xl border border-white/[0.08]">
                <Spinner />
              </div>
            ))}
            {d.images.length + uploading < MAX_PHOTOS && (
              <button type="button" onClick={() => fileRef.current?.click()} className="grid aspect-square place-items-center rounded-2xl border-2 border-dashed border-white/15 text-slate-400 transition hover:border-brand-gold-500/50 hover:text-brand-gold-400">
                <span className="text-center text-xs font-semibold">
                  <ImagePlus className="mx-auto mb-1 h-6 w-6" /> Add photos
                </span>
              </button>
            )}
          </div>
          <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={(e) => (void addPhotos(e.target.files), (e.target.value = ''))} />
        </section>

        {!editId && <Notice tone="info">You’ll do a quick one-time ID check before your space goes live. It keeps everyone safe.</Notice>}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/[0.08] bg-ink-950/95 backdrop-blur">
        <div className="container-x flex max-w-3xl items-center justify-between gap-3 py-3">
          <Button variant="ghost" href="/parking/host">
            Cancel
          </Button>
          <Button onClick={save} isLoading={saving} disabled={uploading > 0}>
            {editId ? 'Save changes' : 'Publish space'}
          </Button>
        </div>
      </div>
    </div>
  );
}
