'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from '@/components/Link';
import { hexToRgb, rgbToLab } from '@/lib/photo-engine';
import { SEASON_NAMES } from '@/lib/season-estimate';

// Outfit color matcher: pick the color of one piece of clothing and see
// four ready outfits (classic neutral, tonal, accent and analogous), named
// colors that go with it, and which color seasons wear it best.
// ?color=navy preselects a base color.

// Base colors people usually ask about ("what colors go with …").
const BASES = [
  ['Navy', '#1F2F4F'], ['Black', '#141414'], ['White', '#F7F7F5'], ['Grey', '#8A8D91'],
  ['Beige', '#D8C3A5'], ['Camel', '#C19A6B'], ['Brown', '#5C3A21'], ['Olive', '#6B7A2E'],
  ['Burgundy', '#6D1F2A'], ['Red', '#C8102E'], ['Pink', '#E8A0B4'], ['Hot pink', '#E0218A'],
  ['Orange', '#E8752A'], ['Mustard', '#D4A017'], ['Yellow', '#F2D04B'], ['Green', '#2E8B57'],
  ['Emerald', '#00704A'], ['Sage', '#9CAE99'], ['Teal', '#2E6B6B'], ['Light blue', '#A9C6E8'],
  ['Royal blue', '#2B4BA8'], ['Lavender', '#B9A7D9'], ['Purple', '#5B2A86'], ['Denim', '#4F6D8F'],
];

// Fashion color names used to name the matched colors.
const NAMES = [
  ...BASES,
  ['Cream', '#F3E5C8'], ['Ivory', '#F6EBD9'], ['Charcoal', '#3A3A42'], ['Taupe', '#9C8A80'],
  ['Stone', '#B8AFA3'], ['Chocolate', '#4A3326'], ['Cognac', '#9A4E25'], ['Tan', '#C69C6D'],
  ['Khaki', '#B5A77A'], ['Forest green', '#2E5939'], ['Mint', '#B7DCC8'], ['Aqua', '#7FCFC8'],
  ['Turquoise', '#1FB5AD'], ['Cobalt', '#0047AB'], ['Powder blue', '#B9D6F2'], ['Slate blue', '#5E6E8C'],
  ['Plum', '#6B2D5C'], ['Mauve', '#A8899C'], ['Dusty rose', '#C9A0A6'], ['Blush', '#F2C6C2'],
  ['Coral', '#F27E63'], ['Peach', '#F4B49A'], ['Rust', '#B5532A'], ['Terracotta', '#C0603F'],
  ['Brick', '#9C4A35'], ['Wine', '#5C1A2B'], ['Gold', '#C9A227'], ['Lemon', '#F5E27A'],
  ['Lilac', '#C8A2C8'], ['Violet', '#8E5BD9'], ['Fuchsia', '#C93C7E'], ['Raspberry', '#B3446C'],
  ['Chartreuse', '#B5C93A'], ['Moss', '#7A8450'], ['Petrol', '#1F5A6B'], ['Sky blue', '#7FB3E0'],
];

const NAME_LABS = NAMES.map(([n, h]) => [n, h, rgbToLab(...hexToRgb(h))]);
const dE = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);

function nearest(lab, skip = []) {
  let best = null;
  for (const [n, h, l] of NAME_LABS) {
    if (skip.includes(n)) continue;
    const d = dE(lab, l);
    if (!best || d < best.d) best = { name: n, hex: h, d };
  }
  return best;
}

const toLch = ([L, a, b]) => [L, Math.hypot(a, b), (Math.atan2(b, a) * 180) / Math.PI];
const fromLch = ([L, C, H]) => [L, C * Math.cos((H * Math.PI) / 180), C * Math.sin((H * Math.PI) / 180)];
const named = (lab, skip) => nearest(lab, skip);

