'use client';

import { useId, useRef, useState } from 'react';
import Link from '@/components/Link';
import QuizForm from '@/components/QuizForm';

// Color depth test: light, medium or deep coloring. Depth is the overall
// lightness of your skin, hair and eyes together, and it decides how light
// or dark your best colors are. Six questions give a score from -6 to 6.

const QUESTIONS = [
  {
    id: 'hair',
    q: 'Your natural hair color (no dye) is…',
    options: [
      { label: 'Light: blonde, light red or light brown', s: -2 },
      { label: 'Medium: medium brown or auburn', s: 0 },
      { label: 'Dark: dark brown or black', s: 2 },
    ],
  },
  {
    id: 'skin',
    q: 'Your skin is…',
    options: [
      { label: 'Fair or light', s: -1 },
      { label: 'Medium or tan', s: 0 },
      { label: 'Deep brown', s: 1 },
    ],
  },
  {
    id: 'eyes',
    q: 'Your eyes are…',
    options: [
      { label: 'Light: blue, grey, light green', s: -1 },
      { label: 'Medium: hazel, green-brown, light brown', s: 0 },
      { label: 'Dark: dark brown or near black', s: 1 },
    ],
  },
  {
    id: 'brows',
    q: 'Your eyebrows and lashes (no makeup) are…',
    options: [
      { label: 'Light, hard to see', s: -1 },
      { label: 'Medium', s: 0 },
      { label: 'Dark and defined', s: 1 },
    ],
  },
  {
    id: 'pastel',
    q: 'In a pale pastel top, you look…',
    options: [
      { label: 'Fresh and bright', s: -1 },
      { label: 'Fine', s: 0 },
      { label: 'Washed out, the top looks weak', s: 1 },
    ],
  },
  {
    id: 'dark',
    q: 'In a very dark top (black, chocolate, navy), you look…',
    options: [
      { label: 'Heavy, with shadows under the eyes', s: -1 },
      { label: 'Fine', s: 0 },
      { label: 'Striking and balanced', s: 1 },
    ],
  },
];

const RESULTS = {
  light: {
    title: 'Light coloring',
    text: 'Your skin, hair and eyes are light overall. Light to medium colors look best near your face, and very dark colors can overpower you.',
    colors: [['Ivory', '#F6EBD9'], ['Powder blue', '#B9D6F2'], ['Peach', '#F4B49A'], ['Lavender', '#B9A7D9'], ['Light aqua', '#9ED9D2'], ['Soft navy', '#3E5579']],
    tips: ['Swap black for soft navy, taupe or warm grey.', 'Keep your darkest color to medium depth near your face.', 'Light, sheer makeup in soft pinks or peaches.'],
    seasons: [['light-spring', 'Light Spring'], ['light-summer', 'Light Summer']],
  },
  medium: {
    title: 'Medium depth',
    text: 'Your coloring sits in the middle. You can wear most depths; avoid only the extremes (icy pastels and pure black) close to your face.',
    colors: [['Soft white', '#F2EEEA'], ['Teal', '#2E6B6B'], ['Rose', '#D47A95'], ['Camel', '#C19A6B'], ['Slate blue', '#5E6E8C'], ['Berry', '#A84D72']],
    tips: ['Mid-tones are your safest bet for tops and scarves.', 'Wear very light or very dark colors with a medium color near the face.', 'Your undertone and clarity matter more than depth: check them next.'],
    seasons: [['soft-autumn', 'Soft Autumn'], ['soft-summer', 'Soft Summer'], ['bright-spring', 'Bright Spring'], ['bright-winter', 'Bright Winter']],
  },
  deep: {
    title: 'Deep coloring',
    text: 'Your coloring is dark and rich overall. Deep, saturated colors look balanced on you, while pale pastels can look weak.',
    colors: [['Black', '#141414'], ['Chocolate', '#4A3326'], ['Emerald', '#00704A'], ['Burgundy', '#6D1F2A'], ['Sapphire', '#0F52BA'], ['Forest green', '#2E5939']],
    tips: ['Black, espresso and deep navy are great neutrals for you.', 'Choose rich versions of colors: burgundy over pink, forest over mint.', 'Pair pastels with a dark color so they do not wash you out.'],
    seasons: [['deep-autumn', 'Deep Autumn'], ['deep-winter', 'Deep Winter']],
  },
};

