'use client';

import { api } from './api';

/** One-to-one chat (backend /chat/*). Calls stay in the app. */

export type ChatMessage = {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  content: string;
  messageType: 'TEXT' | 'LOCATION_SHARE' | 'IMAGE' | 'SYSTEM_ALERT' | 'MISSED_CALL';
  latitude?: number | null;
  longitude?: number | null;
  mediaUrl?: string | null;
  isMe: boolean;
  status: 'READ' | 'DELIVERED' | 'SENT';
  createdAt: string;
};

export type Conversation = {
  id: string;
  isGroup: boolean;
  title: string;
  subtitle?: string | null;
  avatarUrl?: string | null;
  peerId: string | null;
  lastMessage: { content: string; messageType: string; createdAt: string; isMe: boolean } | null;
  unreadCount: number;
  isBlocked: boolean;
  lastMessageAt: string;
};

export type MessagePage = {
  conversationId: string;
  isBlocked: boolean;
  peerId: string | null;
  messages: ChatMessage[];
  pagination: { hasMore: boolean; oldestCreatedAt: string | null };
};

/** "bharath kumar" -> "Bharath Kumar" (keeps the rest of each word as typed). */
export const titleCase = (name?: string | null) =>
  (name ?? "").trim().replace(/(^|\s)(\p{L})/gu, (_, sp: string, ch: string) => sp + ch.toUpperCase());

const PERSON_KEYS = new Set(['host', 'guest', 'reviewer', 'owner', 'customer', 'driver', 'passenger']);
const NAME_KEYS = new Set(['ownerName', 'customerName', 'driverName', 'hostName', 'guestName', 'passengerName']);

/** Capitalizes people's names anywhere in an API response (hosts, guests, owners...). */
export function capNames<T>(value: T, person = false): T {
  if (Array.isArray(value)) return value.map((v) => capNames(v, person)) as T;
  if (!value || typeof value !== 'object') return value;
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
    if (typeof v === 'string' && (NAME_KEYS.has(k) || (person && k === 'displayName'))) out[k] = titleCase(v) || v;
    else out[k] = capNames(v, PERSON_KEYS.has(k));
  }
  return out as T;
}

/** api() with people's names capitalized in the response. */
export const apiNamed = <T,>(path: string, opts?: Parameters<typeof api>[1]) =>
  api<T>(path, opts).then((r) => ({ ...r, data: capNames(r.data) }));

export const chatApi = {
  conversations: async () => {
    const res = await api<Conversation[]>('/chat/conversations');
    return (Array.isArray(res.data) ? res.data : []).filter((c) => !c.isGroup).map((c) => ({ ...c, title: titleCase(c.title) }));
  },
  /** Opens (or creates) the 1:1 chat with someone. */
  direct: async (userId: string) => (await api<{ id: string }>('/chat/direct', { method: 'POST', body: { recipientUserId: userId } })).data,
  messages: async (id: string, before?: string) =>
    (await api<MessagePage>(`/chat/conversations/${encodeURIComponent(id)}/messages`, { query: { limit: 40, before } })).data,
  send: async (id: string, content: string) =>
    (await api<ChatMessage>(`/chat/conversations/${encodeURIComponent(id)}/messages`, { method: 'POST', body: { content, messageType: 'TEXT' } })).data,
  read: (id: string) => api<unknown>(`/chat/conversations/${encodeURIComponent(id)}/read`, { method: 'POST' }).catch(() => undefined),
};

/** "10:42 am", "Yesterday", "12 Dec" */
export function chatTime(iso: string, withTime = false) {
  const d = new Date(iso);
  const now = new Date();
  const time = d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
  if (d.toDateString() === now.toDateString()) return time;
  const y = new Date(now);
  y.setDate(now.getDate() - 1);
  const day = d.toDateString() === y.toDateString() ? 'Yesterday' : d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  return withTime ? `${day}, ${time}` : day;
}
