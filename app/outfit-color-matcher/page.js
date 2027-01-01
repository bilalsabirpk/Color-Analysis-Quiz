import Link from '@/components/Link';
import { OG_DEFAULTS } from '@/lib/site-config';
import ToolPage from '@/components/ToolPage';
import OutfitMatcher from '@/components/OutfitMatcher';
import { getSeasonPalettes } from '@/lib/season-palettes';
import { hexToRgb, rgbToLab } from '@/lib/photo-engine';

// Tool page for "outfit color matcher" / "what colors go with …" for
// clothes. The color harmony generator is a design tool (any color, color
// wheel rules); this one names real clothing colors and shows outfits.

const PATH = '/outfit-color-matcher';
const TITLE = 'Outfit Color Matcher: What Colors Go With What? (Free)';
const DESCRIPTION =
  'Free outfit color matcher: pick a clothing color like navy, olive or burgundy to see 4 outfits, the colors that go with it and which color seasons wear it best.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'outfit color matcher',
    'what colors go with',
    'what colors go together in clothes',
    'clothing color combinations',
    'outfit color combinations',
    'what color goes with navy',
    'what color goes with olive green',
    'what color goes with burgundy',
    'what color goes with beige',
    'color matching clothes',
  ],
  alternates: { canonical: PATH },
  openGraph: { ...OG_DEFAULTS, url: PATH, title: TITLE, description: DESCRIPTION },
};

function seasonLabs() {
  const out = {};
  for (const [s, list] of Object.entries(getSeasonPalettes(12))) out[s] = list.map(([, h]) => rgbToLab(...hexToRgb(h)));
  return out;
}

const CARDS = {
  heading: 'Four Ways to Match Clothing Colors',
  sub: 'Every outfit idea above uses one of these rules.',
  items: [
    { name: 'Classic', swatches: ['#1F2F4F', '#F3E5C8', '#C19A6B', '#8A8D91'], text: 'One color plus neutrals like cream, camel, grey or navy. Always works.' },
    { name: 'Tonal and neighbors', swatches: ['#2E6B6B', '#7FCFC8', '#1F5A6B', '#6B7A2E'], text: 'Lighter and darker versions of one color, or colors next to it on the wheel.' },
    { name: 'Accent', swatches: ['#1F2F4F', '#E8752A', '#6D1F2A', '#9CAE99'], text: 'A color from the opposite side of the wheel as a pop: navy and orange, burgundy and sage.' },
  ],
};

const FAQS = [
  {
    q: 'How do I know what colors go together in an outfit?',
    a: 'Start with one main color, then add neutrals (cream, camel, grey, navy), a lighter or darker version of the same color, or one contrasting accent. Keep to two or three colors, with the boldest one used in the smallest amount.',
  },
  {
    q: 'What colors go with navy?',
    a: 'Navy goes with cream, white, camel, grey, burgundy, mustard, coral, pink and light blue. For a bold look, pair it with orange or rust.',
  },
  {
    q: 'What colors go with olive green?',
    a: 'Olive goes with cream, camel, tan, brown, rust, mustard, burgundy, navy and denim.',
  },
  {
    q: 'What colors go with burgundy?',
    a: 'Burgundy goes with navy, camel, cream, grey, blush pink, olive, forest green and mustard.',
  },
  {
    q: 'What colors go with beige?',
    a: 'Beige goes with white, cream, brown, navy, olive, black, sage, rust and soft pink.',
  },
  {
    q: 'Does my color season matter when matching outfits?',
    a: 'Yes for the color nearest your face. Any combination can look good on a hanger, but the top or scarf should come from your own palette. The tool shows which seasons wear each color best.',
  },
];

export default function OutfitColorMatcherPage() {
  return (
    <ToolPage
      path={PATH}
      crumb="Outfit Color Matcher"
      appName="Outfit Color Matcher"
      description={DESCRIPTION}
      eyebrowIcon="tshirt"
      eyebrow="Free outfit color tool"
      h1="Outfit Color Matcher:"
      h1Accent="What Colors Go With What?"
      lead="Pick the color of one piece of clothing to see four ready outfits, the colors that go with it, and which color seasons wear it best."
      alt={
        <>
          Matching colors for design, not clothes? Use the <Link href="/color-harmony-generator">color harmony generator</Link>.
        </>
      }
      heroChecks={['Free, no sign-up', '24 clothing colors or any color', '4 outfit ideas', 'Shows who wears it best']}
      tool={<OutfitMatcher seasonLabs={seasonLabs()} />}
      cards={CARDS}
      prose={{
        heading: 'How to Build an Outfit From One Color',
        body: (
          <>
            <p>
              Use the <Link href="/guides/60-30-10-color-rule">60-30-10 rule</Link>: about 60% of the outfit in your main color or a
              neutral, 30% in a second color, and 10% in an accent such as shoes, a bag or a scarf.
            </p>
            <p>
              More ideas: <Link href="/guides/outfit-color-combinations">outfit color combinations</Link>,{' '}
              <Link href="/guides/what-colors-go-with-navy">what colors go with navy</Link> and{' '}
              <Link href="/guides/what-colors-go-with-green">what colors go with green</Link>. Got a photo of an outfit you love? Pull its
              colors with the <Link href="/color-palette-from-image">color palette from image</Link> tool.
            </p>
          </>
        ),
      }}
      faqs={FAQS}
      faqHeading="Outfit Color Matcher FAQ"
      idPrefix="om"
    />
  );
}
