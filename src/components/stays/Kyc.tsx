'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Camera, CheckCircle2, Clock, IdCard, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Field, Modal, Notice, Spinner, inputClass, useToast } from '@/components/sw/ui';
import { ApiError, errorMessage, fileToDataUrl, shrinkImage } from '@/lib/sw/api';
import { useAuth } from '@/lib/sw/auth';
import { kycApi, type Kyc } from '@/lib/sw/homestay';
import { cn } from '@/lib/utils';

type Ctx = {
  /** Opens the ID check. Resolves true only if the user is already approved. */
  openKyc: (actionLabel?: string) => Promise<boolean>;
  /** Wraps an API call: asks for login first and opens the ID check on HOMESTAY_/PARKING_KYC_REQUIRED. */
  run: <T>(fn: () => Promise<T>, opts?: { loginReason?: string; actionLabel?: string }) => Promise<T | undefined>;
};

const KycContext = createContext<Ctx | null>(null);

export function KycProvider({ children }: { children: React.ReactNode }) {
  const { requireLogin } = useAuth();
  const toast = useToast();
  const [open, setOpen] = useState<{ label?: string } | null>(null);
  const done = useRef<((ok: boolean) => void) | null>(null);

  const openKyc = useCallback((label?: string) => {
    return new Promise<boolean>((resolve) => {
      done.current = resolve;
      setOpen({ label });
    });
  }, []);

  const close = (ok: boolean) => {
    done.current?.(ok);
    done.current = null;
    setOpen(null);
  };

  const run = useCallback<Ctx['run']>(
    async (fn, opts = {}) => {
      if (!(await requireLogin(opts.loginReason))) return undefined;
      try {
        return await fn();
      } catch (e) {
        if (e instanceof ApiError && (e.code === 'HOMESTAY_KYC_REQUIRED' || e.code === 'PARKING_KYC_REQUIRED')) {
          const ok = await openKyc(opts.actionLabel);
          if (ok) {
            try {
              return await fn();
            } catch (e2) {
              toast(errorMessage(e2), 'error');
              return undefined;
            }
          }
          return undefined;
        }
        toast(errorMessage(e), 'error');
        return undefined;
      }
    },
    [requireLogin, openKyc, toast]
  );

  return (
    <KycContext.Provider value={{ openKyc, run }}>
      {children}
      <KycModal open={open !== null} actionLabel={open?.label} onClose={close} />
    </KycContext.Provider>
  );
}

export function useKyc() {
  const ctx = useContext(KycContext);
  if (!ctx) throw new Error('useKyc must be used inside <KycProvider>');
  return ctx;
}

function PhotoPick({
  label,
  hint,
  value,
  onPick,
  capture,
  icon,
}: {
  label: string;
  hint: string;
  value: string | null;
  onPick: (dataUrl: string) => void;
  capture?: 'user' | 'environment';
  icon: React.ReactNode;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  return (
    <div>
      <p className="mb-1.5 text-sm font-semibold text-slate-200">{label}</p>
      <button
        type="button"
        onClick={() => ref.current?.click()}
        className={cn(
          'relative flex h-36 w-full items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed text-sm transition-colors',
          value ? 'border-emerald-400/40' : 'border-white/15 hover:border-brand-gold-500/60'
        )}
      >
        {busy ? (
          <Spinner />
        ) : value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="h-full w-full object-cover" />
        ) : (
          <span className="flex flex-col items-center gap-2 text-slate-400">
            {icon}
            <span className="font-semibold">Tap to add</span>
            <span className="text-xs text-slate-500">{hint}</span>
          </span>
        )}
      </button>
      <input
        ref={ref}
        type="file"
        accept="image/*"
        capture={capture}
        className="hidden"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          e.target.value = '';
          if (!f) return;
          setBusy(true);
          try {
            onPick(await fileToDataUrl(await shrinkImage(f, 1280, 0.8)));
          } finally {
            setBusy(false);
          }
        }}
      />
    </div>
  );
}

