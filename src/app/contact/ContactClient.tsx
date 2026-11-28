'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, ArrowRight, CheckCircle2, Clock, HelpCircle, Mail, Send, Siren } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/motion/Reveal';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { CONTACT_CATEGORIES, CONTACT_CATEGORY_LABELS, SITE_CONFIG } from '@/lib/constants';
import { cn } from '@/lib/utils';

type Category = (typeof CONTACT_CATEGORIES)[number];
type Field = 'name' | 'email' | 'subject' | 'message';

interface FormState {
  name: string;
  email: string;
  category: Category;
  subject: string;
  message: string;
  website: string; // honeypot — must stay empty
}

const EMPTY: FormState = { name: '', email: '', category: 'GENERAL', subject: '', message: '', website: '' };
const MESSAGE_MAX = 5000;

function validate(field: Field, form: FormState): string | null {
  const v = form[field].trim();
  switch (field) {
    case 'name':
      return v.length < 2 ? 'Please enter your full name.' : null;
    case 'email':
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? null : 'Please enter a valid email so we can reply.';
    case 'subject':
      return v.length < 3 ? 'Add a short subject (at least 3 characters).' : null;
    case 'message':
      if (v.length < 10) return 'Tell us a little more (at least 10 characters).';
      if (v.length > MESSAGE_MAX) return `Please keep it under ${MESSAGE_MAX} characters.`;
      return null;
  }
}

const FIELDS: Field[] = ['name', 'email', 'subject', 'message'];

