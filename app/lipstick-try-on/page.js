import Link from '@/components/Link';
import { OG_DEFAULTS } from '@/lib/site-config';
import ToolPage from '@/components/ToolPage';
import TryOnStudio from '@/components/TryOnStudio';
import { LIPSTICK } from '@/lib/shade-data';
import { SEASON_NAMES } from '@/lib/season-estimate';

// Tool page for "virtual lipstick try on". Shade lists come from the same
// data as the lipstick shade finder, grouped by season.

const PATH = '/lipstick-try-on';
const TITLE = 'Virtual Lipstick Try-On: Test Shades on Your Photo (Free)';
const DESCRIPTION =
  'Free virtual lipstick try-on: add a selfie, tap your lips and test nude, pink, red and berry shades for your color season, or any color. Your photo stays private.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'virtual lipstick try on',
    'lipstick try on',
    'try on lipstick online',
    'lipstick try on with photo',
    'lipstick color try on',
    'virtual lipstick',
    'test lipstick colors on my face',
    'lipstick shade try on free',
  ],
  alternates: { canonical: PATH },
  openGraph: { ...OG_DEFAULTS, url: PATH, title: TITLE, description: DESCRIPTION },
};

const POPULAR = [
  ['Warm nude', '#C98B6E'],
  ['Pink nude', '#D9A0A0'],
  ['Peach', '#F4A487'],
  ['Coral', '#F27E63'],
  ['Rose', '#D47A95'],
  ['Berry', '#A84D72'],
  ['Classic red', '#C8102E'],
  ['Blue-red', '#B22A4A'],
  ['Brick', '#9C4A35'],
  ['Fuchsia', '#E0218A'],
  ['Plum', '#6B2D5C'],
  ['Brown nude', '#9C6A55'],
];

function palettes() {
  const out = { popular: { label: 'Popular shades', shades: POPULAR } };
  for (const [slug, l] of Object.entries(LIPSTICK)) {
    out[slug] = { label: SEASON_NAMES[slug], shades: [...l.nude, ...l.everyday, ...l.bold] };
  }
  return out;
}

const CARDS = {
  heading: 'Lipstick Shades by Season',
  sub: 'Start with your season, then try the shades next to it.',
  items: [
    { name: 'Spring and Autumn', swatches: ['#F27E63', '#E5432F', '#B5735A', '#9C4A35'], text: 'Warm undertones: coral, peach, tomato red, terracotta and brick.' },
    { name: 'Summer and Winter', swatches: ['#D47A95', '#B3446C', '#B22A4A', '#E0218A'], text: 'Cool undertones: rose, berry, blue-red, raspberry and fuchsia.' },
    { name: 'Not sure?', swatches: ['#D9A0A0', '#C98B6E', '#C8102E', '#A84D72'], text: 'Try one warm and one cool nude first. The one that looks like your natural lip color is your direction.' },
  ],
};

const FAQS = [
  {
    q: 'How does the virtual lipstick try-on work?',
    a: 'Add a selfie, tap your top and bottom lip, and the tool colors only that area, keeping the light and shadow of your photo. Use the brush to fix the edges, then tap any shade to see it.',
  },
  {
    q: 'Is the lipstick try-on accurate?',
    a: 'It is a close preview, not an exact match. Real lipstick finish, coverage and the light in the shop change how a shade looks. Use it to narrow down a few shades, then swatch them in daylight.',
  },
  {
    q: 'Which lipstick shades should I try first?',
    a: 'Pick your color season in the shade menu. If you do not know it, take the 12 season color quiz or the lipstick shade finder first.',
  },
  {
    q: 'Is my photo uploaded or saved?',
    a: 'No. The photo is opened and colored inside your browser. Nothing is uploaded, and the "Download" button saves the result only to your own device.',
  },
  {
    q: 'Is the lipstick try-on free?',
    a: 'Yes, completely free, with no sign-up and no app to install.',
  },
];

export default function LipstickTryOnPage() {
  return (
    <ToolPage
      path={PATH}
      crumb="Lipstick Try-On"
      appName="Virtual Lipstick Try-On"
      description={DESCRIPTION}
      eyebrowIcon="lipstick"
      eyebrow="Free virtual try-on"
      h1="Virtual Lipstick Try-On:"
      h1Accent="Test Shades on Your Own Photo"
      lead="Add a selfie, tap your lips and try nude, pink, red and berry lipsticks, grouped by color season. Compare before and after, and save the look."
      alt={
        <>
          Want shades picked for you? Try the <Link href="/lipstick-color-finder">lipstick shade finder</Link>.
        </>
      }
      heroChecks={['Free, no sign-up', 'Your photo stays on your device', 'Shades for all 12 seasons', 'Before and after view']}
      tool={
        <TryOnStudio
          kind="lips"
          palettes={palettes()}
          defaultPalette="popular"
          heading="Try lipstick on your photo"
          intro="Add a clear, front-facing selfie in daylight, then tap your lips."
          downloadName="lipstick-try-on.png"
        />
      }
      cards={CARDS}
      prose={{
        heading: 'How to Choose a Lipstick Shade',
        body: (
          <>
            <p>
              The most flattering lipsticks share your undertone. Warm undertones suit coral, peach and orange-based reds; cool
              undertones suit pink, berry and blue-based reds. Depth matters too: light coloring suits sheer, lighter shades,
              deep coloring suits richer ones.
            </p>
            <p>
              Find your undertone with the <Link href="/undertone-test">undertone test</Link>, see all your makeup shades on one
              page in the <Link href="/makeup-cheat-sheet">makeup cheat sheet</Link>, or read the{' '}
              <Link href="/guides/best-lipstick-color-for-your-skin-tone">best lipstick color for your skin tone</Link> guide.
            </p>
          </>
        ),
      }}
      faqs={FAQS}
      faqHeading="Lipstick Try-On FAQ"
      idPrefix="lto"
    />
  );
}
