'use client';

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Check, CheckCheck, MapPin, MessageCircle, PhoneMissed, Send, Smartphone } from 'lucide-react';
import { EmptyState, Notice, Skeleton, Spinner } from '@/components/sw/ui';
import { Avatar } from '@/components/layout/AccountMenu';
import { SignedIn } from '@/components/stays/Gate';
import { errorMessage } from '@/lib/sw/api';
import { chatApi, chatTime, type ChatMessage, type Conversation } from '@/lib/sw/chat';
import { cn } from '@/lib/utils';

const LIST_POLL_MS = 15_000;
const THREAD_POLL_MS = 4_000;

/** Polls while the tab is visible; pauses in the background. */
function usePoll(fn: () => void, ms: number, deps: React.DependencyList) {
  useEffect(() => {
    let t: ReturnType<typeof setInterval> | undefined;
    const start = () => {
      stop();
      t = setInterval(() => document.visibilityState === 'visible' && fn(), ms);
    };
    const stop = () => t && clearInterval(t);
    const onVis = () => document.visibilityState === 'visible' && fn();
    start();
    document.addEventListener('visibilitychange', onVis);
    return () => {
      stop();
      document.removeEventListener('visibilitychange', onVis);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export function MessagesShell({ activeId }: { activeId?: string }) {
  return (
    <SignedIn title="Your messages" body="Sign in to chat with drivers, hosts and guests." browse={{ href: '/rides', label: 'Find a ride' }}>
      <Inner activeId={activeId} />
    </SignedIn>
  );
}

function Inner({ activeId }: { activeId?: string }) {
  const [filter, setFilter] = useState('');
  const [unread, setUnread] = useState(false);
  const [convs, setConvs] = useState<Conversation[] | null>(null);
  const [error, setError] = useState('');

  const loadList = useCallback(() => {
    chatApi
      .conversations()
      .then((c) => (setConvs(c), setError('')))
      .catch((e) => (setError(errorMessage(e)), setConvs((c) => c ?? [])));
  }, []);

  useEffect(loadList, [loadList]);
  usePoll(loadList, LIST_POLL_MS, [loadList]);

  const matches = convs?.filter(c => (!unread || c.unreadCount > 0) &&
    c.title.toLowerCase().includes(filter.trim().toLowerCase()));
  const active = convs?.find((c) => c.id === activeId);

  return (
    <div className="container-x max-w-6xl">
      <div className="grid h-[calc(100dvh-8.5rem)] min-h-[320px] overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-850 lg:h-[calc(100dvh-10rem)] lg:grid-cols-[340px_1fr]">
        {/* Conversation list: full width on mobile when no chat is open */}
        <aside className={cn('flex min-h-0 flex-col border-white/[0.08] lg:border-r', activeId ? 'hidden lg:flex' : 'flex')}>
          <div className="border-b border-white/[0.08] px-5 py-4">
            <h1 className="font-display text-xl font-extrabold text-white">Messages</h1>
            <div className="mt-3 flex items-center gap-2">
              <input aria-label="Search conversations" type="search" placeholder="Search by name" value={filter}
                onChange={e => setFilter(e.target.value)}
                className="min-w-0 flex-1 rounded-xl border border-white/10 bg-ink-950 p-2 text-base text-white" />
              <button type="button" aria-pressed={unread} onClick={() => setUnread(!unread)}
                className="rounded-xl border border-white/10 px-3 py-2 text-sm aria-pressed:bg-brand-gold-500 aria-pressed:text-ink-950">Unread</button>
            </div>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto p-2">
            {convs === null ? (
              <div className="space-y-2 p-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} className="h-16" />
                ))}
              </div>
            ) : convs.length === 0 ? (
              <div className="p-4">
                <EmptyState
                  icon={<MessageCircle className="h-7 w-7" />}
                  title={error ? 'Couldn’t load chats' : 'No messages yet'}
                  body={error || 'Message a driver from a ride page, or a host from your booking.'}
                />
              </div>
            ) : (
              <ul>
                {!matches?.length && <li className="p-4 text-sm text-slate-400">No matching conversations. <button className="underline" onClick={() => { setFilter(''); setUnread(false); }}>Clear filters</button></li>}
                {matches?.map((c) => (
                  <li key={c.id}>
                    <Link
                      href={`/messages/${encodeURIComponent(c.id)}`}
                      aria-current={c.id === activeId ? 'page' : undefined}
                      className={cn(
                        'flex items-center gap-3 rounded-2xl px-3 py-3 transition-colors hover:bg-white/[0.04]',
                        c.id === activeId && 'bg-white/[0.06]'
                      )}
                    >
                      <Avatar name={c.title} url={c.avatarUrl} className="h-11 w-11 flex-shrink-0 text-sm" />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-baseline justify-between gap-2">
                          <span className={cn('truncate text-sm text-white', c.unreadCount > 0 ? 'font-bold' : 'font-semibold')}>{c.title}</span>
                          {c.lastMessage && <span className="flex-shrink-0 text-[11px] text-slate-500">{chatTime(c.lastMessage.createdAt)}</span>}
                        </span>
                        <span className="mt-0.5 flex items-center justify-between gap-2">
                          <span className={cn('truncate text-xs', c.unreadCount > 0 ? 'text-slate-200' : 'text-slate-500')}>
                            {c.lastMessage ? `${c.lastMessage.isMe ? 'You: ' : ''}${preview(c.lastMessage)}` : c.subtitle || 'Say hello 👋'}
                          </span>
                          {c.unreadCount > 0 && (
                            <span className="grid h-5 min-w-[20px] flex-shrink-0 place-items-center rounded-full bg-brand-gold-500 px-1.5 text-[11px] font-bold text-ink-950">
                              {c.unreadCount > 99 ? '99+' : c.unreadCount}
                            </span>
                          )}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <p className="flex items-center gap-2 border-t border-white/[0.08] px-5 py-3 text-xs text-slate-500">
            <Smartphone className="h-3.5 w-3.5" aria-hidden="true" /> Voice &amp; video calls are in the app.
          </p>
        </aside>

        {/* Thread */}
        <section className={cn('min-h-0 flex-col', activeId ? 'flex' : 'hidden lg:flex')}>
          {activeId ? (
            <Thread key={activeId} id={activeId} conv={active} onSent={loadList} />
          ) : (
            <div className="grid flex-1 place-items-center p-8 text-center">
              <div>
                <MessageCircle className="mx-auto h-10 w-10 text-slate-600" aria-hidden="true" />
                <p className="mt-3 text-sm text-slate-500">Pick a chat to start messaging.</p>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function preview(m: NonNullable<Conversation['lastMessage']>) {
  if (m.messageType === 'LOCATION_SHARE') return '📍 Location';
  if (m.messageType === 'IMAGE') return '📷 Photo';
  if (m.messageType === 'MISSED_CALL') return '📞 Missed call';
  return m.content;
}

function Thread({ id, conv, onSent }: { id: string; conv?: Conversation; onSent: () => void }) {
  const [msgs, setMsgs] = useState<ChatMessage[] | null>(null);
  const [blocked, setBlocked] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [loadingOlder, setLoadingOlder] = useState(false);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const scroller = useRef<HTMLDivElement>(null);
  const stick = useRef(true);

  const merge = (incoming: ChatMessage[], prev: ChatMessage[] | null) => {
    const map = new Map((prev ?? []).filter((m) => !m.id.startsWith('tmp_')).map((m) => [m.id, m]));
    incoming.forEach((m) => map.set(m.id, m));
    return Array.from(map.values()).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  };

  const refresh = useCallback(() => {
    chatApi
      .messages(id)
      .then((page) => {
        setMsgs((prev) => {
          if (prev === null) setHasMore(page.pagination.hasMore);
          return merge(page.messages, prev);
        });
        setBlocked(page.isBlocked);
        setError('');
        void chatApi.read(id);
      })
      .catch((e) => (setError(errorMessage(e)), setMsgs((m) => m ?? [])));
  }, [id]);

  useEffect(refresh, [refresh]);
  usePoll(refresh, THREAD_POLL_MS, [refresh]);

  // Keep the view pinned to the newest message unless the reader scrolled up.
  useLayoutEffect(() => {
    const el = scroller.current;
    if (el && stick.current) el.scrollTop = el.scrollHeight;
  }, [msgs]);

  const older = async () => {
    const oldest = msgs?.find((m) => !m.id.startsWith('tmp_'));
    if (!oldest || loadingOlder) return;
    setLoadingOlder(true);
    const el = scroller.current;
    const before = el ? el.scrollHeight : 0;
    try {
      const page = await chatApi.messages(id, oldest.createdAt);
      stick.current = false;
      setMsgs((prev) => merge(page.messages, prev));
      setHasMore(page.pagination.hasMore);
      requestAnimationFrame(() => el && (el.scrollTop = el.scrollHeight - before));
    } catch {
      /* keep what we have */
    } finally {
      setLoadingOlder(false);
    }
  };

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    const content = text.trim();
    if (!content || sending) return;
    setSending(true);
    setText('');
    stick.current = true;
    const tmp: ChatMessage = {
      id: `tmp_${Date.now()}`,
      conversationId: id,
      senderId: 'me',
      senderName: 'You',
      content,
      messageType: 'TEXT',
      isMe: true,
      status: 'SENT',
      createdAt: new Date().toISOString(),
    };
    setMsgs((m) => [...(m ?? []), tmp]);
    try {
      const sent = await chatApi.send(id, content);
      setMsgs((m) => merge(sent?.id ? [sent] : [], (m ?? []).filter((x) => x.id !== tmp.id)));
      onSent();
      refresh();
    } catch (err) {
      setMsgs((m) => (m ?? []).filter((x) => x.id !== tmp.id));
      setText(content);
      setError(errorMessage(err));
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <header className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3">
        <Link href="/messages" className="grid h-9 w-9 place-items-center rounded-full text-slate-400 hover:bg-white/[0.06] hover:text-white lg:hidden" aria-label="Back to chats">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <Avatar name={conv?.title} url={conv?.avatarUrl} className="h-10 w-10 text-sm" />
        <div className="min-w-0">
          <p className="truncate font-semibold text-white">{conv?.title ?? 'Chat'}</p>
          {conv?.subtitle && <p className="truncate text-xs text-slate-500">{conv.subtitle}</p>}
        </div>
      </header>

      <div
        ref={scroller}
        onScroll={(e) => {
          const el = e.currentTarget;
          stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
        }}
        className="min-h-0 flex-1 overflow-y-auto px-4 py-4"
        aria-live="polite"
      >
        {msgs === null ? (
          <div className="grid h-full place-items-center">
            <Spinner />
          </div>
        ) : (
          <>
            {hasMore && (
              <div className="mb-4 text-center">
                <button type="button" onClick={older} disabled={loadingOlder} className="rounded-full border border-white/10 px-4 py-1.5 text-xs font-semibold text-slate-400 hover:text-white disabled:opacity-50">
                  {loadingOlder ? 'Loading…' : 'Load earlier messages'}
                </button>
              </div>
            )}
            {msgs.length === 0 && <p className="mt-10 text-center text-sm text-slate-500">No messages yet. Say hello 👋</p>}
            <ol className="space-y-1.5">
              {msgs.map((m, i) => {
                const prev = msgs[i - 1];
                const newDay = !prev || new Date(prev.createdAt).toDateString() !== new Date(m.createdAt).toDateString();
                return (
                  <li key={m.id}>
                    {newDay && (
                      <p className="my-4 text-center text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        {chatTime(m.createdAt).includes(':') ? 'Today' : chatTime(m.createdAt)}
                      </p>
                    )}
                    <Bubble m={m} />
                  </li>
                );
              })}
            </ol>
          </>
        )}
      </div>

      {error && <Notice tone="error" className="mx-4 mb-2">{error}</Notice>}
      {blocked ? (
        <p className="border-t border-white/[0.08] px-4 py-4 text-center text-sm text-slate-500">You can’t reply to this chat.</p>
      ) : (
        <form onSubmit={send} className="flex items-end gap-2 border-t border-white/[0.08] p-3">
          <label htmlFor="chat-input" className="sr-only">
            Message
          </label>
          <textarea
            id="chat-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                (e.currentTarget.form as HTMLFormElement).requestSubmit();
              }
            }}
            rows={1}
            maxLength={2000}
            placeholder="Type a message"
            className="max-h-32 min-h-[44px] flex-1 resize-none rounded-2xl border border-white/10 bg-ink-800 px-4 py-2.5 text-[15px] text-white placeholder:text-slate-500 focus:border-brand-gold-500/60 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!text.trim() || sending}
            aria-label="Send"
            className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-full bg-brand-gold-500 text-ink-950 transition hover:bg-brand-gold-400 disabled:opacity-40"
          >
            <Send className="h-5 w-5" />
          </button>
        </form>
      )}
    </>
  );
}

function Bubble({ m }: { m: ChatMessage }) {
  if (m.messageType === 'SYSTEM_ALERT') {
    return <p className="mx-auto max-w-sm rounded-xl bg-white/[0.04] px-3 py-2 text-center text-xs text-slate-400">{m.content}</p>;
  }
  const body =
    m.messageType === 'LOCATION_SHARE' && m.latitude != null && m.longitude != null ? (
      <a
        href={`https://www.openstreetmap.org/?mlat=${m.latitude}&mlon=${m.longitude}#map=17/${m.latitude}/${m.longitude}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 font-semibold underline"
      >
        <MapPin className="h-4 w-4" aria-hidden="true" /> Shared location
      </a>
    ) : m.messageType === 'MISSED_CALL' ? (
      <span className="inline-flex items-center gap-1.5">
        <PhoneMissed className="h-4 w-4" aria-hidden="true" /> {m.content || 'Missed call'}
      </span>
    ) : m.messageType === 'IMAGE' && m.mediaUrl ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={m.mediaUrl} alt="Shared photo" className="max-h-64 rounded-xl" />
    ) : (
      <span className="whitespace-pre-wrap break-words">{m.content}</span>
    );

  return (
    <div className={cn('flex', m.isMe ? 'justify-end' : 'justify-start')}>
      <div
        className={cn(
          'max-w-[80%] rounded-2xl px-3.5 py-2 text-[15px] leading-snug sm:max-w-[65%]',
          m.isMe ? 'on-dark rounded-br-md bg-brand-gold-500 text-ink-950' : 'rounded-bl-md bg-white/[0.07] text-white'
        )}
      >
        {body}
        <span className={cn('mt-0.5 flex items-center justify-end gap-1 text-[10px]', m.isMe ? 'text-ink-950/60' : 'text-slate-500')}>
          {new Date(m.createdAt).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })}
          {m.isMe &&
            (m.id.startsWith('tmp_') ? (
              <span aria-label="Sending">·</span>
            ) : m.status === 'READ' ? (
              <CheckCheck className="h-3 w-3" aria-label="Read" />
            ) : (
              <Check className="h-3 w-3" aria-label="Sent" />
            ))}
        </span>
      </div>
    </div>
  );
}
