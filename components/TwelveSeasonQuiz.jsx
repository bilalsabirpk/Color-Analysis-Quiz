'use client';

import { useId, useRef, useState } from 'react';
import Link from '@/components/Link';
import QuizForm from '@/components/QuizForm';
import { NEIGHBOR, SEASON_BLURBS, SEASON_NAMES, seasonFromScores } from '@/lib/season-estimate';

// 12-season color quiz: eight questions score warmth, depth and clarity,
// then the strongest of the three (the "dominant characteristic") picks one
// of the 12 sub-seasons. The closest neighbor season is shown as a
// runner-up, because quiz answers can't see your face.

const QUESTIONS = [
  {
    id: 'veins',
    q: 'In daylight, the veins on your inner wrist look…',
    options: [
      { label: 'Green or olive', s: { w: 2 } },
      { label: 'Blue or purple', s: { w: -2 } },
      { label: 'A mix / hard to tell', s: {} },
    ],
  },
  {
    id: 'metal',
    q: 'Which jewelry makes your skin look brighter?',
    options: [
      { label: 'Gold', s: { w: 1 } },
      { label: 'Silver', s: { w: -1 } },
      { label: 'Both look fine', s: {} },
    ],
  },
  {
    id: 'sun',
    q: 'After time in the sun, your skin usually…',
    options: [
      { label: 'Tans golden easily', s: { w: 1 } },
      { label: 'Burns or turns pink', s: { w: -1 } },
      { label: 'Burns first, then tans', s: {} },
    ],
  },
  {
    id: 'hair',
    q: 'Your natural hair color (no dye) is…',
    options: [
      { label: 'Blonde or light brown', s: { d: -2 } },
      { label: 'Medium brown or auburn', s: {} },
      { label: 'Dark brown or black', s: { d: 2 } },
    ],
  },
  {
    id: 'skin',
    q: 'Your skin is…',
    options: [
      { label: 'Fair or light', s: { d: -1 } },
      { label: 'Medium', s: {} },
      { label: 'Deep', s: { d: 1 } },
    ],
  },
  {
    id: 'eyes',
    q: 'Your eyes look…',
    options: [
      { label: 'Bright and clear, almost sparkling', s: { c: 2 } },
      { label: 'Soft and blended, a little greyed', s: { c: -2 } },
      { label: 'In between', s: {} },
    ],
  },
  {
    id: 'contrast',
    q: 'Between your hair, skin and eyes, the contrast is…',
    options: [
      { label: 'High: they stand out from each other', s: { c: 1 } },
      { label: 'Low: they blend together', s: { c: -1 } },
      { label: 'Medium', s: {} },
    ],
  },
  {
    id: 'colors',
    q: 'Near your face, which colors look better?',
    options: [
      { label: 'Bright, saturated colors', s: { c: 1 } },
      { label: 'Muted, dusty colors', s: { c: -1 } },
      { label: 'Both look fine', s: {} },
    ],
  },
];

const MAX = { w: 4, d: 3, c: 4 };

function score(answers) {
  const t = { w: 0, d: 0, c: 0 };
  for (const q of QUESTIONS) {
    const s = q.options[answers[q.id]]?.s || {};
    t.w += s.w || 0;
    t.d += s.d || 0;
    t.c += s.c || 0;
  }
  const season = seasonFromScores(t.w / MAX.w, t.d / MAX.d, t.c / MAX.c);
  return { season, alt: NEIGHBOR[season] };
}

const FAMILY = (slug) => slug.split('-')[1];

export default function TwelveSeasonQuiz({ palettes = {}, id = 'twelve-season-quiz', heading = 'Take the 12 Season Color Quiz', className = 'alt-bg' }) {
  const uid = useId();
  const [formKey, setFormKey] = useState(0);
  const [result, setResult] = useState(null);
  const resultRef = useRef(null);

  function reset() {
    setResult(null);
    setFormKey((k) => k + 1);
    requestAnimationFrame(() => document.getElementById(`${uid}-q0`)?.querySelector('input')?.focus());
  }

  const name = result ? SEASON_NAMES[result.season] : '';
  const alt = result ? SEASON_NAMES[result.alt] : '';

  return (
    <section id={id} className={className} aria-labelledby={`${uid}-heading`}>
      <div className="container">
        <QuizForm
          key={formKey}
          heading={heading}
          headingId={`${uid}-heading`}
          intro="Eight quick questions about your natural coloring. Answer in daylight, without makeup."
          icon="palettes"
          quizLabel="12 season quiz"
          swatches={['#F2795B', '#B9D6F2', '#B7410E', '#0F52BA', '#C9A0A6']}
          idBase={uid}
          questions={QUESTIONS}
          submitLabel="Find my season"
          onSubmit={(answers) => {
            setResult(score(answers));
            requestAnimationFrame(() => resultRef.current?.focus());
          }}
          onChange={() => setResult(null)}
        />

        <div aria-live="polite">
          {result && (
            <div className="ut-result tf-result" tabIndex={-1} ref={resultRef} aria-labelledby={`${uid}-rt`}>
              <div className="ut-result-main">
                <p className="ut-kicker">Your 12-season result</p>
                <h3 id={`${uid}-rt`}>{name}</h3>
                <p className="ut-tagline">{SEASON_BLURBS[result.season]}</p>
                {palettes[result.season]?.length > 0 && (
                  <div className="tsq-swatches" aria-label={`${name} colors`}>
                    {palettes[result.season].map(([n, hex]) => (
                      <span key={hex} className="tsq-sw">
                        <i style={{ background: hex }} aria-hidden="true" />
                        <span>{n}</span>
                      </span>
                    ))}
                  </div>
                )}
                <p className="ut-tip">
                  Close second: <strong>{alt}</strong>. If the colors above feel a little off, compare the two
                  palettes in daylight and keep the one that makes your skin look clearer.
                </p>
              </div>
              <div className="ut-result-side">
                <div className="ut-cta tf-cta">
                  <Link href={`/guides/${result.season}-color-palette`} className="btn btn-primary btn-sm">
                    {name} palette →
                  </Link>
                  <Link href={`/makeup-cheat-sheet?season=${result.season}`} className="btn btn-outline btn-sm">
                    My makeup cheat sheet
                  </Link>
                  <Link href={`/compare-color-seasons?a=${result.season}&b=${result.alt}`} className="btn btn-outline btn-sm">
                    Compare with {alt}
                  </Link>
                  <button type="button" className="ut-reset" onClick={reset}>
                    Start over
                  </button>
                </div>
                <p className="ut-note">
                  Want a second opinion from a photo? Try the <Link href="/#quiz">photo color analysis</Link>, then
                  read about the <Link href={`/guides/${FAMILY(result.season)}-color-palette`}>whole {FAMILY(result.season)} family</Link>.
                </p>
              </div>
            </div>
          )}
        </div>

        <p className="ut-disclaimer">An estimate based on your answers, not a professional draping session.</p>
      </div>
    </section>
  );
}
