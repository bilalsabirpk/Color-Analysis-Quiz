import Link from '@/components/Link';
import { FAQ } from '@/lib/faq-data';
import FaqAccordion from '@/components/FaqAccordion';
import Icon from '@/components/Icon';

// Homepage content sections (server components → real HTML for crawlers).
// Kept deliberately lean: each idea appears once on the page.
//   how it works → why it's free/private → what the seasons are →
//   the 4 seasons (cards + palette explorer) → tools → blog → FAQ.
// Only claims the tool can back up: no invented reviews, ratings or user
// counts.

/* Small line icons (stroke = currentColor) used instead of emoji so the
   page reads calm and consistent. */
const S = { stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };
const ICONS = {
  lock: (
    <>
      <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" {...S} />
      <path d="M8 10.5V8a4 4 0 118 0v2.5" {...S} />
    </>
  ),
  bolt: <path d="M13 3L5 13.5h6L10 21l8-10.5h-6L13 3z" {...S} />,
  gift: (
    <>
      <rect x="3.5" y="8.5" width="17" height="5" rx="1.5" {...S} />
      <path d="M5 13.5V19a1.5 1.5 0 001.5 1.5h11A1.5 1.5 0 0019 19v-5.5M12 8.5v12" {...S} />
      <path d="M12 8.5C10.5 5 7 4.5 7 6.5S10 8.5 12 8.5zm0 0c1.5-3.5 5-4 5-2s-3 2-5 2z" {...S} />
    </>
  ),
  device: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" {...S} />
      <path d="M10.5 18.5h3" {...S} />
    </>
  ),
};

/* ---------------------------------------------------------------- */
/* 1. HOW IT WORKS                                                   */
/* ---------------------------------------------------------------- */
const STEPS = [
  {
    icon: 'camera',
    art: 'upload',
    title: 'Upload or take a photo',
    text: 'Choose a photo from your device or take a selfie with your camera. For the truest result, use a front-facing photo in daylight, without filters or heavy makeup. JPG, PNG and WebP all work.',
    tip: 'Tip: natural daylight and no filter give the truest colors.',
  },
  {
    icon: 'eyedropper',
    art: 'sample',
    title: 'We sample your skin, eyes and hair',
    text: 'Sample points are placed on your skin, eyes and hair, and their real colors are read to measure undertone, depth, chroma and contrast. Drag any point to adjust it. It all runs in your browser.',
    tip: 'Your photo never leaves your device.',
  },
  {
    icon: 'palette',
    art: 'palette',
    title: 'Get your season and color palette',
    text: 'See your color season with your best colors, colors to avoid, metals and makeup tones. Try any shade on your outfit or background in the photo studio, then download your palette.',
    tip: 'Includes best colors, neutrals, metals and makeup.',
  },
];

const GETS = [
  { icon: 'flower', accent: 'purple', title: 'Your color season', text: 'One of the 12 seasons, from Light Spring to Deep Winter.' },
  { icon: 'palettes', accent: 'pink', title: 'A personal palette', text: 'Best colors and colors to avoid, each with its hex code.' },
  { icon: 'tshirt', accent: 'teal', title: 'Outfit and makeup preview', text: 'See your best colors on your own outfit and background.' },
];

