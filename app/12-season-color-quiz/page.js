import Link from '@/components/Link';
import { OG_DEFAULTS } from '@/lib/site-config';
import ToolPage from '@/components/ToolPage';
import TwelveSeasonQuiz from '@/components/TwelveSeasonQuiz';
import { getSeasonPalettes } from '@/lib/season-palettes';

// Tool page for "12 season color analysis quiz" / "12 season quiz". The
// /what-season-am-i page targets the 4 main seasons; this one names one of
// the 12 sub-seasons, so the two pages answer different searches.

const PATH = '/12-season-color-quiz';
const TITLE = '12 Season Color Analysis Quiz: Find Your Sub-Season Free';
const DESCRIPTION =
  'Free 12 season color analysis quiz: answer 8 quick questions to find your sub-season, from Light Spring to Bright Winter, with your colors and hex codes.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    '12 season color analysis quiz',
    '12 season quiz',
    '12 season color quiz',
    '12 seasons color analysis test',
    'sub season quiz',
    'which of the 12 seasons am i',
    '12 season color analysis',
    'seasonal color analysis quiz 12 seasons',
    'dominant characteristic quiz',
  ],
  alternates: { canonical: PATH },
  openGraph: { ...OG_DEFAULTS, url: PATH, title: TITLE, description: DESCRIPTION },
};

const CARDS = {
  heading: 'The 12 Seasons at a Glance',
  sub: 'Each main season splits into three, by its strongest trait.',
  items: [
    { name: 'Light, Warm, Bright Spring', swatches: ['#FFCBA4', '#F2795B', '#2EC4B6', '#F4B43A'], text: 'Warm and clear. Light Spring is delicate, Warm Spring golden, Bright Spring vivid.', href: '/guides/spring-color-palette', link: 'Spring palettes' },
    { name: 'Light, Cool, Soft Summer', swatches: ['#B9D6F2', '#CDB4DB', '#C2457A', '#A3B18A'], text: 'Cool and soft. Light Summer is pastel, Cool Summer rosy, Soft Summer dusty.', href: '/guides/summer-color-palette', link: 'Summer palettes' },
    { name: 'Soft, Warm, Deep Autumn', swatches: ['#9CAF88', '#B7410E', '#D4A017', '#5C3A21'], text: 'Warm and earthy. Soft Autumn is muted, Warm Autumn golden, Deep Autumn rich.', href: '/guides/autumn-color-palette', link: 'Autumn palettes' },
    { name: 'Deep, Cool, Bright Winter', swatches: ['#141414', '#0F52BA', '#D6177E', '#00704A'], text: 'Cool and clear. Deep Winter is dark, Cool Winter icy, Bright Winter vivid.', href: '/guides/winter-color-palette', link: 'Winter palettes' },
  ],
};

const FAQS = [
  {
    q: 'What is a 12 season color analysis quiz?',
    a: 'It is a short quiz that places you in one of the 12 sub-seasons (such as Soft Autumn or Bright Winter) instead of only the four main seasons. It looks at your warmth, depth and clarity, then uses your strongest trait to pick the sub-season.',
  },
  {
    q: 'How is this different from the What Season Am I quiz?',
    a: 'The What Season Am I quiz finds your main season (Spring, Summer, Autumn or Winter). This 12 season quiz asks two more kinds of questions, about depth and clarity, so it can name your exact sub-season.',
  },
  {
    q: 'What are the 12 seasons in color analysis?',
    a: 'Light Spring, Warm Spring, Bright Spring, Light Summer, Cool Summer, Soft Summer, Soft Autumn, Warm Autumn, Deep Autumn, Deep Winter, Cool Winter and Bright Winter.',
  },
  {
    q: 'What if I get a season that does not feel right?',
    a: 'Look at the "close second" season in your result. Neighboring seasons share a trait, so compare both palettes in daylight and keep the one that makes your skin look clearer and your eyes brighter.',
  },
  {
    q: 'Is this the same as a 12 season colour analysis quiz?',
    a: 'Yes. Colour is the British spelling. This 12 season colour analysis quiz gives the same result: your season and its colour palette, which you can print for free.',
  },
  {
    q: 'Is the 12 season quiz free?',
    a: 'Yes. It is free, with no sign-up, and your answers stay in your browser.',
  },
];

export default function TwelveSeasonQuizPage() {
  const palettes = getSeasonPalettes(6);
  return (
    <ToolPage
      path={PATH}
      crumb="12 Season Color Quiz"
      appName="12 Season Color Analysis Quiz"
      description={DESCRIPTION}
      eyebrowIcon="palettes"
      eyebrow="Free 12 season quiz"
      h1="12 Season Color Analysis Quiz:"
      h1Accent="Find Your Sub-Season"
      lead="Answer eight quick questions about your natural coloring to find which of the 12 seasons you are, from Light Spring to Bright Winter, with your best colors."
      alt={
        <>
          Only want your main season? Try the <Link href="/what-season-am-i">What Season Am I quiz</Link>.
        </>
      }
      tool={<TwelveSeasonQuiz palettes={palettes} />}
      cards={CARDS}
      prose={{
        heading: 'How the 12 Season Quiz Works',
        body: (
          <>
            <p>
              Every color season is a mix of three traits: <strong>warmth</strong> (warm or cool),{' '}
              <strong>depth</strong> (light or deep) and <strong>clarity</strong> (bright or soft). The quiz scores
              all three from your answers about veins, jewelry, tanning, hair, skin, eyes, contrast and the colors
              you look best in.
            </p>
            <p>
              Your strongest trait, called the <Link href="/guides/dominant-characteristic-color-analysis">dominant characteristic</Link>,
              picks the season family. For example, if depth is strongest and you lean warm, you are a Deep Autumn;
              if clarity is strongest and you lean cool, you are a Bright Winter. Compare all 12 in the{' '}
              <Link href="/seasonal-color-palettes">seasonal color palettes</Link>, or turn your result into a
              printable <Link href="/makeup-cheat-sheet">makeup cheat sheet</Link>.
            </p>
          </>
        ),
      }}
      faqs={FAQS}
      faqHeading="12 Season Color Quiz FAQ"
      idPrefix="tsq"
    />
  );
}
