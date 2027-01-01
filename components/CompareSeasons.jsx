'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import Link from '@/components/Link';
import Icon from '@/components/Icon';
import { drawDrape, hexToRgb, loadPhoto, rgbToLab } from '@/lib/photo-engine';
import { SEASON_BLURBS, SEASON_METALS, SEASON_NAMES, SEASON_SLUGS } from '@/lib/season-estimate';

// Compare two color seasons side by side: palettes, traits, metals, the
// colors both can wear, and (optionally) each palette as a drape on your
// own photo. ?a=soft-autumn&b=soft-summer preselects a pair.

const TRAITS = {
  'light-spring': ['Warm-neutral', 'Light', 'Clear'],
  'warm-spring': ['Warm', 'Light to medium', 'Clear'],
  'bright-spring': ['Warm-neutral', 'Medium', 'Very bright'],
  'light-summer': ['Cool-neutral', 'Light', 'Soft'],
  'cool-summer': ['Cool', 'Light to medium', 'Soft'],
  'soft-summer': ['Cool-neutral', 'Medium', 'Very soft'],
  'soft-autumn': ['Warm-neutral', 'Medium', 'Very soft'],
  'warm-autumn': ['Warm', 'Medium to deep', 'Soft'],
  'deep-autumn': ['Warm-neutral', 'Deep', 'Rich'],
  'deep-winter': ['Cool-neutral', 'Deep', 'Clear'],
  'cool-winter': ['Cool', 'Medium to deep', 'Clear'],
  'bright-winter': ['Cool-neutral', 'Medium', 'Very bright'],
};

const POPULAR = [
  ['soft-autumn', 'soft-summer'],
  ['light-spring', 'light-summer'],
  ['deep-autumn', 'deep-winter'],
  ['bright-spring', 'bright-winter'],
  ['cool-summer', 'cool-winter'],
  ['warm-spring', 'warm-autumn'],
];

// Existing comparison guides on the site, by pair.
const GUIDES = {
  'soft-autumn|warm-autumn': 'soft-autumn-vs-warm-autumn',
  'cool-summer|soft-summer': 'soft-summer-vs-cool-summer',
  'light-summer|soft-summer': 'light-summer-vs-soft-summer',
  'cool-winter|deep-winter': 'cool-winter-vs-deep-winter',
};

const key = (a, b) => [a, b].sort().join('|');
const labOf = (hex) => rgbToLab(...hexToRgb(hex));
const dE = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);

