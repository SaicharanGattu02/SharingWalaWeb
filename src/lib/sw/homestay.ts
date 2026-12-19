'use client';

import { apiNamed as api } from './chat';

export type StayType = 'ENTIRE_HOME' | 'PRIVATE_ROOM' | 'SHARED_ROOM';
export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'CHECKED_IN' | 'COMPLETED' | 'CANCELLED' | 'REJECTED';

export type Person = { id: string; displayName: string; avatarUrl: string | null; phone?: string | null; memberSince?: string };

export type Stay = {
  id: string;
  title: string;
  description: string;
  stayType: StayType;
  area: string;
  city: string;
  locationLabel: string;
  latitude: number;
  longitude: number;
  isExactLocation: boolean;
  address: string | null;
  distanceKm: number | null;
  pricePerNight: number;
  maxGuests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  amenities: string[];
  houseRules: string;
  checkInTime: string;
  checkOutTime: string;
  images: string[];
  coverImage: string | null;
  rating: number | null;
  ratingCount: number;
  isNew: boolean;
  isActive: boolean;
  isSuspended: boolean;
  paymentNote: string;
  host: Person | null;
  isOwnStay: boolean;
};

export type Review = { id: string; rating: number; comment: string; createdAt: string; reviewer: Person | null };

export type StayDetails = Stay & {
  unavailableDates: string[];
  hostStaysCompleted: number;
  recentReviews: Review[];
  limits: { maxNights: number; maxAdvanceDays: number };
};

export type MyStay = Stay & {
  blockedDates: string[];
  suspendedReason: string | null;
  pendingRequests: number;
  upcomingBookings: number;
};

export type Booking = {
  id: string;
  status: BookingStatus;
  statusLabel: string;
  role: 'host' | 'guest';
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  pricePerNight: number;
  totalAmount: number;
  paymentNote: string;
  messageToHost: string;
  rejectedReason: string | null;
  cancelReason: string | null;
  cancelledBy: 'guest' | 'host' | 'admin' | null;
  createdAt: string;
  acceptedAt: string | null;
  checkedInAt: string | null;
  completedAt: string | null;
  stay: Stay | null;
  guest: Person | null;
  review: { rating: number; comment: string; createdAt: string } | null;
  actions: {
    canAccept: boolean;
    canReject: boolean;
    canCancel: boolean;
    canCheckIn: boolean;
    canComplete: boolean;
    canReview: boolean;
    canChat: boolean;
    canCall: boolean;
  };
};

export type Quote = {
  nights: number;
  guests: number;
  pricePerNight: number;
  totalAmount: number;
  available: boolean;
  message: string;
  paymentNote: string;
};

export type Summary = {
  verification: { isVerified: boolean; status: string };
  isHost: boolean;
  host: { listings: number; activeListings: number; pendingRequests: number; upcomingBookings: number };
  guest?: { upcomingTrips?: number; pendingRequests?: number };
};

export type StayDraft = {
  title: string;
  description: string;
  stayType: StayType;
  address: string;
  area: string;
  city: string;
  latitude: number;
  longitude: number;
  pricePerNight: number;
  maxGuests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  amenities: string[];
  houseRules: string;
  checkInTime: string;
  checkOutTime: string;
  images: string[];
  isActive?: boolean;
};

export type SearchQuery = {
  query?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  stayType?: StayType | '';
  maxPrice?: number;
  sort?: 'recommended' | 'distance' | 'price_low' | 'price_high' | 'rating';
  lat?: number;
  lng?: number;
  page?: number;
  limit?: number;
};

export const STAY_TYPES: { value: StayType; label: string; blurb: string }[] = [
  { value: 'ENTIRE_HOME', label: 'Entire home', blurb: 'The whole place is yours' },
  { value: 'PRIVATE_ROOM', label: 'Private room', blurb: 'Your own room in the host’s home' },
  { value: 'SHARED_ROOM', label: 'Shared room', blurb: 'Share a room, save more' },
];
export const stayTypeLabel = (t: StayType) => STAY_TYPES.find((s) => s.value === t)?.label ?? t;

export const AMENITIES: { value: string; label: string; emoji: string }[] = [
  { value: 'wifi', label: 'Wi-Fi', emoji: '📶' },
  { value: 'ac', label: 'Air conditioning', emoji: '❄️' },
  { value: 'parking', label: 'Parking', emoji: '🅿️' },
  { value: 'kitchen', label: 'Kitchen', emoji: '🍳' },
  { value: 'tv', label: 'TV', emoji: '📺' },
  { value: 'hot_water', label: 'Hot water', emoji: '🚿' },
  { value: 'washing_machine', label: 'Washing machine', emoji: '🧺' },
  { value: 'home_food', label: 'Home food', emoji: '🍛' },
  { value: 'power_backup', label: 'Power backup', emoji: '🔋' },
  { value: 'workspace', label: 'Workspace', emoji: '💻' },
  { value: 'cctv', label: 'CCTV', emoji: '📹' },
  { value: 'pet_friendly', label: 'Pet friendly', emoji: '🐾' },
  { value: 'family_friendly', label: 'Family friendly', emoji: '👨‍👩‍👧' },
  { value: 'women_only', label: 'Women only', emoji: '👩' },
];
export const amenity = (v: string) => AMENITIES.find((a) => a.value === v) ?? { value: v, label: v, emoji: '•' };

