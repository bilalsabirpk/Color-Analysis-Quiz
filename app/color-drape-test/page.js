import Link from '@/components/Link';
import { OG_DEFAULTS } from '@/lib/site-config';
import ToolPage from '@/components/ToolPage';
import ColorDrapeTest from '@/components/ColorDrapeTest';

// Tool page for "virtual color draping" / "color drape test online".
// The step-by-step guide for real fabric is /guides/drape-test-at-home.

const PATH = '/color-drape-test';
const TITLE = 'Virtual Color Drape Test: Digital Draping Online (Free)';
const DESCRIPTION =
  'Free virtual color drape test: compare colored drapes on your own photo in 6 rounds (warm vs cool, light vs deep, bright vs soft) to find your color season.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'virtual color drape test',
    'virtual color draping',
    'color drape test online',
    'digital color draping',
    'color analysis drape test',
    'online draping color analysis',
    'drape test color analysis',
    'color draping online free',
  ],
  alternates: { canonical: PATH },
  openGraph: { ...OG_DEFAULTS, url: PATH, title: TITLE, description: DESCRIPTION },
};

const CARDS = {
  heading: 'What Each Round Tests',
  sub: 'The same three traits a color analyst checks with fabric.',
  items: [
    { name: 'Warmth', swatches: ['#F4B49A', '#E59AAE', '#D4AF37', '#C0C4C8'], text: 'Peach vs cool pink, gold vs silver and cream vs white show if you lean warm or cool.' },
    { name: 'Depth', swatches: ['#E3D3C3', '#4A3326', '#141414', '#9A958E'], text: 'Light beige vs deep brown, and black vs soft grey, show how much depth suits you.' },
    { name: 'Clarity', swatches: ['#E0313F', '#C99098', '#141414', '#9A958E'], text: 'Clear red vs dusty rose shows if bright or muted colors flatter you more.' },
  ],
};

const FAQS = [
  {
    q: 'What is a virtual color drape test?',
    a: 'It is an online version of the fabric draping a color analyst does. Colored drapes are added under the chin on your own photo, two at a time, and you pick the side that makes your face look better. Your picks point to your color season.',
  },
  {
    q: 'Is virtual color draping accurate?',
    a: 'It is a good guide, but less exact than real fabric in daylight, because your camera and screen change colors. Use a daylight photo without filters, and confirm the result with the drape test at home or the photo color analysis.',
  },
  {
    q: 'What should I look at when comparing drapes?',
    a: 'Look at your face, not the color: the right drape makes your skin look smoother and more even, your eyes brighter and shadows under the eyes softer. The wrong one makes you look tired, red or grey.',
  },
  {
    q: 'Is my photo uploaded?',
    a: 'No. The drapes are drawn on your photo inside your browser. Nothing is sent to a server.',
  },
  {
    q: 'Is the drape test free?',
    a: 'Yes. It is free, with no sign-up.',
  },
];

export default function ColorDrapeTestPage() {
  return (
    <ToolPage
      path={PATH}
      crumb="Virtual Color Drape Test"
      appName="Virtual Color Drape Test"
      description={DESCRIPTION}
      eyebrowIcon="dress"
      eyebrow="Free digital draping"
      h1="Virtual Color Drape Test:"
      h1Accent="See Colors on Your Own Photo"
      lead="Add a selfie and compare colored drapes under your face in six quick rounds, the way a color analyst does with fabric. Your picks point to your color season."
      alt={
        <>
          Prefer real fabric? Follow the <Link href="/guides/drape-test-at-home">drape test at home</Link> guide.
        </>
      }
      heroChecks={['Free, no sign-up', 'Your photo stays on your device', '6 rounds, about 2 minutes', 'Result in 12 seasons']}
      tool={<ColorDrapeTest />}
      cards={CARDS}
      prose={{
        heading: 'How the Drape Test Works',
        body: (
          <>
            <p>
              Color analysts hold colored fabric under your chin because color reflects onto the face. A color that suits you
              evens out your skin and brightens your eyes; one that does not shows up shadows, redness or a grey cast.
            </p>
            <p>
              This tool puts two drapes side by side on your photo. Each round changes one trait: warmth, depth or clarity.
              Your picks are scored the same way as the <Link href="/12-season-color-quiz">12 season color quiz</Link>, using
              your strongest trait, so the result names one of the 12 seasons. Then turn it into a printable{' '}
              <Link href="/makeup-cheat-sheet">makeup cheat sheet</Link>.
            </p>
          </>
        ),
      }}
      faqs={FAQS}
      faqHeading="Color Drape Test FAQ"
      idPrefix="cdt"
    />
  );
}
