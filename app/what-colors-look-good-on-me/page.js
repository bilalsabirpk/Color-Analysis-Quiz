import Link from '@/components/Link';
import { OG_DEFAULTS } from '@/lib/site-config';
import ToolPage from '@/components/ToolPage';
import WhatColorsQuiz from '@/components/WhatColorsQuiz';
import { getSeasonPalettes } from '@/lib/season-palettes';
import { HIJAB } from '@/lib/shade-data';

// Tool page for "what colors look good on me" / "what colours suit me".
// /what-season-am-i answers "which season am I"; this page answers with a
// practical list of colors to wear, so the two target different searches.

const PATH = '/what-colors-look-good-on-me';
const TITLE = 'What Colors Look Good on Me? Free Quiz With Your Colors';
const DESCRIPTION =
  'What colors look good on me? Take a free 7-question quiz to see the colors that suit you: best colors near your face, neutrals, statement colors and what to avoid.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'what colors look good on me',
    'what colours suit me',
    'what colors suit me',
    'what colors look best on me',
    'what colors look good on me quiz',
    'which colors suit me',
    'what color suits me',
    'colors that look good on me',
    'what colours look good on me',
    'best colors for me',
  ],
  alternates: { canonical: PATH },
  openGraph: { ...OG_DEFAULTS, url: PATH, title: TITLE, description: DESCRIPTION },
};

function data() {
  const best = getSeasonPalettes(9);
  const out = {};
  for (const [slug, h] of Object.entries(HIJAB)) {
    out[slug] = { best: best[slug] || [], neutrals: h.everyday, statement: h.statement, avoid: h.avoid };
  }
  return out;
}

const CARDS = {
  heading: 'Colors That Look Good on You, by Coloring',
  sub: 'Three things decide which colors suit you.',
  items: [
    { name: 'Undertone', swatches: ['#F2795B', '#D4A017', '#B3446C', '#0F52BA'], text: 'Warm undertones suit golden, earthy colors; cool undertones suit blue-based pinks, blues and berries.' },
    { name: 'Depth', swatches: ['#F4D6C1', '#B9D6F2', '#5C3A21', '#141414'], text: 'Light coloring suits lighter, softer shades; deep coloring carries rich, dark colors and black.' },
    { name: 'Clarity', swatches: ['#E0218A', '#1FB5AD', '#C9A0A6', '#9CAE99'], text: 'Clear, bright features suit vivid colors; soft, blended features suit dusty, muted colors.' },
  ],
};

const FAQS = [
  {
    q: 'How do I know what colors look good on me?',
    a: 'Hold different colors under your face in daylight. A color suits you when your skin looks smooth and even, your eyes look brighter and shadows look softer. This quiz does the same check with seven questions about your undertone, depth and clarity.',
  },
  {
    q: 'What colors look good on everyone?',
    a: 'Soft teal, true red, eggplant purple, soft white and medium navy suit most people, because they are neither very warm nor very cool and neither very light nor very dark.',
  },
  {
    q: 'What colors suit me if I have warm skin?',
    a: 'Warm skin suits cream, camel, coral, peach, olive, rust, mustard, warm teal and golden brown, with gold jewelry. Icy pastels and stark white can look harsh.',
  },
  {
    q: 'What colors suit me if I have cool skin?',
    a: 'Cool skin suits pure or soft white, navy, grey, rose, raspberry, emerald, royal blue and berry shades, with silver jewelry. Orange, mustard and camel can look sallow.',
  },
  {
    q: 'Is this the same as the What Season Am I quiz?',
    a: 'They use the same color science, but this quiz answers with a ready list of colors to wear: near your face, everyday neutrals and statement colors. The What Season Am I quiz focuses on naming your season.',
  },
  {
    q: 'Is the quiz free?',
    a: 'Yes. It is free, takes about a minute, needs no sign-up and no photo.',
  },
];

export default function WhatColorsLookGoodOnMePage() {
  return (
    <ToolPage
      path={PATH}
      crumb="What Colors Look Good on Me?"
      appName="What Colors Look Good on Me Quiz"
      description={DESCRIPTION}
      eyebrowIcon="palette"
      eyebrow="Free color quiz"
      h1="What Colors Look Good on Me?"
      h1Accent="Find the Colors That Suit You"
      lead="Answer seven quick questions about your skin, hair and how colors look on you. You get a ready list of colors to wear, with hex codes, plus the shades to keep away from your face."
      alt={
        <>
          Have a selfie? Get colors from your own face with the <Link href="/#quiz">photo color analysis</Link>.
        </>
      }
      heroChecks={['Free, no sign-up', 'No photo needed', 'About one minute', 'Hex codes for every color']}
      tool={<WhatColorsQuiz data={data()} />}
      cards={CARDS}
      prose={{
        heading: 'Why Some Colors Look Better on You',
        body: (
          <>
            <p>
              Color reflects onto your face. When a color shares your undertone and matches your depth and clarity, it evens out
              your skin and makes your eyes look brighter. When it fights them, it shows up redness, shadows or a grey cast.
            </p>
            <p>
              Already know a color you love? Check it with <Link href="/does-this-color-suit-me">does this color suit me</Link>. Want
              the theory? Read <Link href="/guides/warm-vs-cool-undertones">warm vs cool undertones</Link> or see all{' '}
              <Link href="/seasonal-color-palettes">12 seasonal color palettes</Link>.
            </p>
          </>
        ),
      }}
      faqs={FAQS}
      faqHeading="What Colors Look Good on Me: FAQ"
      idPrefix="wcq"
    />
  );
}