function StepArt({ kind }) {
  if (kind === 'upload') {
    return (
      <span className="hw-art hw-art-upload" aria-hidden="true">
        <span className="hw-frame">
          <span className="hw-face" />
        </span>
        <span className="hw-badge">
          <Icon name="upload" size={14} />
        </span>
      </span>
    );
  }
  if (kind === 'sample') {
    return (
      <span className="hw-art hw-art-sample" aria-hidden="true">
        <span className="hw-face hw-face-lg">
          <i style={{ left: '30%', top: '62%' }} />
          <i style={{ left: '66%', top: '62%' }} />
          <i style={{ left: '36%', top: '40%' }} />
          <i style={{ left: '50%', top: '12%' }} />
        </span>
        <span className="hw-scan" />
      </span>
    );
  }
  return (
    <span className="hw-art hw-art-palette" aria-hidden="true">
      {['#F27E63', '#D4A017', '#8A9A5B', '#2E8B7A', '#B3446C', '#1B2A4A'].map((c) => (
        <i key={c} style={{ background: c }} />
      ))}
    </span>
  );
}

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="howHeading">
      <div className="container">
        <div className="hs-panel">
          <div className="section-head">
            <p className="tc-kicker">3 simple steps</p>
            <h2 id="howHeading">
              How Our Photo Color Analysis <span className="grad-text">Test Works</span>
            </h2>
            <p>From photo to your personal color palette in seconds. Here is exactly what happens when you use the tool.</p>
          </div>
          <ol className="hw-steps">
            {STEPS.map((s, i) => (
              <li key={s.title} className="hw-step">
                <StepArt kind={s.art} />
                <span className="hw-step-top">
                  <span className="hw-icon" aria-hidden="true">
                    <Icon name={s.icon} size={20} />
                  </span>
                  <span className="hw-num" aria-hidden="true">
                    0{i + 1}
                  </span>
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <p className="hw-tip">{s.tip}</p>
              </li>
            ))}
          </ol>

          <p className="tc-kicker hw-get-kicker">What you get</p>
          <ul className="hw-gets">
            {GETS.map((g) => (
              <li key={g.title} className={`hw-get tc-${g.accent}`}>
                <span className="tc-icon" aria-hidden="true">
                  <Icon name={g.icon} size={20} />
                </span>
                <p className="hw-get-title">{g.title}</p>
                <p>{g.text}</p>
              </li>
            ))}
          </ul>

          <div className="hw-cta">
            <div>
              <p className="hw-cta-title">Ready to find your color season?</p>
              <p>It takes less than a minute, and your photo never leaves your device.</p>
            </div>
            <button type="button" className="btn btn-primary" data-quiz-upload>
              Find my color season →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* 2. FREE / PRIVATE / FAST                                          */
/* ---------------------------------------------------------------- */
const BENEFITS = [
  { icon: 'lock', accent: 'teal', title: 'Private by design', text: 'Your photo is read entirely in your browser. Nothing is uploaded to a server or stored.' },
  { icon: 'bolt', accent: 'purple', title: 'Results in seconds', text: 'No waiting and no queue. Your season and palette appear as soon as you add your photo.' },
  { icon: 'gift', accent: 'indigo', title: 'Free, no sign-up', text: 'No account, no email and no credit card. Every tool is free with no hidden costs.' },
  { icon: 'device', accent: 'pink', title: 'Works on any device', text: 'Use it on your phone, tablet or laptop. There is no app to download.' },
];

