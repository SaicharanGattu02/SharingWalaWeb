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

export const chatApi = {
  conversations: async () => {
    const res = await api<Conversation[]>('/chat/conversations');
    return (Array.isArray(res.data) ? res.data : []).filter((c) => !c.isGroup);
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
