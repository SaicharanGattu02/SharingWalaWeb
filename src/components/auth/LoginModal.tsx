'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ShieldCheck, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Field, Modal, Notice, inputClass } from '@/components/sw/ui';
import { api, errorMessage, writeSession, type SessionUser } from '@/lib/sw/api';
import { track } from '@/lib/firebase';

type Step = 'phone' | 'otp' | 'name';

type LoginResult = {
  accessToken?: string;
  token?: string;
  refreshToken: string;
  isNewUser?: boolean;
  isProfileCompleted?: boolean;
  user: SessionUser;
};

const RESEND_AFTER = 30;

/**
 * Same sign-in as the app: mobile number → 6-digit OTP → (new users) name.
 * Rendered once by AuthProvider; open it with useAuth().requireLogin().
 */
export function LoginModal({
  open,
  reason,
  onClose,
  onDone,
}: {
  open: boolean;
  reason?: string;
  onClose: () => void;
  onDone: () => void;
}) {
  const [step, setStep] = useState<Step>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');
  const [reqId, setReqId] = useState<string | undefined>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [wait, setWait] = useState(0);
  const pending = useRef<LoginResult | null>(null);

  // Fresh form every time the sheet opens.
  useEffect(() => {
    if (!open) return;
    setStep('phone');
    setOtp('');
    setName('');
    setError(null);
    setBusy(false);
    pending.current = null;
  }, [open]);

  useEffect(() => {
    if (wait <= 0) return;
    const t = window.setTimeout(() => setWait((w) => w - 1), 1000);
    return () => window.clearTimeout(t);
  }, [wait]);

  const digits = phone.replace(/\D/g, '').slice(-10);
  const validPhone = /^[6-9]\d{9}$/.test(digits);

  async function sendOtp(e?: React.FormEvent) {
    e?.preventDefault();
    if (!validPhone) {
      setError('Enter a valid 10-digit Indian mobile number.');
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const { data } = await api<{ requestId?: string; reqId?: string }>('/auth/send-otp', {
        method: 'POST',
        body: { phone: `+91${digits}` },
        auth: false,
      });
      setReqId(data?.requestId || data?.reqId);
      setStep('otp');
      setOtp('');
      setWait(RESEND_AFTER);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  async function verify(e?: React.FormEvent) {
    e?.preventDefault();
    if (!/^\d{4,6}$/.test(otp)) {
      setError('Enter the OTP we sent you.');
      return;
    }
    setBusy(true);
    setError(null);
    try {
      // No device id on purpose: a web sign-in must not end the app session.
      const { data } = await api<LoginResult>('/auth/verify-otp', {
        method: 'POST',
        body: { phone: `+91${digits}`, otp, reqId },
        auth: false,
      });
      const accessToken = data.accessToken || data.token;
      if (!accessToken) throw new Error('missing token');
      const session = { accessToken, refreshToken: data.refreshToken, user: data.user };
      track(data.isNewUser ? 'sign_up' : 'login', { method: 'phone_otp' });
      const needsName =
        data.isNewUser || data.isProfileCompleted === false || !data.user?.displayName || data.user.displayName === 'New Commuter';
      if (needsName) {
        pending.current = { ...data, accessToken };
        writeSession(session);
        setStep('name');
      } else {
        writeSession(session);
        onDone();
      }
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  async function saveName(e?: React.FormEvent) {
    e?.preventDefault();
    const n = name.trim();
    if (n.length < 2) {
      setError('Please enter your name (at least 2 letters).');
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await api('/user/profile', { method: 'PUT', body: { displayName: n } });
      const p = pending.current;
      if (p) writeSession({ accessToken: p.accessToken!, refreshToken: p.refreshToken, user: { ...p.user, displayName: n } });
      onDone();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  const titles: Record<Step, string> = {
    phone: 'Sign in to continue',
    otp: 'Enter the OTP',
    name: 'What should hosts call you?',
  };
  const descs: Record<Step, React.ReactNode> = {
    phone: reason || 'Use the same mobile number as your SharingWala app account.',
    otp: (
      <>
        Sent to <span className="font-semibold text-white">+91 {digits.replace(/(\d{5})(\d{5})/, '$1 $2')}</span>
      </>
    ),
    name: 'Your name is shown to hosts and guests on bookings.',
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={titles[step]}
      description={descs[step]}
      size="sm"
      dismissible={step !== 'name'}
    >
      {step === 'phone' && (
        <form onSubmit={sendOtp} className="space-y-5">
          <Field label="Mobile number" htmlFor="sw-phone" error={error}>
            <div className="flex overflow-hidden rounded-xl border border-white/10 bg-ink-800 focus-within:border-brand-gold-500/70 focus-within:ring-4 focus-within:ring-brand-gold-500/15">
              <span className="flex items-center gap-1.5 border-r border-white/10 px-3.5 text-[15px] font-semibold text-slate-300">
                <Smartphone className="h-4 w-4 text-slate-500" aria-hidden="true" /> +91
              </span>
              <input
                id="sw-phone"
                data-autofocus
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="98765 43210"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value.replace(/[^\d ]/g, '').slice(0, 11));
                  setError(null);
                }}
                className="w-full bg-transparent px-3.5 py-3 text-[15px] tracking-wide text-white placeholder:text-slate-500 focus:outline-none"
              />
            </div>
          </Field>
          <Button type="submit" size="lg" className="w-full" isLoading={busy} disabled={!validPhone || busy}>
            Get OTP
          </Button>
          <p className="flex items-start gap-2 text-xs text-slate-500">
            <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-400" aria-hidden="true" />
            Signing in on the web keeps you signed in on your phone too. By continuing you agree to our Terms and Privacy Policy.
          </p>
        </form>
      )}

      {step === 'otp' && (
        <form onSubmit={verify} className="space-y-5">
          <Field label="6-digit code" htmlFor="sw-otp" error={error}>
            <input
              id="sw-otp"
              data-autofocus
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              value={otp}
              onChange={(e) => {
                const v = e.target.value.replace(/\D/g, '').slice(0, 6);
                setOtp(v);
                setError(null);
              }}
              placeholder="••••••"
              className={`${inputClass} text-center font-display text-2xl tracking-[0.6em]`}
            />
          </Field>
          <Button type="submit" size="lg" className="w-full" isLoading={busy} disabled={otp.length < 4 || busy}>
            Verify &amp; continue
          </Button>
          <div className="flex items-center justify-between text-sm">
            <button
              type="button"
              onClick={() => {
                setStep('phone');
                setError(null);
              }}
              className="inline-flex items-center gap-1.5 font-medium text-slate-400 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" /> Change number
            </button>
            <button
              type="button"
              disabled={wait > 0 || busy}
              onClick={() => sendOtp()}
              className="font-semibold text-brand-gold-400 disabled:cursor-not-allowed disabled:text-slate-500"
            >
              {wait > 0 ? `Resend in ${wait}s` : 'Resend OTP'}
            </button>
          </div>
        </form>
      )}

      {step === 'name' && (
        <form onSubmit={saveName} className="space-y-5">
          <Notice tone="success">You&apos;re signed in. One last thing.</Notice>
          <Field label="Full name" htmlFor="sw-name" error={error}>
            <input
              id="sw-name"
              data-autofocus
              autoComplete="name"
              value={name}
              maxLength={100}
              onChange={(e) => {
                setName(e.target.value);
                setError(null);
              }}
              placeholder="e.g. Priya Sharma"
              className={inputClass}
            />
          </Field>
          <Button type="submit" size="lg" className="w-full" isLoading={busy} disabled={busy}>
            Continue
          </Button>
        </form>
      )}
    </Modal>
  );
}
