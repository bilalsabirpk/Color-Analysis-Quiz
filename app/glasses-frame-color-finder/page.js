import Link from '@/components/Link';
import { OG_DEFAULTS } from '@/lib/site-config';
import ToolPage from '@/components/ToolPage';
import GlassesFrameFinder from '@/components/GlassesFrameFinder';

// Tool page for "glasses frame color for skin tone" searches. The long-form
// guide is /guides/best-glasses-frame-colors-for-skin-tone.

const PATH = '/glasses-frame-color-finder';
const TITLE = 'Glasses Frame Color Finder: Best Frames for Your Skin Tone';
const DESCRIPTION =
  'Free glasses frame color finder: answer 5 quick questions to see which frame colors suit your skin tone, undertone and contrast, from tortoiseshell to black.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'glasses frame color for skin tone',
    'glasses color for skin tone',
    'best glasses frame color',
    'what color glasses suit me',
    'glasses frame color quiz',
    'eyeglass frame color for warm skin',
    'glasses for cool undertones',
    'tortoiseshell or black glasses',
    'frame color finder',
  ],
  alternates: { canonical: PATH },
  openGraph: { ...OG_DEFAULTS, url: PATH, title: TITLE, description: DESCRIPTION },
};

const CARDS = {
  heading: 'Frame Colors by Undertone',
  sub: 'Start from your undertone, then adjust for contrast.',
  items: [
    { name: 'Warm', swatches: ['#8B5A2B', '#C68E3F', '#C9A227', '#6E4423'], text: 'Tortoiseshell, honey, gold metal and warm brown. Olive and brick for a bolder pair.' },
    { name: 'Cool', swatches: ['#111111', '#8A8D91', '#1F3A5F', '#A8B0B8'], text: 'Black, silver or gunmetal, navy and grey crystal. Burgundy and cobalt for a bolder pair.' },
    { name: 'Neutral', swatches: ['#9C7A5B', '#B76E79', '#8B7D72', '#E3E7EA'], text: 'Soft tortoiseshell, rose gold, taupe and clear crystal. Muted teal and plum for a bolder pair.' },
  ],
};

const FAQS = [
  {
    q: 'What color glasses frames suit my skin tone?',
    a: 'Match the frame to your undertone: warm skin suits tortoiseshell, honey, gold and warm brown; cool skin suits black, silver, navy and grey; neutral skin suits soft tortoiseshell, rose gold, taupe and clear frames.',
  },
  {
    q: 'Are tortoiseshell or black glasses better?',
    a: 'Tortoiseshell is warmer and softer, so it suits warm and neutral undertones and low-contrast faces. Black is cool and strong, so it suits cool undertones and high contrast, such as dark hair with fair skin.',
  },
  {
    q: 'What frame color suits grey or silver hair?',
    a: 'Cool, clean colors usually work best: silver or gunmetal metal, grey crystal, navy, burgundy or a soft black. Very yellow tortoiseshell can make grey hair look dull.',
  },
  {
    q: 'Do clear glasses frames suit everyone?',
    a: 'Clear and crystal frames are the safest choice for most people, especially low-contrast and neutral coloring. Choose a slightly warm (champagne) or cool (grey) tint to match your undertone.',
  },
  {
    q: 'Does this tool pick the frame shape too?',
    a: 'No. It covers frame color only. Frame shape depends on your face shape and features.',
  },
];

export default function GlassesFrameFinderPage() {
  return (
    <ToolPage
      path={PATH}
      crumb="Glasses Frame Color Finder"
      appName="Glasses Frame Color Finder"
      description={DESCRIPTION}
      eyebrowIcon="glasses"
      eyebrow="Free glasses color quiz"
      h1="Glasses Frame Color Finder:"
      h1Accent="Which Frames Suit Your Skin Tone?"
      lead="Answer five quick questions about your coloring and style to see the frame colors that brighten your face, and the ones to keep for sunglasses."
      alt={
        <>
          Want the full explanation? Read the <Link href="/guides/best-glasses-frame-colors-for-skin-tone">glasses frame color guide</Link>.
        </>
      }
      tool={<GlassesFrameFinder />}
      cards={CARDS}
      prose={{
        heading: 'Why Frame Color Matters',
        body: (
          <>
            <p>
              Glasses sit in the middle of your face, right next to your eyes, so their color affects your skin
              more than almost anything else you wear. A frame that matches your undertone makes your skin look
              even and your eyes brighter; a frame that clashes makes shadows and redness stand out.
            </p>
            <p>
              Contrast matters too. If your hair, skin and eyes are very different (high contrast), dark solid frames
              look natural. If they blend together, thin metal or translucent frames look better. Check your
              undertone with the <Link href="/undertone-test">undertone test</Link> and your contrast with the{' '}
              <Link href="/contrast-test">contrast level test</Link>.
            </p>
          </>
        ),
      }}
      faqs={FAQS}
      faqHeading="Glasses Frame Color FAQ"
      idPrefix="gff"
    />
  );
}