function buildOutfits(name, hex) {
  const lab = rgbToLab(...hexToRgb(hex));
  const [L, C, H] = toLch(lab);
  const used = [name];
  const pick = (l) => {
    const n = named(l, used);
    used.push(n.name);
    return n;
  };
  const base = { name, hex };
  const neutral = C < 12;

  // Classic: a light or dark neutral plus a mid neutral.
  const light = L < 55;
  const n1 = light ? (L < 25 ? { name: 'White', hex: '#F7F7F5' } : { name: 'Cream', hex: '#F3E5C8' }) : L > 85 ? { name: 'Navy', hex: '#1F2F4F' } : { name: 'Charcoal', hex: '#3A3A42' };
  const n2 = light ? { name: 'Camel', hex: '#C19A6B' } : { name: 'Denim', hex: '#4F6D8F' };
  const classic = [base, n1.name === name ? { name: 'Beige', hex: '#D8C3A5' } : n1, n2.name === name ? { name: 'Grey', hex: '#8A8D91' } : n2];

  // Tonal: lighter and darker versions of the same color.
  const tonal = [base, pick(fromLch([Math.min(95, L + 28), C * 0.7, H])), pick(fromLch([Math.max(12, L - 28), C * 0.9, H]))];

  // Accent: the opposite hue, softened, as a pop color.
  const acc = neutral
    ? [base, { name: 'Red', hex: '#C8102E' }, { name: 'Cream', hex: '#F3E5C8' }]
    : [base, pick(fromLch([Math.min(80, Math.max(35, L)), Math.max(30, C * 0.8), H + 180])), pick(fromLch([L > 55 ? 30 : 88, 8, H]))];

  // Analogous: neighbors on the color wheel.
  const ana = neutral
    ? [base, { name: 'Burgundy', hex: '#6D1F2A' }, { name: 'Taupe', hex: '#9C8A80' }]
    : [base, pick(fromLch([L, C, H + 35])), pick(fromLch([Math.max(20, L - 10), C, H - 35]))];

  return [
    { title: 'Classic', note: 'Safe for work and every day.', items: classic },
    { title: 'Tonal', note: 'One color in three depths: polished and slimming.', items: tonal },
    { title: 'With an accent', note: 'A contrasting pop for a bolder look.', items: acc },
    neutral
      ? { title: 'With a rich color', note: 'A deep color keeps a neutral outfit interesting.', items: ana }
      : { title: 'Neighbors', note: 'Colors next to it on the wheel: soft and easy.', items: ana },
  ];
}

function goesWith(name, hex) {
  const lab = rgbToLab(...hexToRgb(hex));
  const [L, C, H] = toLch(lab);
  const out = [];
  const add = (n) => n && !out.some((o) => o.name === n.name) && n.name !== name && out.push(n);
  ['White', 'Cream', 'Navy', 'Charcoal', 'Camel', 'Grey'].forEach((n) => {
    const h = NAMES.find((x) => x[0] === n)[1];
    const d = dE(lab, rgbToLab(...hexToRgb(h)));
    if (d > 25) add({ name: n, hex: h });
  });
  if (C >= 12) {
    [180, 150, 210, 35, -35].forEach((dh) => add(nearest(fromLch([L, Math.max(28, C), H + dh]), [name])));
  } else {
    ['Burgundy', 'Cobalt', 'Emerald', 'Mustard', 'Blush'].forEach((n) => add({ name: n, hex: NAMES.find((x) => x[0] === n)[1] }));
  }
  return out.slice(0, 9);
}

function Figure({ items }) {
  const [top, bottom, extra] = items;
  return (
    <svg viewBox="0 0 120 150" className="om-fig" aria-hidden="true">
      <path d="M38 18 L52 12 Q60 20 68 12 L82 18 L100 40 L88 50 L82 44 L82 78 L38 78 L38 44 L32 50 L20 40 Z" fill={top.hex} stroke="rgba(0,0,0,.18)" />
      <path d="M40 80 L80 80 L84 136 L64 136 L60 98 L56 136 L36 136 Z" fill={bottom.hex} stroke="rgba(0,0,0,.18)" />
      <rect x="32" y="136" width="24" height="9" rx="4" fill={extra.hex} stroke="rgba(0,0,0,.18)" />
      <rect x="64" y="136" width="24" height="9" rx="4" fill={extra.hex} stroke="rgba(0,0,0,.18)" />
    </svg>
  );
}

