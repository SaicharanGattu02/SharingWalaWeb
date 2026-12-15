import React from 'react';

/** Original layered railway poster. Static geometry, motion is opt-in via CSS. */
export function Landscape() {
  return (
    <svg aria-hidden="true" className="landscape" viewBox="0 0 720 560" fill="none">
      <defs>
        <linearGradient id="dusk" x1="0" y1="0" x2=".23" y2="1">
          <stop stopColor="var(--sky)" />
          <stop offset=".38" stopColor="var(--sky-mid)" />
          <stop offset=".71" stopColor="var(--horizon)" />
          <stop offset="1" stopColor="var(--berry)" />
        </linearGradient>
        <linearGradient id="river" x1="0" y1="0" x2=".5" y2="1">
          <stop stopColor="#ffe3ad" />
          <stop offset="1" stopColor="var(--sky-mid)" />
        </linearGradient>
        <clipPath id="vista">
          <path d="M25 532V317C25 139 170 16 366 16s329 133 329 301v215Z" />
        </clipPath>
        <g id="pine">
          <path fill="currentColor" d="M-2 0h4v-14h16L8-33h6L6-49h5L0-75l-11 26h5l-8 16h6l-10 19h16Z" />
          <path className="snowcap" fill="#e2f4f8" d="m0-75 9 22-9-5-9 5Z" />
        </g>
        <g id="coach">
          <rect x="0" y="0" width="75" height="25" rx="5" fill="#fff5d8" />
          <path d="M0 17h75v7H0z" fill="var(--train)" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={5 + i * 13} y="5" width="10" height="8" rx="2" fill="#153d48" />
          ))}
          <path d="M9 26h12m31 0h12" stroke="#182e30" strokeWidth="4" />
        </g>
        <g id="kite">
          <path d="M0 0Q-38-21 0-43Q38-21 0 0Z" fill="var(--train)" />
          <path d="M0 0Q-15-25 0-43Q15-25 0 0Z" fill="#ffedbf" />
          <path d="M-4 1h8l-1 6h-6Z" fill="#733f30" />
        </g>
      </defs>
      <path
        stroke="var(--accent)"
        strokeOpacity=".4"
        strokeDasharray="2 6"
        d="M12 530V317C12 130 169 3 366 3s342 136 342 314v213"
      />
      <g clipPath="url(#vista)">
        <path fill="url(#dusk)" d="M0 0h720v560H0z" />
        <g className="far">
          <circle cx="420" cy="209" r="115" fill="#fff0b0" opacity=".13" />
          <circle cx="420" cy="209" r="92" fill="#fff0b0" opacity=".25" />
          <circle cx="420" cy="209" r="75" fill="var(--disc)" />
          <g fill="#fff6d9" opacity=".72">
            <path d="M70 176h210c-24-13-55-9-65-8-9-22-44-25-57-12-19-4-30 0-36 10Z" />
            <path d="M475 162h204c-20-13-49-9-73-10-19-35-68-20-72-2-23-2-46 2-59 12Z" />
          </g>
          <g stroke="#193f47" strokeWidth="2.6" strokeLinecap="round">
            <path d="M277 114q9-2 15 5 4-9 14-11M250 132q6-1 10 4 3-6 9-7M302 144q6-1 10 3 3-6 9-7" />
          </g>
          <path
            d="M-10 320 137 200l35 18 82-62 55 56 16-9 84 78 130-102 40 28 46-27 125 76v130H0Z"
            fill="var(--far)"
          />
          <path
            d="m159 234 95-78 55 56-37-15-14 12-12-20-38 34 11-21Zm276 34 104-89 40 28-29-6-18 23 2-17Z"
            fill="#fff4d7"
            opacity=".85"
          />
        </g>
        <g className="balloon">
          <use href="#kite" transform="translate(181 140) scale(1.18)" />
          <use href="#kite" transform="translate(549 108) scale(.65)" />
        </g>
        <path fill="var(--mid)" d="M0 240Q80 203 190 252T387 306Q502 243 567 252L720 172v283H0Z" />
        <path fill="var(--ridge)" d="M0 259Q135 219 284 306T532 292L720 213v239H0Z" />
        <path
          d="M352 320q168 6 29 44t32 36q200 5 84 68t62 82H157q-13-90 144-110t-10-32q-148-17 35-52t26-36Z"
          fill="url(#river)"
        />
        <g stroke="#fff1bb" strokeLinecap="round" opacity=".7">
          <path d="M340 366h39m14 49h64m-156 49h152m-115 11h87m-31-48h32m-181 53h33" />
        </g>
        <path d="M0 348h720v178H0Z" fill="none" />
        <g fill="var(--near)">
          {Array.from({ length: 7 }, (_, i) => (
            <path
              key={i}
              transform={'translate(' + i * 108 + ' 0)'}
              d="M0 339h109v114H97v-44q0-49-43-49t-43 49v44H0Z"
            />
          ))}
          <rect y="334" width="720" height="10" />
          {[216, 324, 432, 540].map((x) => (
            <path key={x} transform={'translate(' + x + ' 450)'} d="M-11 0h22l5 5h-32Z" />
          ))}
          <path
            d="M302 458h44m58 0h56"
            stroke="var(--near)"
            opacity=".45"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
        <g className="train">
          {[0, 1, 2].map((i) => (
            <use key={i} href="#coach" x={160 + i * 77} y="305" />
          ))}
          <path d="M391 310q0-5 6-5h39q13 0 34 18 8 8-5 8h-74Z" fill="#fff6dc" />
          <path d="M432 309h12l14 10h-26Zm-35 1h13v8h-13Z" fill="#16394a" />
          <path d="M391 322h77q11 8-5 8h-72Z" fill="var(--train)" />
          <path d="M403 332h15m19 0h15" stroke="#153139" strokeWidth="4" />
        </g>
        <path
          fill="var(--ridge)"
          d="M0 324q106 7 236 86-97 0-194 96H0ZM720 272Q530 344 496 388l40 141h184Z"
        />
        <path
          fill="var(--near)"
          d="M0 309q97 15 142 68t191 79Q175 481 191 561H0Zm720-8q-50 87-135 107t-143 73l51 95h227Z"
        />
        {[35, 67, 96, 122, 138, 160, 174, 205, 233, 545, 569, 595, 622, 648, 669, 695].map((x, i) => (
          <use
            key={x}
            href="#pine"
            color="var(--near)"
            transform={
              'translate(' +
              x +
              ' ' +
              (345 + Math.min(x, 720 - x) * 0.48) +
              ') scale(' +
              (1 + ((i * 37) % 7) / 6) +
              ')'
            }
          />
        ))}
        <path d="M0 422q109 17 194 55t215 33 311-104v154H0Z" fill="rgb(var(--ink950))" />
        <g className="season-stars" fill="var(--disc)">
          {Array.from({ length: 39 }, (_, i) => (
            <circle
              key={i}
              cx={48 + ((i * 177 + i * i * 13) % 625)}
              cy={20 + ((i * 87 + i * i * 17) % 259)}
              r={1 + (i % 3)}
            />
          ))}
        </g>
        <g className="baubles">
          <use href="#pine" color="var(--brand)" transform="translate(618 381) scale(2.25)" />
          <path fill="#ffd578" d="m618 192 4 10 11 1-8 7 2 11-9-5-10 5 2-11-8-7 11-1z" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <circle
              key={i}
              cx={618 + (i % 2 ? 1 : -1) * (i * 2.5)}
              cy={235 + i * 14}
              r="4"
              fill={i % 2 ? 'var(--train)' : '#ffedb0'}
            />
          ))}
        </g>
      </g>
    </svg>
  );
}
