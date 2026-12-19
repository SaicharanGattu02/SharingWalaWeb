'use client';

import { apiNamed as api } from './chat';

/** Parking (backend /parking/*). Browsing is public; booking and hosting need sign-in + ID check. */

export type VehicleType = 'bike' | 'car' | 'other';
export type PlanType = 'hourly' | 'weekly' | 'monthly';

export type Slot = {
  id: string;
  ownerId: string;
  ownerName: string;
  title: string;
  address: string;
  latitude: number;
  longitude: number;
  vehicleTypes: VehicleType[];
  pricePerHour: number;
  allowWeekly: boolean;
  weeklyDiscountPercent: number;
  weeklyPrice: number;
  allowMonthly: boolean;
  monthlyDiscountPercent: number;
  monthlyPrice: number;
  images: string[];
  description: string;
  isAvailable: boolean;
  distanceKm: number | null;
  occupiedNow?: boolean;
  occupiedUntil?: string | null;
};

export type MySlot = Slot & { pendingBookingCount: number; activeBookingCount: number; upcomingBookingCount: number };

export type ParkingBooking = {
  id: string;
  slotId: string;
  slotTitle: string;
  slotAddress: string;
  slotImage: string | null;
  ownerId: string;
  ownerName: string;
  customerId: string | null;
  customerName: string | null;
  customerKycVerified: boolean;
  latitude: number;
  longitude: number;
  vehicleType: VehicleType;
  bookingDate: string;
  endAt: string;
  isVacated: boolean;
  rejectedReason: string | null;
  durationHours: number;
  planType: PlanType;
  planCount: number;
  discountPercent: number;
  pricePerHour: number;
  extensionAmount: number;
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'rejected';
  phase: 'pending' | 'upcoming' | 'active' | 'ended' | 'vacated' | 'cancelled' | 'rejected' | 'completed';
  canAccept: boolean;
  canReject: boolean;
  canExtend: boolean;
  canVacate: boolean;
  canManualVacate: boolean;
  canCancel: boolean;
  createdAt: string;
};

export type SlotDraft = {
  title: string;
  address: string;
  latitude: number;
  longitude: number;
  vehicleTypes: VehicleType[];
  pricePerHour: number;
  allowWeekly: boolean;
  weeklyDiscountPercent: number;
  allowMonthly: boolean;
  monthlyDiscountPercent: number;
  images: string[];
  description: string;
  isAvailable: boolean;
};

export type Availability = {
  isAvailable: boolean;
  rangeAvailable?: boolean;
  conflict?: { startIso: string; endIso: string } | null;
};

export const WEEK_HOURS = 7 * 24;
export const MONTH_HOURS = 30 * 24;
export const MAX_HOURLY = 168;

export const VEHICLES: { value: VehicleType; label: string; emoji: string }[] = [
  { value: 'car', label: 'Car', emoji: '🚗' },
  { value: 'bike', label: 'Bike / scooter', emoji: '🛵' },
  { value: 'other', label: 'Other', emoji: '🚐' },
];

export const PHASE: Record<ParkingBooking['phase'], { label: string; tone: string }> = {
  pending: { label: 'Waiting for owner', tone: 'border-amber-400/30 bg-amber-400/10 text-amber-300' },
  upcoming: { label: 'Confirmed', tone: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300' },
  active: { label: 'Parked now', tone: 'border-sky-400/30 bg-sky-400/10 text-sky-300' },
  ended: { label: 'Time up', tone: 'border-amber-400/30 bg-amber-400/10 text-amber-300' },
  vacated: { label: 'Completed', tone: 'border-white/10 bg-white/[0.05] text-slate-400' },
  completed: { label: 'Completed', tone: 'border-white/10 bg-white/[0.05] text-slate-400' },
  cancelled: { label: 'Cancelled', tone: 'border-white/10 bg-white/[0.05] text-slate-400' },
  rejected: { label: 'Declined', tone: 'border-rose-400/30 bg-rose-400/10 text-rose-300' },
};

/** Plan → hours booked and price before the slot's discount is applied. */
export function quote(slot: Pick<Slot, 'pricePerHour' | 'weeklyPrice' | 'monthlyPrice'>, plan: PlanType, count: number) {
  if (plan === 'weekly') return { hours: count * WEEK_HOURS, total: slot.weeklyPrice * count };
  if (plan === 'monthly') return { hours: count * MONTH_HOURS, total: slot.monthlyPrice * count };
  return { hours: count, total: slot.pricePerHour * count };
}

export const parkingApi = {
  slots: async (q: { lat?: number; lng?: number; query?: string; vehicleType?: VehicleType }) =>
    (await api<Slot[]>('/parking/slots', { query: q })).data ?? [],
  slot: async (id: string) => (await api<Slot>(`/parking/slots/${encodeURIComponent(id)}`)).data,
  availability: async (id: string, startIso: string, durationHours: number) =>
    (
      await api<Availability>(`/parking/slots/${encodeURIComponent(id)}/availability`, {
        query: { startIso, durationHours, tzOffset: -new Date().getTimezoneOffset() },
      })
    ).data,
  book: (body: { slotId: string; vehicleType: VehicleType; bookingDate: string; durationHours: number; planType: PlanType; planCount: number }) =>
    api<ParkingBooking>('/parking/bookings', { method: 'POST', body }),
  myBookings: async () => (await api<ParkingBooking[]>('/parking/my-bookings')).data ?? [],
  cancel: (id: string) => api<ParkingBooking>(`/parking/bookings/${encodeURIComponent(id)}/cancel`, { method: 'POST' }),
  vacate: (id: string) => api<ParkingBooking>(`/parking/bookings/${encodeURIComponent(id)}/vacate`, { method: 'POST' }),
  accept: (id: string) => api<ParkingBooking>(`/parking/bookings/${encodeURIComponent(id)}/accept`, { method: 'POST' }),
  reject: (id: string, reason?: string) =>
    api<ParkingBooking>(`/parking/bookings/${encodeURIComponent(id)}/reject`, { method: 'POST', body: { reason } }),
  mySlots: async () => (await api<MySlot[]>('/parking/my-slots')).data ?? [],
  slotBookings: async (slotId: string, type: 'requests' | 'active' | 'past' | 'all' = 'all') =>
    (
      await api<{ bookings: ParkingBooking[]; counts: Record<string, number> }>(`/parking/slots/${encodeURIComponent(slotId)}/bookings`, {
        query: { type, limit: 30 },
      })
    ).data,
  createSlot: (body: SlotDraft) => api<Slot>('/parking/slots', { method: 'POST', body }),
  updateSlot: (id: string, body: Partial<SlotDraft>) => api<Slot>(`/parking/slots/${encodeURIComponent(id)}`, { method: 'PUT', body }),
  deleteSlot: (id: string) => api<unknown>(`/parking/slots/${encodeURIComponent(id)}`, { method: 'DELETE' }),
};
