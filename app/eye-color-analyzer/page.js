import Link from '@/components/Link';
import { OG_DEFAULTS } from '@/lib/site-config';
import ToolPage from '@/components/ToolPage';
import EyeColorAnalyzer from '@/components/EyeColorAnalyzer';

// Tool page for "what is my eye color" / "eye color analyzer". The chart
// of all eye colors is /guides/eye-color-chart.

const PATH = '/eye-color-analyzer';
const TITLE = 'Eye Color Analyzer: What Is My Eye Color? (Free Photo Tool)';
const DESCRIPTION =
  'Free eye color analyzer: tap your iris on a photo or pick your eye color to see its name, hex code and the colors and makeup that make your eyes pop.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'eye color analyzer',
    'what is my eye color',
    'eye color test',
    'eye color finder',
    'eye color from photo',
    'what color are my eyes',
    'hazel eyes test',
    'colors that make my eyes pop',
  ],
  alternates: { canonical: PATH },
  openGraph: { ...OG_DEFAULTS, url: PATH, title: TITLE, description: DESCRIPTION },
};

const CARDS = {
  heading: 'Eye Colors and Their Best Colors',
  sub: 'Colors opposite your eye color on the color wheel make it stand out.',
  items: [
    { name: 'Blue and grey', swatches: ['#5B7FA8', '#B87333', '#A97142', '#F27E63'], text: 'Copper, bronze, coral and warm brown make blue eyes look brighter.' },
    { name: 'Green and hazel', swatches: ['#6B8E5A', '#6B2D5C', '#7B1E2B', '#A88AA6'], text: 'Plum, burgundy, mauve and copper bring out green and the green in hazel.' },
    { name: 'Brown and amber', swatches: ['#5C3A21', '#0047AB', '#5B2A86', '#00704A'], text: 'Cobalt, purple, emerald, teal and gold make brown eyes look deeper.' },
  ],
};

const FAQS = [
  {
    q: 'How can I find out my eye color?',
    a: 'Take a close-up photo by a window in daylight, without a filter, and tap the colored part of your eye (the iris) in the tool. If the result looks off, compare your eye with the swatches and pick your color by hand.',
  },
  {
    q: 'Why does my eye color look different in photos?',
    a: 'Cameras adjust white balance and add contrast, and indoor light is usually yellow. Light eyes, especially grey, blue and hazel, also take on the colors you wear around them.',
  },
  {
    q: 'What is the difference between hazel and amber eyes?',
    a: 'Hazel eyes mix green, gold and brown, often with a darker ring. Amber eyes are one solid golden or copper color, with no green.',
  },
  {
    q: 'Does eye color decide my color season?',
    a: 'Not by itself. Eye color is one of three clues, with skin and hair. Blue eyes are common in Summer and Winter, but people with blue eyes can be any season.',
  },
  {
    q: 'Is my photo uploaded?',
    a: 'No. The photo is read inside your browser and is never sent anywhere.',
  },
];

export default function EyeColorAnalyzerPage() {
  return (
    <ToolPage
      path={PATH}
      crumb="Eye Color Analyzer"
      appName="Eye Color Analyzer"
      description={DESCRIPTION}
      eyebrowIcon="eye"
      eyebrow="Free eye color test"
      h1="Eye Color Analyzer:"
      h1Accent="What Is My Eye Color?"
      lead="Tap your iris on a close-up photo, or pick your eye color by hand, to see its name and hex code, plus the clothing and makeup colors that make your eyes stand out."
      alt={
        <>
          See every shade side by side in the <Link href="/guides/eye-color-chart">eye color chart</Link>.
        </>
      }
      heroChecks={['Free, no sign-up', 'Your photo stays on your device', 'Works with or without a photo', 'Colors that make your eyes pop']}
      tool={<EyeColorAnalyzer />}
      cards={CARDS}
      prose={{
        heading: 'How the Eye Color Analyzer Works',
        body: (
          <>
            <p>
              The tool reads a ring of pixels around the point you tap, skipping the dark pupil in the middle and bright reflections.
              It averages them and names the color from its lightness and hue: blue, grey, green, hazel, amber, light brown, brown or
              dark brown.
            </p>
            <p>
              Your eye color is one of three clues to your color season, with your skin and hair. Check all three in the{' '}
              <Link href="/#quiz">photo color analysis</Link>, find makeup for your eyes in the{' '}
              <Link href="/eyeshadow-color-finder">eyeshadow color finder</Link>, or read{' '}
              <Link href="/guides/best-colors-for-eye-color">the best colors for your eye color</Link>.
            </p>
          </>
        ),
      }}
      faqs={FAQS}
      faqHeading="Eye Color FAQ"
      idPrefix="eca"
    />
  );
}