export default function DepthTest() {
  const uid = useId();
  const [formKey, setFormKey] = useState(0);
  const [res, setRes] = useState(null);
  const ref = useRef(null);

  function reset() {
    setRes(null);
    setFormKey((k) => k + 1);
    requestAnimationFrame(() => document.getElementById(`${uid}-q0`)?.querySelector('input')?.focus());
  }

  const r = res ? RESULTS[res.level] : null;

  return (
    <section id="depth-test" className="alt-bg" aria-labelledby={`${uid}-heading`}>
      <div className="container">
        <QuizForm
          key={formKey}
          heading="Take the Light or Deep Color Test"
          headingId={`${uid}-heading`}
          intro="Six quick questions about your natural coloring and how light and dark colors look on you."
          icon="contrast"
          quizLabel="Color depth test"
          swatches={['#F6EBD9', '#B9D6F2', '#C19A6B', '#4A3326', '#141414']}
          idBase={uid}
          questions={QUESTIONS.map((q) => ({ ...q, options: q.options.map((o) => ({ label: o.label, s: o.s })) }))}
          submitLabel="Show my depth"
          onSubmit={(answers) => {
            let t = 0;
            for (const q of QUESTIONS) t += q.options[answers[q.id]]?.s || 0;
            setRes({ level: t <= -2 ? 'light' : t >= 2 ? 'deep' : 'medium', t });
            requestAnimationFrame(() => ref.current?.focus());
          }}
          onChange={() => setRes(null)}
        />
        <div aria-live="polite">
          {r && (
            <div className="ut-result tf-result" tabIndex={-1} ref={ref} aria-labelledby={`${uid}-rt`}>
              <div className="ut-result-main">
                <p className="ut-kicker">Your color depth</p>
                <h3 id={`${uid}-rt`}>{r.title}</h3>
                <div className="dpt-meter" aria-hidden="true">
                  <span style={{ left: `${((res.t + 7) / 14) * 100}%` }} />
                </div>
                <div className="dpt-scale" aria-hidden="true">
                  <span>Light</span>
                  <span>Medium</span>
                  <span>Deep</span>
                </div>
                <p className="ut-tagline">{r.text}</p>
                <div className="tsq-swatches" aria-label="Colors at your depth">
                  {r.colors.map(([n, hex]) => (
                    <span key={hex} className="tsq-sw">
                      <i style={{ background: hex }} aria-hidden="true" />
                      <span>{n}</span>
                    </span>
                  ))}
                </div>
              </div>
              <div className="ut-result-side">
                <ul className="dpt-tips">
                  {r.tips.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <p className="ut-metal">
                  <strong>Seasons with this depth:</strong>{' '}
                  {r.seasons.map(([s, n], i) => (
                    <span key={s}>
                      {i > 0 && ', '}
                      <Link href={`/guides/${s}-color-palette`}>{n}</Link>
                    </span>
                  ))}
                </p>
                <div className="ut-cta tf-cta">
                  <Link href="/contrast-test" className="btn btn-primary btn-sm">
                    Next: contrast test →
                  </Link>
                  <Link href="/12-season-color-quiz" className="btn btn-outline btn-sm">
                    12 season quiz
                  </Link>
                  <button type="button" className="ut-reset" onClick={reset}>
                    Start over
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
        <p className="ut-disclaimer">An estimate from your answers. Depth is one of three traits, with undertone and clarity.</p>
      </div>
    </section>
  );
}
