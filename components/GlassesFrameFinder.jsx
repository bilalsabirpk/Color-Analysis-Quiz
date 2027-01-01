'use client';

import { useId, useRef, useState } from 'react';
import Link from '@/components/Link';
import QuizForm from '@/components/QuizForm';

// Glasses frame color finder: undertone (veins, metal, hair) plus contrast
// and style → frame colors and finishes that suit the face, with hex
// reference swatches. Frame shape is a separate question (face shape), so
// this tool only covers color.

const QUESTIONS = [
  {
    id: 'veins',
    q: 'In daylight, the veins on your inner wrist look…',
    options: [
      { label: 'Green or olive', v: { w: 2 } },
      { label: 'Blue or purple', v: { w: -2 } },
      { label: 'A mix / hard to tell', v: {} },
    ],
  },
  {
    id: 'metal',
    q: 'Which jewelry makes your skin look brighter?',
    options: [
      { label: 'Gold', v: { w: 1 } },
      { label: 'Silver', v: { w: -1 } },
      { label: 'Both look fine', v: {} },
    ],
  },
  {
    id: 'hair',
    q: 'Your hair color right now is…',
    options: [
      { label: 'Golden, red, copper or warm brown', v: { w: 1 } },
      { label: 'Ash blonde, cool brown or black', v: { w: -1 } },
      { label: 'Grey, silver or white', v: { w: -1, k: -1 } },
    ],
  },
  {
    id: 'contrast',
    q: 'Between your hair, skin and eyes, the contrast is…',
    options: [
      { label: 'High: they stand out from each other', v: { k: 2 } },
      { label: 'Medium', v: {} },
      { label: 'Low: they blend together', v: { k: -2 } },
    ],
  },
  {
    id: 'style',
    q: 'What do you want your glasses to do?',
    options: [
      { label: 'Blend in for everyday wear', v: { s: 0 } },
      { label: 'Make a statement', v: { s: 1 } },
    ],
  },
];

const FRAMES = {
  warm: {
    label: 'Warm undertone',
    core: [
      ['Tortoiseshell', '#8B5A2B', 'The most flattering frame color for warm skin.'],
      ['Honey or amber', '#C68E3F', 'Lightens the face and picks up golden tones.'],
      ['Gold metal', '#C9A227', 'Thin gold rims look polished and soft.'],
      ['Warm brown', '#6E4423', 'A softer everyday choice than black.'],
    ],
    statement: [['Olive green', '#6B7A2E'], ['Brick red', '#A8432F']],
    avoid: 'Bright silver, icy pastels and stark blue-black frames close to the face.',
  },
  cool: {
    label: 'Cool undertone',
    core: [
      ['Black', '#111111', 'Crisp and classic, best with dark hair.'],
      ['Silver or gunmetal', '#8A8D91', 'Thin cool metals echo silver jewelry.'],
      ['Navy', '#1F3A5F', 'Softer than black, still sharp.'],
      ['Grey crystal', '#A8B0B8', 'A light, modern frame for fair cool skin.'],
    ],
    statement: [['Burgundy', '#7A1F3D'], ['Cobalt blue', '#0047AB']],
    avoid: 'Orange, mustard and yellow-gold tortoiseshell close to the face.',
  },
  neutral: {
    label: 'Neutral undertone',
    core: [
      ['Soft tortoiseshell', '#9C7A5B', 'A balanced pattern that works with most outfits.'],
      ['Rose gold', '#B76E79', 'Sits between gold and silver, like your skin.'],
      ['Taupe', '#8B7D72', 'A quiet neutral that never looks harsh.'],
      ['Clear crystal', '#E3E7EA', 'Lets your natural coloring show.'],
    ],
    statement: [['Muted teal', '#2E8B7A'], ['Deep plum', '#6B2D5C']],
    avoid: 'Very bright neon colors that overpower the face.',
  },
};

const CONTRAST_TIPS = {
  high: 'High contrast: you can wear dark, solid and thicker frames. Black, deep tortoiseshell and navy look natural on you.',
  medium: 'Medium contrast: medium-weight frames in mid tones look best. Very thick black frames can feel heavy.',
  low: 'Low contrast: thin metal, translucent and soft-colored frames look best. Heavy black frames can look harsh.',
};