export default function OutfitMatcher({ seasonLabs = {} }) {
  const uid = useId();
  const [base, setBase] = useState(BASES[0]);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('color');
    const hit = q && BASES.find(([n]) => n.toLowerCase().replace(/\s+/g, '-') === q.toLowerCase());
    if (hit) setBase(hit);
  }, []);

  function choose(b) {
    setBase(b);
    try {
      const u = new URL(window.location.href);
      if (BASES.includes(b)) u.searchParams.set('color', b[0].toLowerCase().replace(/\s+/g, '-'));
      else u.searchParams.delete('color');
      window.history.replaceState(null, '', u);
    } catch {
      /* ignore */
    }
  }

  const [name, hex] = base;
  const outfits = useMemo(() => buildOutfits(name, hex), [name, hex]);
  const matches = useMemo(() => goesWith(name, hex), [name, hex]);
  const seasons = useMemo(() => {
    const lab = rgbToLab(...hexToRgb(hex));
    return Object.entries(seasonLabs)
      .map(([s, labs]) => [s, Math.min(...labs.map((l) => dE(lab, l)))])
      .sort((x, y) => x[1] - y[1])
      .slice(0, 3)
      .map(([s]) => s);
  }, [hex, seasonLabs]);

  return (
    <section className="st-tool om" aria-labelledby={`${uid}-heading`}>
      <div className="container">
        <h2 id={`${uid}-heading`} className="visually-hidden">
          Outfit color matcher
        </h2>
        <div className="om-layout">
          <div className="st-side om-pick">
            <div className="st-side-head">
              <span>1. Pick a clothing color</span>
            </div>
            <div className="om-bases" role="group" aria-label="Base colors">
              {BASES.map((b) => (
                <button key={b[0]} type="button" className={`tos-sw${b === base ? ' is-on' : ''}`} aria-pressed={b === base} onClick={() => choose(b)}>
                  <i style={{ background: b[1] }} aria-hidden="true" />
                  <span>{b[0]}</span>
                </button>
              ))}
            </div>
            <label className="tos-custom">
              <span>Or pick any color</span>
              <input
                type="color"
                value={hex.toLowerCase()}
                onChange={(e) => {
                  const h = e.target.value.toUpperCase();
                  choose([nearest(rgbToLab(...hexToRgb(h))).name, h]);
                }}
              />
            </label>
          </div>

          <div className="om-main">
            <p className="om-kicker">2. Outfits with</p>
            <h3 className="om-title">
              <i style={{ background: hex }} aria-hidden="true" />
              {name} <code>{hex}</code>
            </h3>
            <ul className="om-outfits">
              {outfits.map((o) => (
                <li key={o.title} className="om-card">
                  <Figure items={o.items} />
                  <div>
                    <h4>{o.title}</h4>
                    <p>{o.note}</p>
                    <ul className="om-items">
                      {o.items.map((it, i) => (
                        <li key={i}>
                          <i style={{ background: it.hex }} aria-hidden="true" />
                          {i === 0 ? 'Top' : i === 1 ? 'Bottom' : 'Shoes and bag'}: {it.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>

            <div className="om-more">
              <div>
                <h4>Colors that go with {name.toLowerCase()}</h4>
                <ul className="om-chips">
                  {matches.map((m) => (
                    <li key={m.name}>
                      <i style={{ background: m.hex }} aria-hidden="true" />
                      {m.name}
                    </li>
                  ))}
                </ul>
              </div>
              {seasons.length > 0 && (
                <div>
                  <h4>Who wears {name.toLowerCase()} best</h4>
                  <p>
                    {name} sits closest to the{' '}
                    {seasons.map((s, i) => (
                      <span key={s}>
                        {i > 0 && (i === seasons.length - 1 ? ' and ' : ', ')}
                        <Link href={`/guides/${s}-color-palette`}>{SEASON_NAMES[s]}</Link>
                      </span>
                    ))}{' '}
                    palettes. Not sure of your season? Take the <Link href="/what-colors-look-good-on-me">what colors look good on me quiz</Link>.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
