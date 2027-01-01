import Link from '@/components/Link';
import { OG_DEFAULTS } from '@/lib/site-config';
import ToolPage from '@/components/ToolPage';
import DepthTest from '@/components/DepthTest';

// Tool page for "light vs deep color analysis" / "color depth test".
// Depth is the third trait with undertone (/undertone-test) and contrast
// (/contrast-test).

const PATH = '/color-depth-test';
const TITLE = 'Light or Deep? Color Depth Test for Color Analysis';
const DESCRIPTION =
  'Free color depth test: six questions tell you if your coloring is light, medium or deep, which colors suit that depth and which color seasons share it.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'color depth test',
    'light vs deep color analysis',
    'am i light or deep',
    'light or deep coloring',
    'value in color analysis',
    'deep coloring color analysis',
    'light coloring color analysis',
    'color analysis depth',
  ],
  alternates: { canonical: PATH },
  openGraph: { ...OG_DEFAULTS, url: PATH, title: TITLE, description: DESCRIPTION },
};

const CARDS = {
  heading: 'Light, Medium and Deep Coloring',
  sub: 'Depth (also called value) is how light or dark you are overall.',
  items: [
    { name: 'Light', swatches: ['#F6EBD9', '#B9D6F2', '#F4B49A', '#B9A7D9'], text: 'Light hair, skin and eyes. Light Spring and Light Summer.' },
    { name: 'Medium', swatches: ['#2E6B6B', '#D47A95', '#C19A6B', '#5E6E8C'], text: 'In-between coloring. Soft and Bright seasons are often medium.' },
    { name: 'Deep', swatches: ['#141414', '#4A3326', '#00704A', '#6D1F2A'], text: 'Dark hair and eyes, any skin tone. Deep Autumn and Deep Winter.' },
  ],
};

const FAQS = [
  {
    q: 'What does depth mean in color analysis?',
    a: 'Depth, also called value, is how light or dark your coloring is overall: skin, hair and eyes together. It decides how light or dark your best colors should be.',
  },
  {
    q: 'Can I have deep coloring with light skin?',
    a: 'Yes. Depth looks at your whole face. Light skin with very dark hair and dark eyes still reads as deep or high contrast, which is common in Deep and Bright Winters.',
  },
  {
    q: 'What is the difference between depth and contrast?',
    a: 'Depth is your overall lightness; contrast is the difference between your lightest and darkest features. You can be medium in depth and still high in contrast. Check both with this test and the contrast test.',
  },
  {
    q: 'Does dyed hair change my depth?',
    a: 'Your natural depth stays the same, but a big hair color change shifts what looks balanced. Answer the quiz with your natural hair color.',
  },
  {
    q: 'Is the depth test free?',
    a: 'Yes. It is free, takes under a minute and needs no photo.',
  },
];

export default function ColorDepthTestPage() {
  return (
    <ToolPage
      path={PATH}
      crumb="Color Depth Test"
      appName="Color Depth Test"
      description={DESCRIPTION}
      eyebrowIcon="contrast"
      eyebrow="Free depth test"
      h1="Light or Deep?"
      h1Accent="Find Your Color Depth"
      lead="Six quick questions tell you whether your coloring is light, medium or deep, with the colors that suit your depth and the seasons that share it."
      alt={
        <>
          Next, check how much your features stand out with the <Link href="/contrast-test">contrast level test</Link>.
        </>
      }
      heroChecks={['Free, no sign-up', 'No photo needed', 'Under a minute', 'Colors for your depth']}
      tool={<DepthTest />}
      cards={CARDS}
      prose={{
        heading: 'Why Depth Matters',
        body: (
          <>
            <p>
              Colors that match your depth look balanced: neither the clothes nor your face takes over. Light people wearing black can
              look tired; deep people in pale pastels can look washed out.
            </p>
            <p>
              Depth is one of three traits in color analysis, with <Link href="/undertone-test">undertone</Link> and clarity. When depth
              is your strongest trait, you are a Light or Deep season; read more in{' '}
              <Link href="/guides/dominant-characteristic-color-analysis">dominant characteristic color analysis</Link>.
            </p>
          </>
        ),
      }}
      faqs={FAQS}
      faqHeading="Color Depth Test FAQ"
      idPrefix="dpt"
    />
  );
}
