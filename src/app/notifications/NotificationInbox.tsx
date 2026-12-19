'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Bell, RefreshCw } from 'lucide-react';
import { SignedIn } from '@/components/stays/Gate';
import { PushPrompt } from '@/components/stays/PushPrompt';
import { api, errorMessage } from '@/lib/sw/api';
import { useAuth } from '@/lib/sw/auth';
import { useToast } from '@/components/sw/ui';

type Update = {
  id: string; title: string; message: string; time: string; type: string; isRead: boolean;
  data?: Record<string, string>;
};
type Results = { notifications: Update[]; total: number; unreadCount: number };

function destination(item: Update) {
  const data = item.data || {};
  const valid = (id?: string) => id && /^[a-zA-Z0-9_-]+$/.test(id);
  if (item.type.startsWith('PARKING_')) {
    return data.tab === 'spaces' || item.type === 'PARKING_KYC' ? '/parking/host' : '/parking/bookings';
  }
  if (data.module === 'homestay' || item.type.startsWith('HOMESTAY_')) {
    if (valid(data.bookingId)) return '/stays/booking/' + data.bookingId;
    if (data.screen === 'homestay_my_stays') return '/stays/host';
    return valid(data.stayId) ? '/stays/' + data.stayId : '/stays/trips';
  }
  if (valid(data.rideId)) return '/rides/' + data.rideId;
  if (/^(RIDE_|BOOKING_)/.test(item.type)) return '/rides/my';
  return null;
}

export function NotificationInbox() {
  const { user } = useAuth();
  return (
    <SignedIn title="Your notifications" body="Sign in to see booking and account updates." browse={{ href: '/', label: 'Back to home' }}>
      {user && <Inbox key={user.id} />}
    </SignedIn>
  );
}

function Inbox() {
  const toast = useToast();
  const [page, setPage] = useState(1);
  const [reload, setReload] = useState(0);
  const [result, setResult] = useState<Results>();
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const limit = 20;

  useEffect(() => {
    let current = true;
    setResult(undefined);
    setError('');
    api<Results>('/notifications', { query: { page, limit } })
      .then(({ data }) => { if (current) setResult(data); })
      .catch(e => { if (current) setError(errorMessage(e)); });
    return () => { current = false; };
  }, [page, reload]);

  async function markRead(id?: string) {
    setSaving(true);
    try {
      await api(id ? '/notifications/' + encodeURIComponent(id) + '/read' : '/notifications/read-all', { method: 'PATCH' });
      setReload(value => value + 1);
    } catch (e) {
      toast(errorMessage(e));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="container-x max-w-3xl">
      <div className="mb-5 flex items-center justify-between gap-2">
        <h1 className="font-display text-3xl font-bold">Notifications</h1>
        <button aria-label="Refresh notifications" className="rounded-full border border-white/10 p-3" onClick={() => setReload(n => n + 1)}><RefreshCw size={18}/></button>
      </div>
      <PushPrompt className="mb-5" />
      {error ? <p role="alert">{error} <button className="underline" onClick={() => setReload(n => n + 1)}>Retry</button></p> :
        !result ? <p role="status">Loading notifications...</p> : (
          <>
            <div className="mb-3 flex items-center justify-between text-sm">
              <span>{result.unreadCount} unread</span>
              {result.unreadCount > 0 && <button disabled={saving} className="p-2 font-bold underline" onClick={() => markRead()}>Mark all as read</button>}
            </div>
            {!result.notifications.length && <p className="rounded-2xl bg-ink-850 p-6">No updates yet. Your booking and account alerts will appear here.</p>}
            <ul className="space-y-3">
              {result.notifications.map(item => {
                const href = destination(item);
                return (
                  <li key={item.id} className="flex gap-3 rounded-2xl border border-white/10 bg-ink-850 p-4">
                    <Bell size={18} className={item.isRead ? 'mt-1 shrink-0 text-slate-400' : 'mt-1 shrink-0 text-brand-gold-400'} />
                    <div className="min-w-0 flex-1 break-words">
                      <h2 className="font-bold">{item.title}</h2>
                      <p className="my-1 text-sm text-slate-300">{item.message}</p>
                      <span className="text-xs text-slate-400">{item.time}</span>
                      <div className="mt-2 flex flex-wrap gap-4 text-sm font-bold">
                        {href && <Link className="py-2 underline" href={href}>View details</Link>}
                        {!item.isRead && <button className="py-2" disabled={saving} onClick={() => markRead(item.id)}>Mark as read</button>}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 flex justify-between">
              {page > 1 && <button className="p-3" onClick={() => setPage(page - 1)}>Previous</button>}
              {result.total > page * limit && <button className="ml-auto p-3" onClick={() => setPage(page + 1)}>Next</button>}
            </div>
          </>
        )}
    </div>
  );
}
