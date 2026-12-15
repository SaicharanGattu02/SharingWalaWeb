export const motifs = {
  christmas: ['🎅', '🎄', '❄'],
  diwali: ['🪔', '✨', '✦'],
  holi: ['🎨', '🌈', '●'],
  newYear: ['🎉', '🎆', '✧'],
  custom: ['✨', '⭐', '✦'],
} as const;
export interface Festival {
  enabled: boolean;
  motif: keyof typeof motifs;
  greeting: string;
  brand: string;
  secondary: string;
  accent: string;
  startsAt: string | null;
  endsAt: string | null;
}
function channels(hex: string) {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
}
function luminance(hex: string) {
  return channels(hex).reduce((sum, byte, i) => {
    const c = byte / 255;
    return sum + [0.2126, 0.7152, 0.0722][i] * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  }, 0);
}
export function parseFestival(data: unknown): Festival | null {
  if (!data || typeof data !== 'object') return null;
  const f = data as Festival;
  if (
    f.enabled !== true ||
    typeof f.motif !== 'string' ||
    !Object.hasOwn(motifs, f.motif) ||
    typeof f.greeting !== 'string' ||
    !f.greeting.trim() ||
    f.greeting.length > 60 ||
    ![f.brand, f.secondary, f.accent].every((h) => typeof h === 'string' && /^#[0-9a-f]{6}$/i.test(h)) ||
    luminance(f.brand) > 0.18 ||
    luminance(f.secondary) > 0.18 ||
    luminance(f.accent) < 0.4 ||
    ![f.startsAt, f.endsAt].every(
      (t) => t === null || (typeof t === 'string' && Number.isFinite(Date.parse(t))),
    ) ||
    (f.startsAt && f.endsAt && Date.parse(f.startsAt) >= Date.parse(f.endsAt))
  )
    return null;
  return f;
}
export function activeFestival(f: Festival | null, now: number) {
  return f && (!f.startsAt || Date.parse(f.startsAt) <= now) && (!f.endsAt || Date.parse(f.endsAt) > now)
    ? f
    : null;
}
const base = ['#08181c', '#0b2026', '#102a31', '#15353c', '#1f4147', '#36565b'];
export function palette(f: Festival | null): Record<string, string> {
  const mix = (a: string, b: string, t: number) =>
    channels(a)
      .map((v, i) => Math.round(v * (1 - t) + channels(b)[i] * t))
      .join(' ');
  const accent = f?.accent ?? '#ffca68';
  return Object.fromEntries([
    ['--sun', channels(accent).join(' ')],
    ['--light', mix(accent, '#ffffff', 0.2)],
    ['--brand', f?.brand ?? '#14685f'],
    ['--berry', f?.secondary ?? '#dc6246'],
    ...base.map((color, i) => [
      '--ink' + [950, 900, 850, 800, 700, 600][i],
      mix(color, f?.brand ?? color, i === 0 ? 0.23 : 0.32),
    ]),
  ]);
}
