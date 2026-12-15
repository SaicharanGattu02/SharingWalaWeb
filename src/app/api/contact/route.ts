import { NextResponse } from 'next/server';
import { SITE_CONFIG, CONTACT_CATEGORIES } from '@/lib/constants';
import { logger } from '@/lib/logger';

/**
 * Contact form → SharingWala support system (POST /support/contact).
 * Messages become real support tickets the team handles in the admin panel.
 * Nothing personal is logged here.
 */

// Simple per-visitor spam guard (the API has its own limit too).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, { count: number; resetAt: number }>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now >= entry.resetAt) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    if (hits.size > 5000) {
      hits.forEach((value, key) => {
        if (now >= value.resetAt) hits.delete(key);
      });
    }
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (rateLimited(ip)) {
    return fail('You have sent several messages already. Please wait a few minutes and try again.', 429);
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
    if (!body || typeof body !== 'object' || Array.isArray(body)) return fail('Invalid request.',400);
  } catch {
    return fail('Invalid request.', 400);
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const category = CONTACT_CATEGORIES.includes(body.category as (typeof CONTACT_CATEGORIES)[number])
    ? (body.category as string)
    : 'GENERAL';

  // Honeypot: real people never fill this hidden field.
  if (typeof body.website === 'string' && body.website.length > 0) {
    return NextResponse.json({ success: true, message: 'Thank you! Your message has been sent.' });
  }

  if (name.length < 2) return fail('Please enter your full name (at least 2 characters).', 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail('Please enter a valid email address.', 400);
  if (subject.length < 3) return fail('Please add a short subject (at least 3 characters).', 400);
  if (message.length < 10) return fail('Please write a message of at least 10 characters.', 400);
  if (message.length > 5000) return fail('Your message is too long (maximum 5000 characters).', 400);

  try {
    const res = await fetch(`${SITE_CONFIG.apiUrl}/support/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, subject, message, category, source: 'WEBSITE' }),
      signal: AbortSignal.timeout(10000),
      cache: 'no-store',
    });
    const data = await res.json().catch(() => null);

    if (res.status === 429) {
      return fail('Too many messages sent. Please wait a few minutes before trying again.', 429);
    }
    if (!res.ok) {
      logger.warn('Support API rejected contact message', { status: res.status });
      // Validation messages from the API are safe to show; anything else is generic.
      const apiMessage = res.status === 400 && typeof data?.message === 'string' ? data.message : null;
      return fail(apiMessage || 'We could not send your message right now. Please try again shortly.', res.status === 400 ? 400 : 502);
    }

    const ticketId: string | undefined = data?.data?.ticketId;
    return NextResponse.json({
      success: true,
      ticketId,
      message: ticketId
        ? `Thank you! Your message has reached our support team (reference ${ticketId}). We usually reply within 24 hours.`
        : 'Thank you! Your message has reached our support team. We usually reply within 24 hours.',
    });
  } catch (error) {
    logger.error('Contact message could not reach the support API', error);
    return fail(
      `We could not send your message right now. Please try again, or email us at ${SITE_CONFIG.supportEmail}.`,
      502
    );
  }
}
