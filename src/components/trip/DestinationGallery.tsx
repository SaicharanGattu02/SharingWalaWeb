'use client';
import Link from 'next/link';
import { ArrowUpRight, ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { formatINR } from '@/lib/utils';
import type { PlannerResult } from '@/lib/tripPlanner';

export type Summary = {
  origin: Pick<PlannerResult['origin'], 'name'>;
  origins: Pick<PlannerResult['origin'], 'id' | 'name'>[];
  destinations: Pick<
    PlannerResult['destinations'][number],
    'id' | 'name' | 'pricePerPerson' | 'vibe' | 'distanceKm'
  >[];
};

function Postcard({ vibe, name }: { vibe: string; name: string }) {
  const shore = /goa|beach|coast|island|sea|lake|water/i.test(vibe + ' ' + name);
  const city = /jaipur|heritage|city|history|royal|architecture|culture|temple|fort/i.test(vibe + ' ' + name);
  return (
    <svg viewBox="0 0 400 194" aria-hidden="true" className="postcard">
      <rect width="400" height="194" fill={shore ? '#9adace' : city ? '#f3ac82' : '#8eb5c0'} />
      <circle cx="288" cy="87" r="48" fill="#ffedb5" />
      <path d="M-5 71h202q-26-9-48-7-14-22-50-8-23-6-48 7Z" fill="#fff8e3" opacity=".72" />
      <path
        d="M230 49q10 0 14 6 2-8 11-10m-49-7q6 1 10 5 4-6 10-6"
        stroke="#25444a"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {shore ? (
        <g>
          <path d="M0 110q50-42 174 4l-174 19Z" fill="#427b71" />
          <path d="M0 113h400v90H0Z" fill="#218e96" />
          <path d="M219 125h100m-50 11h63m-139 0h40m64 11h74" stroke="#c2f4e6" strokeWidth="2" />
          <path d="M0 141q181 4 241 28t159-16v50H0Z" fill="#ffdfaa" stroke="#fff5dc" strokeWidth="5" />
          <path d="m254 109 19-31v31Z" fill="#fff8e9" />
          <path d="m276 109 1-20 14 20Z" fill="var(--berry)" />
          <path d="M251 112h44l-7 7h-30Z" fill="#254553" />
          <path d="M64 178Q102 93 78 53l-8 4q18 46-23 120Z" fill="#274748" />
          <path
            d="M77 52Q26 17 4 77q19-15 57-18-36 7-28 57 13-33 40-54 23 9 51 44-5-42-35-50 44 3 70 27-5-46-69-36 15-19 33-20-27-14-46 16Q49 0 14 21q40-2 63 31Z"
            fill="#114c49"
          />
        </g>
      ) : city ? (
        <g>
          <path d="M0 149Q40 60 154 120T400 102v100H0Z" fill="#cd6950" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <g
              key={i}
              transform={'translate(' + (4 + i * 56) + ' ' + [91, 114, 83, 64, 83, 114, 91][i] + ')'}
            >
              <path d="M0 118V0h56v118ZM-3-3h62v7H-3ZM4-6q-1-13 24-26Q53-19 52-6Z" fill="#923f47" />
              <path d="M8 115V23q0-10 20-17 20 7 20 17v92Z" fill="#e2875d" />
              <path d="M17 115V31q0-10 11-15 11 5 11 15v84Z" fill="#683445" />
              <path d="M0 47h56M28-31v-11" stroke="#ffce8f" strokeWidth="3" />
            </g>
          ))}
          <path d="M0 151h400v50H0Z" fill="#722f3a" />
          {Array.from({ length: 16 }, (_, i) => (
            <path
              key={i}
              transform={'translate(' + i * 25 + ' 158)'}
              fill="#f1aa74"
              d="M3 40V11Q3 4 12 0q9 4 9 11v29Z"
            />
          ))}
        </g>
      ) : (
        <g>
          <path d="M0 149 80 60l44 44 63-75 91 92 63-61 69 92v48H0Z" fill="#467489" />
          <path d="m137 88 50-59 68 69-61-36-11 14-8-10Z" fill="#f4faff" />
          <path d="M0 86Q75 143 189 130T400 95v110H0Z" fill="#236166" />
          <path d="M258 126q-118 30-48 42t-20 32h111q-25-30-72-39t29-35Z" fill="#f7d69e" />
          {[0, 28, 49, 80, 113, 139, 307, 334, 363, 389].map((x, i) => (
            <path
              key={i}
              d="M0 0h46L31-27h10L23-81 4-27h11Z"
              transform={'translate(' + x + ' 190) scale(' + (1 + (i % 4) * 0.22) + ')'}
              fill="#103c40"
            />
          ))}
        </g>
      )}
      <path d="M0 178q98-35 202-1t198-26v50H0Z" fill="rgb(var(--ink850))" />
      <g className="season-stars" fill="#fff">
        {Array.from({ length: 15 }, (_, i) => (
          <circle key={i} cx={(i * 193) % 400} cy={8 + ((i * 31) % 123)} r={1 + (i % 3)} />
        ))}
      </g>
    </svg>
  );
}

export function DestinationGallery() {
  const [data, setData] = useState<Summary | null>(null);
  const [page, setPage] = useState(0);
  useEffect(() => {
    const ctrl = new AbortController();
    fetch('/api/trip-planner?summary=1', { signal: ctrl.signal })
      .then(async (res) => {
        if (res.ok) setData(await res.json());
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, []);
  if (!data?.destinations.length) return null;
  const pages = Math.ceil(data.destinations.length / 3);
  return (
    <section className="gallery container-x" aria-label="Trip inspiration">
      <div className="gallery-top">
        <div>
          <p className="eyebrow">A change of scene</p>
          <h2>Three days from {data.origin.name}</h2>
        </div>
        {pages > 1 && (
          <div className="deck-control">
            <button aria-label="Previous trips" onClick={() => setPage((page + pages - 1) % pages)}>
              <ArrowLeft />
            </button>
            <button aria-label="Next trips" onClick={() => setPage((page + 1) % pages)}>
              <ArrowRight />
            </button>
          </div>
        )}
      </div>
      <div className="postcards" aria-live="polite">
        {data.destinations.slice(page * 3, page * 3 + 3).map((d) => (
          <Link key={d.id} href={'/trip-planner?to=' + encodeURIComponent(d.id)} className="trip-card">
            <Postcard vibe={d.vibe} name={d.name} />
            <div>
              <small>
                {d.vibe} · {d.distanceKm.toLocaleString('en-IN')} km
              </small>
              <h3>
                {d.name} <ArrowUpRight />
              </h3>
              <p>
                <b>{formatINR(d.pricePerPerson)}</b> / person
              </p>
            </div>
          </Link>
        ))}
      </div>
      <p className="mt-4 text-sm text-slate-400">
        Estimates for two travellers sharing a budget stay.{' '}
        <Link className="text-brand-gold-400 underline underline-offset-4" href="/trip-planner">
          Change city or dates
        </Link>
      </p>
    </section>
  );
}