function KycModal({ open, actionLabel, onClose }: { open: boolean; actionLabel?: string; onClose: (ok: boolean) => void }) {
  const { user } = useAuth();
  const toast = useToast();
  const [kyc, setKyc] = useState<Kyc | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [aadhaar, setAadhaar] = useState('');
  const [aadhaarPhoto, setAadhaarPhoto] = useState<string | null>(null);
  const [selfie, setSelfie] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setError(null);
    setOtpSent(false);
    setOtp('');
    setLoading(true);
    setPhone((user?.phone || '').replace(/^\+?91/, '').replace(/\D/g, '').slice(-10));
    kycApi
      .status()
      .then((k) => {
        setKyc(k);
        if (k.isApproved) {
          onClose(true);
        }
      })
      .catch((e) => setError(errorMessage(e)))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const needPhone = kyc && !kyc.phoneVerified;
  const status = kyc?.verificationStatus;

  async function sendOtp() {
    setBusy(true);
    setError(null);
    try {
      await kycApi.sendOtp(`+91${phone}`);
      setOtpSent(true);
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }
  async function verifyOtp() {
    setBusy(true);
    setError(null);
    try {
      await kycApi.verifyOtp(`+91${phone}`, otp);
      setKyc((k) => (k ? { ...k, phoneVerified: true } : k));
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }
  async function submit() {
    const digits = aadhaar.replace(/\D/g, '');
    if (!kyc?.aadhaarOptional) {
      if (!/^\d{12}$/.test(digits)) return setError('Enter your 12-digit Aadhaar number.');
      if (!aadhaarPhoto) return setError('Add a photo of your Aadhaar card.');
    }
    if (!selfie) return setError('Add a clear selfie.');
    setBusy(true);
    setError(null);
    try {
      const k = await kycApi.apply({ aadhaarNumber: digits, aadhaarPhotoUrl: aadhaarPhoto ?? '', selfieUrl: selfie });
      setKyc(k);
      if (k.isApproved) {
        toast('You are verified ✅');
        onClose(true);
      } else {
        toast('Submitted. We will verify you shortly.');
      }
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  const showForm = kyc && !kyc.isApproved && status !== 'PENDING' && !needPhone;

  return (
    <Modal
      open={open}
      onClose={() => onClose(false)}
      title="Quick ID check"
      description={`For everyone’s safety, hosts and guests verify their ID once${actionLabel ? ` before they ${actionLabel}` : ''}. It’s the same check as the app.`}
      size="md"
      footer={
        showForm ? (
          <Button size="lg" className="w-full" onClick={submit} isLoading={busy} disabled={busy}>
            Submit for verification
          </Button>
        ) : undefined
      }
    >
      {loading ? (
        <div className="grid place-items-center py-12">
          <Spinner />
        </div>
      ) : (
        <div className="space-y-5">
          {error && <Notice tone="error">{error}</Notice>}

          {status === 'PENDING' && (
            <div className="flex flex-col items-center py-6 text-center">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-amber-400/15 text-amber-300">
                <Clock className="h-7 w-7" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-white">Your ID is being reviewed</h3>
              <p className="mt-1 max-w-sm text-sm text-slate-400">
                This usually takes a few hours. We&apos;ll notify you in the app, and you can continue right after.
              </p>
              <Button variant="secondary" className="mt-6" onClick={() => onClose(false)}>
                Okay
              </Button>
            </div>
          )}

          {status === 'REJECTED' && kyc?.rejectedReason && (
            <Notice tone="warn">Your last submission was not approved: {kyc.rejectedReason}. Please try again.</Notice>
          )}

          {needPhone && status !== 'PENDING' && (
            <div className="space-y-4">
              <Notice tone="info">First, confirm your mobile number with an OTP.</Notice>
              <Field label="Mobile number" htmlFor="kyc-phone">
                <input
                  id="kyc-phone"
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  className={inputClass}
                  placeholder="10-digit mobile"
                />
              </Field>
              {otpSent && (
                <Field label="OTP" htmlFor="kyc-otp">
                  <input
                    id="kyc-otp"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    className={`${inputClass} tracking-[0.4em]`}
                  />
                </Field>
              )}
              <Button
                className="w-full"
                onClick={otpSent ? verifyOtp : sendOtp}
                isLoading={busy}
                disabled={busy || phone.length !== 10 || (otpSent && otp.length < 4)}
              >
                {otpSent ? 'Verify number' : 'Send OTP'}
              </Button>
            </div>
          )}

          {showForm && (
            <>
              <ul className="grid gap-2 text-sm text-slate-300 sm:grid-cols-3">
                {['Aadhaar number', 'Aadhaar photo', 'A selfie'].map((t) => (
                  <li key={t} className="flex items-center gap-2 rounded-xl bg-white/[0.04] px-3 py-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" /> {t}
                  </li>
                ))}
              </ul>
              {!kyc?.aadhaarOptional && (
                <Field label="Aadhaar number" htmlFor="kyc-aadhaar" hint="Only the last 4 digits are ever shown.">
                  <input
                    id="kyc-aadhaar"
                    inputMode="numeric"
                    value={aadhaar}
                    onChange={(e) =>
                      setAadhaar(
                        e.target.value
                          .replace(/\D/g, '')
                          .slice(0, 12)
                          .replace(/(\d{4})(?=\d)/g, '$1 ')
                      )
                    }
                    className={`${inputClass} tracking-widest`}
                    placeholder="XXXX XXXX XXXX"
                  />
                </Field>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                {!kyc?.aadhaarOptional && (
                  <PhotoPick
                    label="Aadhaar card photo"
                    hint="Front side, all corners visible"
                    value={aadhaarPhoto}
                    onPick={setAadhaarPhoto}
                    capture="environment"
                    icon={<IdCard className="h-7 w-7" />}
                  />
                )}
                <PhotoPick label="Selfie" hint="Face clearly visible" value={selfie} onPick={setSelfie} capture="user" icon={<Camera className="h-7 w-7" />} />
              </div>
              <p className="flex items-start gap-2 text-xs text-slate-500">
                <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-400" />
                Your documents are only seen by the SharingWala verification team and are never shown to other users.
              </p>
            </>
          )}
        </div>
      )}
    </Modal>
  );
}