export function WhyUs() {
  return (
    <section id="why" aria-labelledby="whyHeading">
      <div className="container">
        <div className="hs-panel">
          <div className="section-head">
            <p className="tc-kicker">Why use it</p>
            <h2 id="whyHeading">
              Free Color Analysis Online, <span className="grad-text">No Sign&#8209;Up Needed</span>
            </h2>
            <p>Free, private and fast. Here is what you can expect before you upload.</p>
          </div>
          <ul className="why-grid">
            {BENEFITS.map((b) => (
              <li key={b.title} className={`why-card tc-${b.accent}`}>
                <span className="tc-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
                    {ICONS[b.icon]}
                  </svg>
                </span>
                <span>
                  <p className="why-title">{b.title}</p>
                  <p>{b.text}</p>
                </span>
              </li>
            ))}
          </ul>
          <ColorAnalysisGuideBody />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* 3. WHAT IS SEASONAL COLOR ANALYSIS? (short explainer, SEO)        */
/* ---------------------------------------------------------------- */
const FACTORS = [
  {
    name: 'Undertone',
    q: 'Warm or cool?',
    stops: [['Warm', '#E2A36B'], ['Neutral', '#D9B49A'], ['Cool', '#D9A3B4']],
    text: 'The color under your skin: golden, rosy or in between.',
  },
  {
    name: 'Depth',
    q: 'Light or deep?',
    stops: [['Light', '#F6E3D3'], ['Medium', '#B98B68'], ['Deep', '#5A3A28']],
    text: 'How light or deep your skin, hair and eyes are overall.',
  },
  {
    name: 'Chroma',
    q: 'Soft or clear?',
    stops: [['Soft', '#A9A08F'], ['Medium', '#C47A86'], ['Clear', '#E2335C']],
    text: 'Whether muted, dusty shades or pure, bright ones suit you.',
  },
  {
    name: 'Contrast',
    q: 'Low or high?',
    stops: [['Low', '#D8C7B4'], ['Medium', '#8A6E5A'], ['High', '#1B1B1B']],
    text: 'How much your hair and eyes stand out against your skin.',
  },
];

const SEASON_MAP = [
  { name: 'Spring', traits: 'Warm · light · clear', colors: ['#FFD166', '#F6A94A', '#EF5B5B'] },
  { name: 'Summer', traits: 'Cool · light · soft', colors: ['#A7C6DA', '#C9A9D9', '#D8A7B1'] },
  { name: 'Autumn', traits: 'Warm · deep · soft', colors: ['#B85C38', '#C48A3C', '#8A9A5B'] },
  { name: 'Winter', traits: 'Cool · deep · clear', colors: ['#0B1F3A', '#C40233', '#00727A'] },
];

function ColorAnalysisGuideBody() {
  return (
    <div id="guide" className="ex">
      <div className="ex-split">
        <div className="ex-intro">
          <p className="tc-kicker">The basics</p>
          <h2 id="guideHeading">What Is Seasonal Color Analysis?</h2>
          <p>
            Seasonal color analysis sorts natural coloring into four families:{' '}
            <strong>Spring, Summer, Autumn and Winter</strong>. Four traits decide which one is
            yours, and each season is simply a mix of them:
          </p>
          <ul className="ex-map">
            {SEASON_MAP.map((m) => (
              <li key={m.name}>
                <span className="ex-map-dots" aria-hidden="true">
                  {m.colors.map((c) => (
                    <i key={c} style={{ background: c }} />
                  ))}
                </span>
                <strong>{m.name}</strong>
                <span>{m.traits}</span>
              </li>
            ))}
          </ul>
        </div>
        <ol className="ex-factors">
          {FACTORS.map((f, i) => (
            <li key={f.name} className="ex-factor">
              <span className="ex-num" aria-hidden="true">
                0{i + 1}
              </span>
              <p className="ex-name">{f.name}</p>
              <p className="ex-q">{f.q}</p>
              <span className="ex-scale" aria-hidden="true">
                {f.stops.map(([label, c]) => (
                  <span key={label}>
                    <i style={{ background: c }} />
                    {label}
                  </span>
                ))}
              </span>
              <p>{f.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="ex-body">
        <div className="prose">
          <p>
            Our free Color Analysis Quiz runs this personal color analysis from a single photo: it
            samples real colors from your skin, eyes and hair, then builds your color palette. The 12
            and 16 season systems split each family into sub-seasons, and your four-season result is
            the right starting point for both.
          </p>
          <p>
            Many color analysis apps upload your selfie to a server. This one reads your photo
            directly in your browser, so you can answer &ldquo;what is my color season?&rdquo;
            without your picture ever leaving your device. No photo handy? Try the{' '}
            <Link href="/what-season-am-i">6-question color season quiz</Link> instead.
          </p>
        </div>
        <aside className="ex-links" aria-label="Related guides">
          <p className="tc-kicker">Keep reading</p>
          <Link href="/guides/how-seasonal-color-analysis-works">
            <span>How seasonal color analysis works</span>
            <Icon name="chevron" size={16} />
          </Link>
          <Link href="/guides/warm-vs-cool-undertones">
            <span>Warm vs cool undertones</span>
            <Icon name="chevron" size={16} />
          </Link>
          <Link href="/guides/color-analysis-seasons-chart">
            <span>Color seasons chart</span>
            <Icon name="chevron" size={16} />
          </Link>
        </aside>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* 4. THE 4 SEASONS (cards; the palette explorer follows directly)   */
/* ---------------------------------------------------------------- */
const SEASON_CARDS = [
  {
    key: 'spring',
    accent: 'pink',
    name: 'Spring',
    tagline: 'Warm · Light · Bright',
    text: 'Golden undertones and a fresh, clear look.',
    colors: ['#FFD166', '#F6A94A', '#8CC084', '#5FA8D3', '#EF5B5B', '#7BC4C4'],
  },
  {
    key: 'summer',
    accent: 'indigo',
    name: 'Summer',
    tagline: 'Cool · Light · Soft',
    text: 'Rosy undertones and soft, low contrast.',
    colors: ['#A7C6DA', '#C9A9D9', '#7F95D1', '#9FB8AD', '#D8A7B1', '#8E9AAF'],
  },
  {
    key: 'autumn',
    accent: 'amber',
    name: 'Autumn',
    tagline: 'Warm · Deep · Soft',
    text: 'Warm undertones with rich, muted depth.',
    colors: ['#B85C38', '#C48A3C', '#6B4226', '#8A9A5B', '#D9A441', '#4A5D23'],
  },
  {
    key: 'winter',
    accent: 'teal',
    name: 'Winter',
    tagline: 'Cool · Deep · Bright',
    text: 'Cool undertones with high contrast.',
    colors: ['#0B1F3A', '#7A0C2E', '#00727A', '#4B0082', '#C40233', '#1C1C1C'],
  },
];

export function SeasonsExplained() {
  return (
    <section id="season-types" className="alt-bg hs-seasons-top" aria-labelledby="seasonTypesHeading">
      <div className="container">
        <div className="section-head">
          <p className="tc-kicker">Color seasons</p>
          <h2 id="seasonTypesHeading">
            The 4 Color Seasons: <span className="grad-text">Spring, Summer, Autumn &amp; Winter</span>
          </h2>
        </div>

        <ul className="hs-season-grid">
          {SEASON_CARDS.map((s) => (
            <li key={s.key} className={`hs-season-card tc-${s.accent}`}>
              <div className="hs-season-swatches" aria-hidden="true">
                {s.colors.map((c) => (
                  <i key={c} style={{ background: c }} />
                ))}
              </div>
              <div className="hs-season-body">
                <span className="hs-season-icon" aria-hidden="true">
                  <Icon name={s.key} size={22} />
                </span>
                <h3>
                  <Link href={`/guides/${s.key}-color-palette`}>{s.name}</Link>
                </h3>
                <p className="hs-season-tagline">{s.tagline}</p>
                <p>{s.text}</p>
              </div>
              <a href="#seasons" data-season-tab={s.key} className="hs-season-more">
                View palette<span className="visually-hidden"> for {s.name}</span>
                <Icon name="chevron" size={16} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* 5. FAQ PREVIEW                                                    */
/* ---------------------------------------------------------------- */
const PREVIEW_QUESTIONS = [
  'What is a color analysis quiz?',
  'What is seasonal color analysis?',
  'What are the 4 color seasons?',
  'How do I know what season I am?',
  'What colors look good on me?',
  'How does this color analysis tool work?',
  'How do I know if I have a warm or cool undertone?',
  'Is this color analysis quiz free? Do I need an account?',
  'Is there color analysis near me, or can I do it online?',
  'Is my photo uploaded or stored anywhere?',
  'How accurate is online color analysis?',
  'Is a colour analysis test the same as a color analysis quiz?',
  'Is this color analysis free?',
  'Can I do color analysis online?',
  'Is this a season color analysis quiz I can take online?',
];

export function FaqPreview() {
  const items = PREVIEW_QUESTIONS.map((q) => FAQ.find((f) => f.q === q)).filter(Boolean);
  if (!items.length) return null;
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  return (
    <section id="faq-preview" className="alt-bg" aria-labelledby="faqPreviewHeading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }}
      />
      <div className="container">
        <div className="section-head">
          <p className="tc-kicker">Got questions?</p>
          <h2 id="faqPreviewHeading">
            Frequently Asked <span className="grad-text">Questions</span>
          </h2>
          <p>
            Everything you need to know about our free color analysis quiz: how it works, what it
            finds, and how your photo stays private.
          </p>
        </div>
        <FaqAccordion items={items} idPrefix="home-faq" variant="grid" />
        <div className="hs-center">
          <Link href="/faq" className="hs-link">
            See all questions →
          </Link>
        </div>
      </div>
    </section>
  );
}
