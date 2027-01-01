'use client';

import { useId, useRef, useState } from 'react';
import Link from '@/components/Link';
import QuizForm from '@/components/QuizForm';
import { NEIGHBOR, SEASON_METALS, SEASON_NAMES, seasonFromScores } from '@/lib/season-estimate';

// "What colors look good on me?" quiz. Seven everyday questions (what you
// see in the mirror, not color-theory terms) are scored for warmth, depth
// and clarity. The answer is a practical color list: colors for near the
// face, everyday neutrals, statement colors, metal and what to avoid. The
// matching season is shown second, as the name of that palette.

const QUESTIONS = [
  {
    id: 'white',
    q: 'Next to your face, which white looks better?',
    options: [
      { label: 'Cream or ivory', s: { w: 1 } },
      { label: 'Pure bright white', s: { w: -1, c: 1 } },
      { label: 'Soft off-white', s: { c: -1 } },
    ],
  },
  {
    id: 'metal',
    q: 'Which jewelry makes you look more awake?',
    options: [
      { label: 'Gold', s: { w: 1 } },
      { label: 'Silver', s: { w: -1 } },
      { label: 'Both, or rose gold', s: {} },
    ],
  },
  {
    id: 'veins',
    q: 'The veins on your inner wrist look…',
    options: [
      { label: 'Green or olive', s: { w: 2 } },
      { label: 'Blue or purple', s: { w: -2 } },
      { label: 'A mix of both', s: {} },
    ],
  },
  {
    id: 'hair',
    q: 'Your natural hair color (no dye) is…',
    options: [
      { label: 'Blonde or light brown', s: { d: -2 } },
      { label: 'Medium brown, red or auburn', s: {} },
      { label: 'Dark brown or black', s: { d: 2 } },
    ],
  },
  {
    id: 'skin',
    q: 'Your skin is…',
    options: [
      { label: 'Fair or light', s: { d: -1 } },
      { label: 'Medium or tan', s: {} },
      { label: 'Deep', s: { d: 1 } },
    ],
  },
  {
    id: 'compliments',
    q: 'You get the most compliments in…',
    options: [
      { label: 'Bright colors: red, cobalt, fuchsia', s: { c: 2 } },
      { label: 'Soft colors: dusty rose, sage, taupe', s: { c: -2 } },
      { label: 'Not sure', s: {} },
    ],
  },
  {
    id: 'black',
    q: 'When you wear black near your face, you look…',
    options: [
      { label: 'Sharp and striking', s: { c: 1, d: 1 } },
      { label: 'Tired or washed out', s: { c: -1, d: -1 } },
      { label: 'Fine, nothing special', s: {} },
    ],
  },
];

const MAX = { w: 4, d: 4, c: 4 };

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

function Swatches({ colors, label }) {
  return (
    <div className="tsq-swatches" aria-label={label}>
      {colors.map(([n, hex]) => (
        <span key={`${n}${hex}`} className="tsq-sw">
          <i style={{ background: hex }} aria-hidden="true" />
          <span>
            {n} <small>{hex}</small>
          </span>
        </span>
      ))}
    </div>
  );
}

export default function WhatColorsQuiz({ data = {} }) {
  const uid = useId();
  const [formKey, setFormKey] = useState(0);
  const [result, setResult] = useState(null);
  const resultRef = useRef(null);

  function reset() {
    setResult(null);
    setFormKey((k) => k + 1);
    requestAnimationFrame(() => document.getElementById(`${uid}-q0`)?.querySelector('input')?.focus());
  }

  const d = result ? data[result.season] : null;
  const name = result ? SEASON_NAMES[result.season] : '';

  return (
    <section id="what-colors-quiz" className="alt-bg wcq" aria-labelledby={`${uid}-heading`}>
      <div className="container">
        <QuizForm
          key={formKey}
          heading="What Colors Look Good on Me? Take the Quiz"
          headingId={`${uid}-heading`}
          intro="Seven quick questions about what you see in the mirror. Answer in daylight, without makeup."
          icon="palette"
          quizLabel="What colors suit me quiz"
          swatches={['#F2795B', '#0F52BA', '#9CAF88', '#B3446C', '#D4A017']}
          idBase={uid}
          questions={QUESTIONS}
          submitLabel="Show my colors"
          onSubmit={(answers) => {
            setResult(score(answers));
            requestAnimationFrame(() => resultRef.current?.focus());
          }}
          onChange={() => setResult(null)}
        />

        <div aria-live="polite">
          {result && d && (
            <div className="ut-result tf-result wcq-result" tabIndex={-1} ref={resultRef} aria-labelledby={`${uid}-rt`}>
              <div className="ut-result-main">
                <p className="ut-kicker">Colors that look good on you</p>
                <h3 id={`${uid}-rt`}>Your best colors near your face</h3>
                <Swatches colors={d.best} label="Best colors" />
                <h4 className="wcq-h">Everyday neutrals</h4>
                <Swatches colors={d.neutrals} label="Neutrals" />
                <h4 className="wcq-h">Statement colors</h4>
                <Swatches colors={d.statement} label="Statement colors" />
              </div>
              <div className="ut-result-side">
                <p className="ut-tagline">
                  These colors match the <strong>{name}</strong> palette.
                </p>
                <p className="ut-metal">
                  <strong>Best metal:</strong> {SEASON_METALS[result.season]}
                </p>
                <p className="ut-metal">
                  <strong>Keep away from your face:</strong> {d.avoid}
                </p>
                <div className="ut-cta tf-cta">
                  <Link href={`/guides/${result.season}-color-palette`} className="btn btn-primary btn-sm">
                    Full {name} palette →
                  </Link>
                  <Link href="/does-this-color-suit-me" className="btn btn-outline btn-sm">
                    Check one color
                  </Link>
                  <button type="button" className="ut-reset" onClick={reset}>
                    Start over
                  </button>
                </div>
                <p className="ut-note">
                  If a few colors feel off, try the close match: <Link href={`/guides/${result.alt}-color-palette`}>{SEASON_NAMES[result.alt]}</Link>. For a
                  result from your own face, use the <Link href="/#quiz">photo color analysis</Link>.
                </p>
              </div>
            </div>
          )}
        </div>

        <p className="ut-disclaimer">An estimate based on your answers. Your own mirror in daylight has the final say.</p>
      </div>
    </section>
  );
}