export function ContactClient() {
  const reduce = useReducedMotion();
  const [form, setForm] = useState<FormState>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const refs = {
    name: useRef<HTMLInputElement>(null),
    email: useRef<HTMLInputElement>(null),
    subject: useRef<HTMLInputElement>(null),
    message: useRef<HTMLTextAreaElement>(null),
  };

  const errorFor = (field: Field) => (touched[field] ? validate(field, form) : null);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;
    setTouched({ name: true, email: true, subject: true, message: true });
    const firstInvalid = FIELDS.find((f) => validate(f, form));
    if (firstInvalid) {
      refs[firstInvalid].current?.focus();
      return;
    }

    setIsLoading(true);
    setServerError(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setSuccess(data.message || 'Thank you! Your message has reached our support team.');
        setForm(EMPTY);
        setTouched({});
      } else {
        setServerError(data.error || 'Something went wrong. Please try again.');
      }
    } catch {
      setServerError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const inputBase =
    'w-full rounded-xl border bg-[#0B0F17]/70 px-4 text-base text-white placeholder:text-slate-500 transition-colors focus:outline-none';
  const inputState = (field: Field) =>
    errorFor(field) ? 'border-red-500/60 focus:border-red-400' : 'border-white/10 focus:border-brand-gold-500/70';

  const messageLength = form.message.length;

  return (
    <div>
      <PageHeader
        badge="Contact"
        title="We're here to help"
        description="Questions about verification, a ride, safety or your account? Send us a message and our support team will get back to you."
        breadcrumbs={[{ label: 'Contact' }]}
      />

      <section className="section container-x">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Side info */}
          <div className="space-y-4 lg:col-span-5">
            <Reveal>
              <SpotlightCard className="flex items-start gap-4 p-5">
                <span className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl bg-brand-gold-500/15 text-brand-gold-400">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-display font-bold text-white">Email us</p>
                  <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="break-all text-sm font-semibold text-brand-gold-400 hover:underline">
                    {SITE_CONFIG.supportEmail}
                  </a>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                    <Clock className="h-3.5 w-3.5" /> We usually reply within 24 hours
                  </p>
                </div>
              </SpotlightCard>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="flex items-start gap-4 rounded-2xl border border-red-500/30 bg-red-500/[0.06] p-5">
                <span className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl bg-red-500/15 text-red-400">
                  <Siren className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display font-bold text-white">Emergency during a ride?</p>
                  <p className="mt-1 text-sm text-slate-300">
                    Don&apos;t use this form. Shake your phone or tap SOS in the app, and call{' '}
                    <a href="tel:112" className="font-bold text-white underline underline-offset-2">
                      112
                    </a>{' '}
                    if you are in danger.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                href="/faq"
                className="group flex min-h-[64px] items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 transition-colors hover:border-white/20"
              >
                <HelpCircle className="h-5 w-5 text-brand-gold-400" />
                <span className="flex-1 text-sm text-slate-300">Quick answer? Check the FAQ first.</span>
                <ArrowRight className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal className="lg:col-span-7" delay={0.08}>
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-brand-dark-card/80 p-6 shadow-card sm:p-8">
              <AnimatePresence mode="wait" initial={false}>
                {success ? (
                  <motion.div
                    key="success"
                    initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="py-10 text-center"
                    role="status"
                    aria-live="polite"
                  >
                    <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-500/15 text-emerald-400">
                      <CheckCircle2 className="h-8 w-8" />
                    </span>
                    <h2 className="mt-6 font-display text-2xl font-extrabold text-white">Message sent</h2>
                    <p className="mx-auto mt-3 max-w-md text-slate-300">{success}</p>
                    <Button variant="secondary" className="mt-8" onClick={() => setSuccess(null)}>
                      Send another message
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    className="space-y-5"
                    aria-describedby={serverError ? 'contact-error' : undefined}
                  >
                    <div>
                      <h2 className="font-display text-2xl font-extrabold text-white">Send us a message</h2>
                      <p className="mt-1 text-sm text-slate-400">All fields are required.</p>
                    </div>

                    {serverError && (
                      <div id="contact-error" role="alert" className="flex items-start gap-3 rounded-xl border border-red-500/40 bg-red-950/40 p-4 text-sm text-red-200">
                        <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-400" />
                        <span>{serverError}</span>
                      </div>
                    )}

                    {/* Honeypot — hidden from people, bots fill it in */}
                    <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                      <label htmlFor="website">Website</label>
                      <input
                        id="website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.website}
                        onChange={(e) => update('website', e.target.value)}
                      />
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <FieldWrap id="name" label="Full name" error={errorFor('name')}>
                        <input
                          ref={refs.name}
                          id="name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Your name"
                          value={form.name}
                          onChange={(e) => update('name', e.target.value)}
                          onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                          aria-invalid={!!errorFor('name')}
                          aria-describedby={errorFor('name') ? 'name-error' : undefined}
                          className={cn(inputBase, inputState('name'), 'min-h-[52px]')}
                        />
                      </FieldWrap>
                      <FieldWrap id="email" label="Email" error={errorFor('email')}>
                        <input
                          ref={refs.email}
                          id="email"
                          name="email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          autoCapitalize="none"
                          spellCheck={false}
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={(e) => update('email', e.target.value)}
                          onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                          aria-invalid={!!errorFor('email')}
                          aria-describedby={errorFor('email') ? 'email-error' : undefined}
                          className={cn(inputBase, inputState('email'), 'min-h-[52px]')}
                        />
                      </FieldWrap>
                    </div>

                    <div>
                      <label htmlFor="category" className="mb-1.5 block text-sm font-semibold text-slate-300">
                        Topic
                      </label>
                      <select
                        id="category"
                        name="category"
                        value={form.category}
                        onChange={(e) => update('category', e.target.value as Category)}
                        className={cn(inputBase, 'min-h-[52px] appearance-none border-white/10 focus:border-brand-gold-500/70')}
                      >
                        {CONTACT_CATEGORIES.map((c) => (
                          <option key={c} value={c} className="bg-[#0B0F17]">
                            {CONTACT_CATEGORY_LABELS[c]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <FieldWrap id="subject" label="Subject" error={errorFor('subject')}>
                      <input
                        ref={refs.subject}
                        id="subject"
                        name="subject"
                        type="text"
                        autoComplete="off"
                        placeholder="What is it about?"
                        maxLength={150}
                        value={form.subject}
                        onChange={(e) => update('subject', e.target.value)}
                        onBlur={() => setTouched((t) => ({ ...t, subject: true }))}
                        aria-invalid={!!errorFor('subject')}
                        aria-describedby={errorFor('subject') ? 'subject-error' : undefined}
                        className={cn(inputBase, inputState('subject'), 'min-h-[52px]')}
                      />
                    </FieldWrap>

                    <FieldWrap
                      id="message"
                      label="Message"
                      error={errorFor('message')}
                      hint={
                        <span className={cn('tabular-nums', messageLength > MESSAGE_MAX ? 'text-red-400' : 'text-slate-500')}>
                          {messageLength}/{MESSAGE_MAX}
                        </span>
                      }
                    >
                      <textarea
                        ref={refs.message}
                        id="message"
                        name="message"
                        rows={6}
                        placeholder="Tell us what happened or what you need help with…"
                        value={form.message}
                        onChange={(e) => update('message', e.target.value)}
                        onBlur={() => setTouched((t) => ({ ...t, message: true }))}
                        aria-invalid={!!errorFor('message')}
                        aria-describedby={errorFor('message') ? 'message-error' : undefined}
                        className={cn(inputBase, inputState('message'), 'resize-y py-3 leading-relaxed')}
                      />
                    </FieldWrap>

                    <Button
                      type="submit"
                      size="lg"
                      isLoading={isLoading}
                      className="w-full"
                      rightIcon={<Send className="h-4 w-4" />}
                    >
                      {isLoading ? 'Sending…' : 'Send message'}
                    </Button>
                    <p className="text-center text-xs text-slate-500">
                      We use your details only to answer this request. See our{' '}
                      <Link href="/privacy" className="text-slate-300 underline-offset-2 hover:underline">
                        Privacy Policy
                      </Link>
                      .
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

function FieldWrap({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error: string | null;
  hint?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-slate-300">
          {label}
        </label>
        {hint && <span className="text-xs">{hint}</span>}
      </div>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-400">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
