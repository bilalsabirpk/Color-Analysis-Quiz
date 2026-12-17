import Link from 'next/link';
import { OG_DEFAULTS } from '@/lib/site-config';
import ToolPage from '@/components/ToolPage';
import TryOnStudio from '@/components/TryOnStudio';
import { HAIR } from '@/lib/shade-data';
import { SEASON_NAMES } from '@/lib/season-estimate';

// Tool page for "hair color try on" / "virtual hair color". Shade lists
// come from the same data as the hair color finder, grouped by season.

const PATH = '/hair-color-try-on';
const TITLE = 'Hair Color Try-On: See New Hair Colors on Your Photo (Free)';
const DESCRIPTION =
  'Free hair color try-on: add a photo, tap your hair and preview blonde, copper, brown, red and black shades for your color season. Your photo never leaves your device.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'hair color try on',
    'virtual hair color try on',
    'try hair color on photo',
    'hair color changer',
    'see what hair color suits me',
    'hair color simulator',
    'try on hair color online free',
    'what hair color would look good on me',
  ],
  alternates: { canonical: PATH },
  openGraph: { ...OG_DEFAULTS, url: PATH, title: TITLE, description: DESCRIPTION },
};

const POPULAR = [
  ['Platinum blonde', '#E8DCC0'],
  ['Golden blonde', '#D9B26F'],
  ['Honey', '#C68E5A'],
  ['Strawberry blonde', '#D78B5A'],
  ['Copper', '#B5562C'],
  ['Auburn', '#8B3A2B'],
  ['Caramel', '#A86B3C'],
  ['Chestnut', '#954535'],
  ['Ash brown', '#6E5E52'],
  ['Chocolate brown', '#4A3326'],
  ['Burgundy', '#7B2F3A'],
  ['Jet black', '#121214'],
];

function palettes() {
  const out = { popular: { label: 'Popular hair colors', shades: POPULAR } };
  for (const [slug, h] of Object.entries(HAIR)) out[slug] = { label: SEASON_NAMES[slug], shades: h.shades };
  return out;
}

const CARDS = {
  heading: 'Hair Colors by Undertone',
  sub: 'Match the warmth of your hair color to your skin.',
  items: [
    { name: 'Warm skin', swatches: ['#D9B26F', '#C68E5A', '#B5562C', '#954535'], text: 'Golden blonde, honey, copper, auburn, caramel and chestnut.' },
    { name: 'Cool skin', swatches: ['#E8DCC0', '#6E5E52', '#7B2F3A', '#121214'], text: 'Platinum and ash blonde, ash brown, burgundy and blue-black.' },
    { name: 'Neutral skin', swatches: ['#C9A57C', '#7E6A5A', '#4A3326', '#A86B3C'], text: 'Soft beige blonde, mushroom brown, chocolate and soft caramel.' },
  ],
};

const FAQS = [
  {
    q: 'How does the hair color try-on work?',
    a: 'Add a photo, tap your hair in two or three places and the tool colors that area, keeping the shine and shadow of your own hair. Use the brush to add missed strands or erase skin, then tap any shade.',
  },
  {
    q: 'Is the hair color preview realistic?',
    a: 'It is a good preview of the color family. Big changes, like very dark hair to platinum, look less real on a photo than small ones, and real dye results depend on your hair. Ask a colorist before a big change.',
  },
  {
    q: 'What hair color suits my skin tone?',
    a: 'Warm skin suits golden, copper and caramel shades; cool skin suits ash, platinum, burgundy and blue-black; neutral skin suits soft beige blonde, mushroom brown and chocolate. The hair color finder picks shades for your season.',
  },
  {
    q: 'Is my photo uploaded?',
    a: 'No. Everything runs in your browser and nothing is uploaded. Downloading saves the picture only to your device.',
  },
  {
    q: 'Is the hair color try-on free?',
    a: 'Yes, free with no sign-up and no app to install.',
  },
];

export default function HairColorTryOnPage() {
  return (
    <ToolPage
      path={PATH}
      crumb="Hair Color Try-On"
      appName="Hair Color Try-On"
      description={DESCRIPTION}
      eyebrowIcon="hair"
      eyebrow="Free virtual hair color"
      h1="Hair Color Try-On:"
      h1Accent="Preview New Shades on Your Photo"
      lead="Add a photo, tap your hair and preview blonde, copper, brown, red and black shades, grouped by color season. Compare before and after, and save the look."
      alt={
        <>
          Want shades picked for you? Try the <Link href="/hair-color-finder">hair color finder</Link>.
        </>
      }
      heroChecks={['Free, no sign-up', 'Your photo stays on your device', 'Shades for all 12 seasons', 'Before and after view']}
      tool={
        <TryOnStudio
          kind="hair"
          palettes={palettes()}
          defaultPalette="popular"
          heading="Try a hair color on your photo"
          intro="Add a photo with your hair clearly visible in daylight, then tap your hair."
          downloadName="hair-color-try-on.png"
        />
      }
      cards={CARDS}
      prose={{
        heading: 'How to Pick a Hair Color That Suits You',
        body: (
          <>
            <p>
              Hair frames your face, so its warmth changes how your skin looks. A hair color that matches your undertone makes your
              skin look clear; one that fights it can make you look sallow or flushed. Staying within two or three shades of your
              natural depth usually looks most natural.
            </p>
            <p>
              Check your undertone with the <Link href="/undertone-test">undertone test</Link>, get exact shades from the{' '}
              <Link href="/hair-color-finder">hair color finder</Link>, or read the{' '}
              <Link href="/guides/best-hair-color-for-your-skin-tone">best hair color for your skin tone</Link> guide.
            </p>
          </>
        ),
      }}
      faqs={FAQS}
      faqHeading="Hair Color Try-On FAQ"
      idPrefix="hto"
    />
  );
}
