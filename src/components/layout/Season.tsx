'use client';
import { useEffect, useState } from 'react';
import { activeFestival, motifs, palette, parseFestival, type Festival } from '@/lib/festival';

export function Season({ initial, at }: { initial: Festival | null; at: number }) {
  const [active, setActive] = useState(() => activeFestival(initial, at));
  useEffect(() => {
    let theme = initial;
    let alive = true;
    let boundary: ReturnType<typeof setTimeout>;
    let busy = false;
    const sync = () => {
      clearTimeout(boundary);
      const now = Date.now(),
        current = activeFestival(theme, now);
      setActive(current);
      const root = document.documentElement;
      root.dataset.festival = current?.motif ?? 'standard';
      for (const [key, value] of Object.entries(palette(current))) root.style.setProperty(key, value);
      const next = [theme?.startsAt, theme?.endsAt]
        .map((v) => (v ? Date.parse(v) : 0))
        .filter((n) => n > now)
        .sort((a, b) => a - b)[0];
      if (next && next - now < 2147483647) boundary = setTimeout(sync, next - now);
    };
    async function refresh() {
      if (document.hidden || busy) return;
      busy = true;
      try {
        const r = await fetch('/api/festival', { signal: AbortSignal.timeout(5000) });
        if (r.ok) theme = parseFestival(await r.json());
      } catch {
        theme = null;
      } finally {
        busy = false;
        if (alive) sync();
      }
    }
    sync();
    void refresh();
    const interval = setInterval(refresh, 120000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      alive = false;
      clearTimeout(boundary);
      clearInterval(interval);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [initial]);
  if (!active) return null;
  const [left, right, symbol] = motifs[active.motif];
  return (
    <aside className="season" aria-label="Festival greeting">
      <span aria-hidden>{left}</span>
      <strong>{active.greeting}</strong>
      <span aria-hidden>{right}</span>
      <div aria-hidden className="confetti">
        {Array.from({ length: 18 }, (_, i) => (
          <i key={i} style={{ left: i * 5.7 + '%', animationDelay: -(i % 7) * 0.72 + 's' }}>
            {symbol}
          </i>
        ))}
      </div>
    </aside>
  );
}