/* ---------------------------------- dates --------------------------------- */
export const ymd = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const parseYmd = (s: string) => {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
};
export const addDays = (s: string, n: number) => {
  const d = parseYmd(s);
  d.setDate(d.getDate() + n);
  return ymd(d);
};
export const nightsBetween = (a: string, b: string) => Math.round((parseYmd(b).getTime() - parseYmd(a).getTime()) / 86_400_000);
/** Today in India, whatever the visitor's clock says. */
export const todayIst = () => {
  const now = new Date(Date.now() + (330 + new Date().getTimezoneOffset()) * 60_000);
  return ymd(now);
};
export const fmtDate = (s: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' }) =>
  parseYmd(s).toLocaleDateString('en-IN', opts);
export const fmtRange = (a: string, b: string) =>
  `${fmtDate(a, { weekday: 'short', day: 'numeric', month: 'short' })} → ${fmtDate(b, { weekday: 'short', day: 'numeric', month: 'short' })}`;
export const fmtTime = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  const d = new Date(2000, 0, 1, h, m);
  return d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
};
export const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');

export const STATUS_TONE: Record<BookingStatus, string> = {
  PENDING: 'bg-amber-400/15 text-amber-300 ring-amber-400/30',
  CONFIRMED: 'bg-emerald-400/15 text-emerald-300 ring-emerald-400/30',
  CHECKED_IN: 'bg-sky-400/15 text-sky-300 ring-sky-400/30',
  COMPLETED: 'bg-slate-400/15 text-slate-300 ring-slate-400/30',
  CANCELLED: 'bg-rose-400/15 text-rose-300 ring-rose-400/30',
  REJECTED: 'bg-rose-400/15 text-rose-300 ring-rose-400/30',
};

/* ----------------------------------- api ---------------------------------- */
const H = '/homestay';
export const homestayApi = {
  summary: () => api<Summary>(`${H}/summary`).then((r) => r.data),
  search: (q: SearchQuery, signal?: AbortSignal) =>
    api<Stay[]>(`${H}/stays`, { query: q as Record<string, string | number | undefined>, signal }),
  stay: (id: string) => api<StayDetails>(`${H}/stays/${id}`).then((r) => r.data),
  reviews: (id: string, page = 1) => api<Review[]>(`${H}/stays/${id}/reviews`, { query: { page, limit: 20 } }),
  quote: (id: string, checkIn: string, checkOut: string, guests: number) =>
    api<Quote>(`${H}/stays/${id}/quote`, { query: { checkIn, checkOut, guests } }).then((r) => r.data),

  myStays: () => api<MyStay[]>(`${H}/my-stays`).then((r) => r.data),
  createStay: (d: StayDraft) => api<MyStay>(`${H}/stays`, { method: 'POST', body: d }).then((r) => r.data),
  updateStay: (id: string, d: Partial<StayDraft>) => api<MyStay>(`${H}/stays/${id}`, { method: 'PUT', body: d }).then((r) => r.data),
  setActive: (id: string, isActive: boolean) => api(`${H}/stays/${id}/active`, { method: 'PATCH', body: { isActive } }),
  setBlocked: (id: string, dates: string[]) => api(`${H}/stays/${id}/blocked-dates`, { method: 'PUT', body: { dates } }),
  deleteStay: (id: string) => api(`${H}/stays/${id}`, { method: 'DELETE' }),

  hostBookings: (status?: string, page = 1) => api<Booking[]>(`${H}/hosting/bookings`, { query: { status, page, limit: 30 } }),
  myTrips: (status?: string, page = 1) => api<Booking[]>(`${H}/my-trips`, { query: { status, page, limit: 30 } }),
  booking: (id: string) => api<Booking>(`${H}/bookings/${id}`).then((r) => r.data),
  book: (b: { stayId: string; checkIn: string; checkOut: string; guests: number; messageToHost?: string }) =>
    api<Booking>(`${H}/bookings`, { method: 'POST', body: b }),
  act: (id: string, action: 'accept' | 'reject' | 'cancel' | 'check-in' | 'complete', reason?: string) =>
    api<Booking>(`${H}/bookings/${id}/${action}`, { method: 'POST', body: reason ? { reason } : {} }),
  review: (id: string, rating: number, comment: string) =>
    api(`${H}/bookings/${id}/review`, { method: 'POST', body: { rating, comment } }),
};

/* ----------------------------------- KYC ---------------------------------- */
export type Kyc = {
  verificationStatus: 'NOT_SUBMITTED' | 'PENDING' | 'APPROVED' | 'REJECTED' | string;
  isApproved: boolean;
  phone?: string;
  phoneVerified?: boolean;
  aadhaarOptional?: boolean;
  rejectedReason?: string | null;
};
export const kycApi = {
  status: () => api<Kyc>('/parking/kyc/status').then((r) => r.data),
  sendOtp: (phone: string) => api<{ requestId?: string }>('/parking/kyc/send-otp', { method: 'POST', body: { phone } }),
  verifyOtp: (phone: string, otp: string, reqId?: string) =>
    api('/parking/kyc/verify-otp', { method: 'POST', body: { phone, otp, reqId } }),
  apply: (b: { aadhaarNumber: string; aadhaarPhotoUrl: string; selfieUrl: string }) =>
    api<Kyc>('/parking/kyc/apply', { method: 'POST', body: b }).then((r) => r.data),
};