export default function CompareSeasons({ palettes = {} }) {
  const uid = useId();
  const [a, setA] = useState('soft-autumn');
  const [b, setB] = useState('soft-summer');
  const [img, setImg] = useState(null);
  const [error, setError] = useState('');
  const [drapeA, setDrapeA] = useState(0);
  const [drapeB, setDrapeB] = useState(0);
  const caRef = useRef(null);
  const cbRef = useRef(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const qa = q.get('a');
    const qb = q.get('b');
    if (SEASON_SLUGS.includes(qa)) setA(qa);
    if (SEASON_SLUGS.includes(qb) && qb !== qa) setB(qb);
  }, []);

  function setPair(na, nb) {
    setA(na);
    setB(nb);
    setDrapeA(0);
    setDrapeB(0);
    try {
      const u = new URL(window.location.href);
      u.searchParams.set('a', na);
      u.searchParams.set('b', nb);
      window.history.replaceState(null, '', u);
    } catch {
      /* ignore */
    }
  }

  const pa = palettes[a] || [];
  const pb = palettes[b] || [];

  const shared = useMemo(() => {
    const out = [];
    for (const [n1, h1] of pa) {
      const l1 = labOf(h1);
      let best = null;
      for (const [n2, h2] of pb) {
        const d = dE(l1, labOf(h2));
        if (d < 14 && (!best || d < best.d)) best = { d, n2, h2 };
      }
      if (best) out.push([n1, h1, best.n2, best.h2]);
    }
    return out.slice(0, 4);
  }, [pa, pb]);

  useEffect(() => {
    if (!img) return;
    for (const [ref, list, i] of [
      [caRef, pa, drapeA],
      [cbRef, pb, drapeB],
    ]) {
      const c = ref.current;
      if (!c || !list[i]) continue;
      c.width = img.width;
      c.height = img.height;
      drawDrape(c.getContext('2d'), img, list[i][1], 0.74, false);
    }
  }, [img, pa, pb, drapeA, drapeB]);

  async function onFile(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setError('');
    try {
      setImg(await loadPhoto(file));
    } catch (err) {
      setError(err.message);
    }
  }

  const guide = GUIDES[key(a, b)];

  const col = (slug, list, which, drapeIdx, setDrape) => (
    <div className="cs-col">
      <label className="tos-select">
        <span>Season {which}</span>
        <select
          value={slug}
          onChange={(e) => {
            const v = e.target.value;
            if (which === 'A') setPair(v, v === b ? a : b);
            else setPair(v === a ? b : a, v);
          }}
        >
          {SEASON_SLUGS.map((s) => (
            <option key={s} value={s}>
              {SEASON_NAMES[s]}
            </option>
          ))}
        </select>
      </label>
      <h3 className="cs-name">{SEASON_NAMES[slug]}</h3>
      <p className="cs-blurb">{SEASON_BLURBS[slug]}</p>
      <div className="cs-pal" role="group" aria-label={`${SEASON_NAMES[slug]} colors`}>
        {list.map(([n, hex], i) => (
          <button
            key={hex + i}
            type="button"
            className={`cs-sw${img && drapeIdx === i ? ' is-on' : ''}`}
            style={{ background: hex }}
            title={`${n} ${hex}`}
            aria-label={img ? `Drape ${n} (${hex})` : `${n} ${hex}`}
            aria-pressed={img ? drapeIdx === i : undefined}
            onClick={() => img && setDrape(i)}
          />
        ))}
      </div>
      <dl className="cs-traits">
        <div>
          <dt>Undertone</dt>
          <dd>{TRAITS[slug][0]}</dd>
        </div>
        <div>
          <dt>Depth</dt>
          <dd>{TRAITS[slug][1]}</dd>
        </div>
        <div>
          <dt>Clarity</dt>
          <dd>{TRAITS[slug][2]}</dd>
        </div>
        <div>
          <dt>Metals</dt>
          <dd>{SEASON_METALS[slug]}</dd>
        </div>
      </dl>
      <Link href={`/guides/${slug}-color-palette`} className="cs-link">
        Full {SEASON_NAMES[slug]} palette →
      </Link>
    </div>
  );

  return (
    <section className="st-tool cs" aria-labelledby={`${uid}-heading`}>
      <div className="container">
        <h2 id={`${uid}-heading`} className="visually-hidden">
          Compare two color seasons
        </h2>
        <div className="cs-popular" role="group" aria-label="Popular comparisons">
          <span>Popular:</span>
          {POPULAR.map(([x, y]) => (
            <button
              key={x + y}
              type="button"
              className={`tos-tool${key(x, y) === key(a, b) ? ' is-on' : ''}`}
              aria-pressed={key(x, y) === key(a, b)}
              onClick={() => setPair(x, y)}
            >
              {SEASON_NAMES[x]} vs {SEASON_NAMES[y]}
            </button>
          ))}
        </div>

        <div className="cs-grid">
          {col(a, pa, 'A', drapeA, setDrapeA)}
          <div className="cs-vs" aria-hidden="true">
            vs
          </div>
          {col(b, pb, 'B', drapeB, setDrapeB)}
        </div>

        <div className="cs-panel">
          <div className="cs-shared">
            <h3>Colors both can wear</h3>
            {shared.length ? (
              <ul>
                {shared.map(([n1, h1, n2, h2]) => (
                  <li key={h1}>
                    <i style={{ background: h1 }} aria-hidden="true" />
                    <i style={{ background: h2 }} aria-hidden="true" />
                    <span>
                      {n1} / {n2}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p>These two palettes share almost no colors: they sit far apart on the season wheel.</p>
            )}
            {guide && (
              <p className="cs-guide">
                Read the full comparison: <Link href={`/guides/${guide}`}>{SEASON_NAMES[a]} vs {SEASON_NAMES[b]}</Link>.
              </p>
            )}
          </div>

          <div className="cs-drape">
            <h3>See both palettes on your photo</h3>
            <input id={`${uid}-file`} type="file" accept="image/*" className="visually-hidden" onChange={onFile} />
            {!img ? (
              <>
                <p>Add a front-facing selfie in daylight. Each palette is shown as a drape under your face; tap any swatch above to change it.</p>
                <label htmlFor={`${uid}-file`} className="btn btn-primary btn-sm st-upload">
                  <Icon name="upload" size={18} />
                  Upload photo
                </label>
                {error && (
                  <p className="tos-error" role="alert">
                    {error}
                  </p>
                )}
              </>
            ) : (
              <>
                <div className="cdt-pair">
                  {[
                    [caRef, a, pa[drapeA]],
                    [cbRef, b, pb[drapeB]],
                  ].map(([ref, s, c]) => (
                    <figure key={s} className="cdt-fig">
                      <canvas ref={ref} role="img" aria-label={`Your photo with a ${c?.[0]} drape from ${SEASON_NAMES[s]}`} />
                      <figcaption>
                        <i style={{ background: c?.[1] }} aria-hidden="true" />
                        {SEASON_NAMES[s]}: {c?.[0]}
                      </figcaption>
                    </figure>
                  ))}
                </div>
                <p className="cs-hint">The palette that makes your skin look smoother and your eyes brighter is the better match.</p>
                <label htmlFor={`${uid}-file`} className="tos-tool">
                  New photo
                </label>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
