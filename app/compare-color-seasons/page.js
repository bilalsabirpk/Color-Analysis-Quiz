import Link from '@/components/Link';
import { OG_DEFAULTS } from '@/lib/site-config';
import ToolPage from '@/components/ToolPage';
import CompareSeasons from '@/components/CompareSeasons';
import { getSeasonPalettes } from '@/lib/season-palettes';

// Tool page for "compare color seasons" / "seasonal palette comparison".
// The "X vs Y" guides cover single pairs in depth; this tool lets people
// compare any two of the 12 seasons, so it links to them instead of
// repeating them.

const PATH = '/compare-color-seasons';
const TITLE = 'Compare Color Seasons: 12 Season Palettes Side by Side';
const DESCRIPTION =
  'Compare any two color seasons side by side: palettes with hex codes, undertone, depth, clarity, metals, shared colors, and both palettes draped on your own photo.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'compare color seasons',
    'seasonal palette comparison',
    'color season comparison',
    'compare seasonal color palettes',
    'soft autumn vs soft summer',
    'light spring vs light summer',
    'deep autumn vs deep winter',
    'bright spring vs bright winter',
    'which color season am i between two',
    'color analysis season comparison',
  ],
  alternates: { canonical: PATH },
  openGraph: { ...OG_DEFAULTS, url: PATH, title: TITLE, description: DESCRIPTION },
};

const CARDS = {
  heading: 'Why Neighboring Seasons Get Confused',
  sub: 'Seasons next to each other share one trait.',
  items: [
    { name: 'Same softness', swatches: ['#9CAE99', '#C9A0A6', '#A8899C', '#C19A6B'], text: 'Soft Autumn and Soft Summer are both muted; only the undertone differs.' },
    { name: 'Same lightness', swatches: ['#F4B49A', '#B9D6F2', '#F6EBD9', '#B9A7D9'], text: 'Light Spring and Light Summer are both light; Spring is warmer and clearer.' },
    { name: 'Same depth', swatches: ['#4A3326', '#141414', '#6D1F2A', '#00704A'], text: 'Deep Autumn and Deep Winter are both dark; Autumn is warmer and softer.' },
  ],
};

const FAQS = [
  {
    q: 'How do I compare two color seasons?',
    a: 'Pick a season on each side. The tool shows both palettes with hex codes, their undertone, depth, clarity and best metals, the colors both seasons can wear, and, if you add a selfie, each palette as a drape under your face.',
  },
  {
    q: 'What if I am between two seasons?',
    a: 'Compare them here with your photo. Tap colors from each palette and keep the season whose colors make your skin look smoother and your eyes brighter. The colors both can wear are a safe base while you decide.',
  },
  {
    q: 'What is the difference between Soft Autumn and Soft Summer?',
    a: 'Both are soft and medium in depth. Soft Autumn is warm-neutral (sage, camel, salmon, soft teal); Soft Summer is cool-neutral (dusty rose, mauve, grey-blue, taupe). Gold looks better on Soft Autumn, brushed silver on Soft Summer.',
  },
  {
    q: 'What is the difference between Deep Autumn and Deep Winter?',
    a: 'Both are deep. Deep Autumn is warm and rich (chocolate, rust, forest green); Deep Winter is cool and clear (black, emerald, sapphire, true red).',
  },
  {
    q: 'Is the photo uploaded?',
    a: 'No. The drapes are drawn on your photo inside your browser and nothing is uploaded.',
  },
];

export default function CompareColorSeasonsPage() {
  return (
    <ToolPage
      path={PATH}
      crumb="Compare Color Seasons"
      appName="Compare Color Seasons"
      description={DESCRIPTION}
      eyebrowIcon="palettes"
      eyebrow="Free season comparison"
      h1="Compare Color Seasons:"
      h1Accent="Two Palettes Side by Side"
      lead="Choose any two of the 12 seasons to compare their palettes, traits and metals, see the colors both can wear, and drape both palettes on your own photo."
      alt={
        <>
          Do not know your season yet? Start with the <Link href="/12-season-color-quiz">12 season color quiz</Link>.
        </>
      }
      heroChecks={['Free, no sign-up', 'All 12 seasons', 'Hex codes for every color', 'Optional photo draping']}
      tool={<CompareSeasons palettes={getSeasonPalettes(12)} />}
      cards={CARDS}
      prose={{
        heading: 'How to Use a Season Comparison',
        body: (
          <>
            <p>
              Most people who are unsure sit between two neighboring seasons. Comparing them side by side shows the one trait that
              differs, such as warm vs cool or soft vs clear, so you only need to test that one thing in the mirror.
            </p>
            <p>
              Read more in <Link href="/guides/between-two-color-seasons">what to do if you are between two seasons</Link>, or test the
              trait directly with the <Link href="/undertone-test">undertone test</Link>, the{' '}
              <Link href="/color-depth-test">color depth test</Link> or the <Link href="/contrast-test">contrast test</Link>.
            </p>
          </>
        ),
      }}
      faqs={FAQS}
      faqHeading="Compare Color Seasons FAQ"
      idPrefix="cs"
    />
  );
}