function score(answers) {
  const t = { w: 0, k: 0, s: 0 };
  for (const q of QUESTIONS) {
    const v = q.options[answers[q.id]]?.v || {};
    t.w += v.w || 0;
    t.k += v.k || 0;
    t.s += v.s || 0;
  }
  const undertone = t.w >= 2 ? 'warm' : t.w <= -2 ? 'cool' : 'neutral';
  const contrast = t.k >= 2 ? 'high' : t.k <= -2 ? 'low' : 'medium';
  return { undertone, contrast, statement: t.s > 0 };
}

export default function GlassesFrameFinder({ id = 'glasses-frame-finder', heading = 'Find Your Glasses Frame Color', className = 'alt-bg' }) {
  const uid = useId();
  const [formKey, setFormKey] = useState(0);
  const [result, setResult] = useState(null);
  const resultRef = useRef(null);

  function reset() {
    setResult(null);
    setFormKey((k) => k + 1);
    requestAnimationFrame(() => document.getElementById(`${uid}-q0`)?.querySelector('input')?.focus());
  }

  const f = result ? FRAMES[result.undertone] : null;
  // Low contrast: lead with the lightest frames; high contrast: the darkest.
  const core = f
    ? result.contrast === 'low'
      ? [...f.core].reverse()
      : f.core
    : [];

  return (
    <section id={id} className={className} aria-labelledby={`${uid}-heading`}>
      <div className="container">
        <QuizForm
          key={formKey}
          heading={heading}
          headingId={`${uid}-heading`}
          intro="Five quick questions about your coloring and style. Answer in daylight."
          icon="glasses"
          quizLabel="Glasses quiz"
          swatches={['#8B5A2B', '#111111', '#B76E79', '#C9A227', '#1F3A5F']}
          idBase={uid}
          questions={QUESTIONS}
          submitLabel="Show my frame colors"
          onSubmit={(answers) => {
            setResult(score(answers));
            requestAnimationFrame(() => resultRef.current?.focus());
          }}
          onChange={() => setResult(null)}
        />

        <div aria-live="polite">
          {result && f && (
            <div className="ut-result tf-result" tabIndex={-1} ref={resultRef} aria-labelledby={`${uid}-rt`}>
              <div className="ut-result-main">
                <p className="ut-kicker">Your frame colors</p>
                <h3 id={`${uid}-rt`}>{f.label}</h3>
                <p className="ut-tagline">{CONTRAST_TIPS[result.contrast]}</p>
                <ul className="gff-list">
                  {core.map(([n, hex, note]) => (
                    <li key={n}>
                      <i style={{ background: hex }} aria-hidden="true" />
                      <span>
                        <strong>{n}</strong> <code>{hex}</code>
                        <br />
                        {note}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="ut-result-side">
                <p className="ut-metal">
                  <strong>{result.statement ? 'Statement colors for you:' : 'For a bolder pair:'}</strong>{' '}
                  {f.statement.map(([n, hex], i) => (
                    <span key={n} className="gff-chip">
                      <i style={{ background: hex }} aria-hidden="true" />
                      {n}
                      {i < f.statement.length - 1 ? ', ' : ''}
                    </span>
                  ))}
                </p>
                <p className="ut-metal">
                  <strong>Keep away from your face:</strong> {f.avoid}
                </p>
                <p className="ut-note">
                  Try frames on in daylight with a bare face. The right color makes your eyes look brighter and your
                  skin more even; the wrong one makes shadows under the eyes stand out.
                </p>
                <div className="ut-cta tf-cta">
                  <Link href="/guides/best-glasses-frame-colors-for-skin-tone" className="btn btn-primary btn-sm">
                    Frame color guide →
                  </Link>
                  <Link href="/gold-or-silver-jewelry-test" className="btn btn-outline btn-sm">
                    Gold or silver test
                  </Link>
                  <button type="button" className="ut-reset" onClick={reset}>
                    Start over
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <p className="ut-disclaimer">An estimate based on your answers. Always try frames on before you buy.</p>
      </div>
    </section>
  );
}
