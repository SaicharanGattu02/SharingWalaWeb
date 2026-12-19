'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, LifeBuoy, LogOut, Pencil, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Modal, Notice, inputClass, useToast } from '@/components/sw/ui';
import { SignedIn } from '@/components/stays/Gate';
import { Avatar, HOST_LINKS, LINKS, PushToggle } from '@/components/layout/AccountMenu';
import { ThemeSwitch } from '@/components/layout/ThemeToggle';
import { useAuth } from '@/lib/sw/auth';
import { api, errorMessage } from '@/lib/sw/api';

export function AccountView() {
  return (
    <SignedIn title="Your account" body="Sign in with your mobile number to see your rides, stays, parking and messages." browse={{ href: '/', label: 'Back to home' }}>
      <Inner />
    </SignedIn>
  );
}

function Row({ href, label, Icon }: { href: string; label: string; Icon: React.ComponentType<{ className?: string }> }) {
  return (
    <li>
      <Link href={href} className="flex min-h-[56px] items-center gap-3 px-4 text-[15px] font-medium text-slate-200 transition-colors hover:bg-white/[0.04]">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/[0.05] text-brand-gold-400">
          <Icon className="h-[18px] w-[18px]" />
        </span>
        <span className="flex-1">{label}</span>
        <ChevronRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
      </Link>
    </li>
  );
}

function Inner() {
  const { user, updateUser, logout } = useAuth();
  const toast = useToast();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  if (!user) return null;

  const saveName = async () => {
    const n = name.trim();
    if (n.length < 2) return setErr('Enter your name.');
    setBusy(true);
    setErr('');
    try {
      await api('/user/profile', { method: 'PUT', body: { displayName: n } });
      updateUser({ displayName: n });
      setEditing(false);
      toast('Name updated');
    } catch (e) {
      setErr(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  const group = 'overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-850 divide-y divide-white/[0.06]';

  return (
    <div className="account-panel container-x max-w-2xl space-y-6">
      <div className="flex items-center gap-4 rounded-3xl border border-white/[0.08] bg-ink-850 p-5">
        <Avatar name={user.displayName} url={user.avatarUrl} className="h-16 w-16 text-xl" />
        <div className="min-w-0 flex-1">
          <h1 className="truncate font-display text-2xl font-extrabold text-white">{user.displayName || 'SharingWala user'}</h1>
          {user.phone && <p className="text-sm text-slate-400">{user.phone}</p>}
        </div>
        <Button size="sm" variant="secondary" leftIcon={<Pencil className="h-4 w-4" />} onClick={() => (setName(user.displayName || ''), setErr(''), setEditing(true))}>
          Edit
        </Button>
      </div>

      <section>
        <h2 className="mb-2 px-1 text-xs font-bold uppercase tracking-wider text-slate-500">Your bookings</h2>
        <ul className={group}>
          {LINKS.map((l) => (
            <Row key={l.href} {...l} />
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-2 px-1 text-xs font-bold uppercase tracking-wider text-slate-500">Hosting</h2>
        <ul className={group}>
          {HOST_LINKS.map((l) => (
            <Row key={l.href} {...l} />
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-2 px-1 text-xs font-bold uppercase tracking-wider text-slate-500">Settings</h2>
        <div className="space-y-3 rounded-3xl border border-white/[0.08] bg-ink-850 p-3">
          <div className="px-3 pt-4">
            <h2 className="font-bold text-white">Notifications</h2>
            <p className="mt-1 text-sm text-slate-400">Manage ride, stay, parking and message alerts for this browser. If blocked, allow notifications in site settings.</p>
          </div>
          <PushToggle explain className="min-h-[52px] text-[15px]" />
          <ThemeSwitch />
        </div>
      </section>

      <section>
        <ul className={group}>
          <Row href="/support" label="Help centre" Icon={LifeBuoy} />
          <Row href="/download" label="Get the app (rides as driver, live tracking, SOS)" Icon={Smartphone} />
        </ul>
      </section>

      <Button variant="ghost" className="w-full text-rose-400 hover:text-rose-300" leftIcon={<LogOut className="h-4 w-4" />} onClick={() => logout()}>
        Sign out of the website
      </Button>
      <p className="text-center text-xs text-slate-500">Signing out here doesn’t sign you out of the app.</p>

      <Modal
        open={editing}
        onClose={() => setEditing(false)}
        title="Your name"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setEditing(false)}>
              Cancel
            </Button>
            <Button onClick={saveName} isLoading={busy}>
              Save
            </Button>
          </div>
        }
      >
        <label htmlFor="acc-name" className="sr-only">
          Name
        </label>
        <input id="acc-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={60} className={inputClass} autoFocus />
        {err && <Notice tone="error" className="mt-3">{err}</Notice>}
        <p className="mt-2 text-xs text-slate-500">Hosts and drivers see this name.</p>
      </Modal>
    </div>
  );
}
