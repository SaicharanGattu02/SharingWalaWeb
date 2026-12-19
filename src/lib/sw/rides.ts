'use client';

import { api, ApiError } from './api';
import { titleCase } from './chat';

/** Carpool / bikepool rides (backend /user/rides/*). Offering rides stays in the app. */

export type RideMode = 'carpool' | 'bikepool';
export type RequestStatus = 'none' | 'pending' | 'accepted' | 'rejected' | 'cancelled' | 'completed';

export type Ride = {
  id: string;
  scheduleOnly?: boolean;
  returnTime?: string | null;
  driverId: string;
  driverName: string;
  driverAvatar: string;
  rating: number;
  totalRides: number;
  isVerified: boolean;
  origin: string;
  destination: string;
  departureTime: string;
  date: string;
  mode: RideMode;
  rideType: 'recurring' | 'oneTime';
  availableSeats: number;
  totalSeats: number;
  vehicleName: string;
  vehicleColor: string;
  notes: string;
  status: string;
  isExpired: boolean;
  meetingPoint: string;
  isWomenOnly: boolean;
  pricePerSeat: number;
  isFree: boolean;
  requestStatus?: RequestStatus;
  isRequestSent?: boolean;
  userBooking?: { bookingId: string; status: RequestStatus; seatsRequested: number; totalFare: number; notes: string } | null;
  /** My rides only */
  bookingId?: string;
  seatsBooked?: number;
  bookingStatus?: string;
};

export type RideDetails = Ride & {
  stopsTimeline: { id: string; name: string; sequence: number; type: string; time: string | null }[];
  canSubmitFeedback: boolean;
  isFeedbackSubmitted: boolean;
  userFeedback: { rating: number; comment: string } | null;
};

export type RideSearch = {
  origin?: string;
  destination?: string;
  originLat?: number;
  originLng?: number;
  destLat?: number;
  destLng?: number;
  date?: string;
  mode?: RideMode | 'all';
  womenOnly?: boolean;
};

export type Place = { placeId: string; name: string; address?: string; fullText: string };
export type PlacePoint = { name: string; latitude: number; longitude: number };

const qs = (o: Record<string, unknown>) => {
  const p = new URLSearchParams();
  Object.entries(o).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '' && v !== false) p.set(k, String(v));
  });
  const s = p.toString();
  return s ? `?${s}` : '';
};

/** Rides arrive as an array or wrapped in {rides|items}. */
const asList = (d: unknown): Ride[] => {
  if (Array.isArray(d)) return d as Ride[];
  const o = (d ?? {}) as Record<string, unknown>;
  return (o.rides || o.items || o.results || []) as Ride[];
};

// Older APIs expose schedule IDs in search but only resolve dated rides by ID.
function normalizeSchedule(raw: Ride): Ride {
  const ride = withName(raw);
  if (ride.scheduleOnly || ride.rideType !== 'recurring' || !/^Recurring \(/i.test(ride.date)) return ride;
  return { ...ride, scheduleOnly: true, status: 'scheduled', meetingPoint: '', notes: '' };
}

/** Driver names start with a capital letter, as in the app. */
const withName = <T extends Ride>(ride: T): T => ({ ...ride, driverName: titleCase(ride.driverName) || ride.driverName });

export const ridesApi = {
  search: async (q: RideSearch) => {
    const res = await api<unknown>(`/user/rides/search${qs({ ...q, mode: q.mode === 'all' ? undefined : q.mode })}`);
    return asList(res.data).map(normalizeSchedule);
  },
  ride: async (id: string): Promise<RideDetails> => {
    try {
      return withName((await api<RideDetails>(`/user/rides/${encodeURIComponent(id)}`)).data);
    } catch (error) {
      if (!(error instanceof ApiError) || error.status !== 404) throw error;
      const schedules = await ridesApi.search({});
      const schedule = schedules.find(item => item.id === id && item.scheduleOnly && !item.isExpired);
      if (!schedule) throw error;
      return { ...schedule, stopsTimeline: [], canSubmitFeedback: false, isFeedbackSubmitted: false, userFeedback: null };
    }
  },
  requestSeat: (id: string, body: { seats: number; pickupPoint?: string; dropoffPoint?: string; notes?: string }) =>
    api<unknown>(`/user/rides/${encodeURIComponent(id)}/request-seat`, { method: 'POST', body }),
  myRides: async () => {
    const res = await api<{ requested?: Ride[]; history?: Ride[] }>('/user/my-rides');
    return { requested: (res.data?.requested ?? []).map(withName), history: (res.data?.history ?? []).map(withName) };
  },
  feedback: (id: string, body: { rating: number; comment?: string }) =>
    api<unknown>(`/user/rides/${encodeURIComponent(id)}/feedback`, { method: 'POST', body }),
};

/** Google Places search through the backend (works signed out). */
export const placesApi = {
  autocomplete: async (input: string, near?: { latitude: number; longitude: number }) => {
    const res = await api<Place[]>('/maps/autocomplete', {
      method: 'POST',
      body: { input, ...(near ? { latitude: near.latitude, longitude: near.longitude } : {}) },
    });
    return Array.isArray(res.data) ? res.data : [];
  },
  details: async (placeId: string): Promise<PlacePoint> => {
    const res = await api<{ name: string; formattedAddress: string; latitude: number; longitude: number }>(
      `/maps/place-details${qs({ placeId })}`
    );
    return { name: res.data.name || res.data.formattedAddress, latitude: res.data.latitude, longitude: res.data.longitude };
  },
};

export const MODE_LABEL: Record<RideMode, string> = { carpool: 'Car', bikepool: 'Bike' };

export const REQUEST_LABEL: Record<string, { label: string; tone: string }> = {
  pending: { label: 'Waiting for driver', tone: 'border-amber-400/30 bg-amber-400/10 text-amber-300' },
  accepted: { label: 'Seat confirmed', tone: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300' },
  rejected: { label: 'Declined', tone: 'border-rose-400/30 bg-rose-400/10 text-rose-300' },
  declined: { label: 'Declined', tone: 'border-rose-400/30 bg-rose-400/10 text-rose-300' },
  cancelled: { label: 'Cancelled', tone: 'border-white/10 bg-white/[0.05] text-slate-400' },
  completed: { label: 'Completed', tone: 'border-sky-400/30 bg-sky-400/10 text-sky-300' },
};
