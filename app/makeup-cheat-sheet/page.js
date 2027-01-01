import Link from '@/components/Link';
import { OG_DEFAULTS } from '@/lib/site-config';
import ToolPage from '@/components/ToolPage';
import MakeupCheatSheet from '@/components/MakeupCheatSheet';
import { getSeasonPalettes } from '@/lib/season-palettes';

// Tool page for "makeup cheat sheet" / "color season makeup cheat sheet".
// One printable page per season, built from the same shade data as the
// lipstick, blush, eyeshadow and hair color finders.

const PATH = '/makeup-cheat-sheet';
const TITLE = 'Makeup Cheat Sheet for Your Color Season (Printable, Free)';
const DESCRIPTION =
  'Free printable makeup cheat sheet for all 12 color seasons: lipstick, blush, eyeshadow, eyeliner, hair colors and best colors to wear, with hex codes.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'makeup cheat sheet',
    'color season makeup cheat sheet',
    'makeup cheat sheet color analysis',
    'seasonal color analysis makeup cheat sheet',
    'printable makeup guide by season',
    'color analysis makeup',
    'makeup for my color season',
    'soft autumn makeup cheat sheet',
    'winter makeup cheat sheet',
  ],
  alternates: { canonical: PATH },
  openGraph: { ...OG_DEFAULTS, url: PATH, title: TITLE, description: DESCRIPTION },
};

const CARDS = {
  heading: 'What Is on Your Cheat Sheet',
  sub: 'Everything for one season on a single page.',
  items: [
    { name: 'Lips and cheeks', swatches: ['#E3A587', '#D47A95', '#B3446C', '#F2A07B'], text: 'Nude, everyday and bold lipsticks plus four blush shades, with the best finish for you.' },
    { name: 'Eyes', swatches: ['#F3E2C3', '#C9995F', '#2EA8A0', '#9FB4E8'], text: 'Eyeshadow neutrals and accents that bring out your eyes, and your best eyeliner color.' },
    { name: 'Hair, colors and metals', swatches: ['#D19A55', '#5C3A21', '#C9A227', '#C0C0C0'], text: 'Hair colors that suit you, your best clothing colors and the jewelry metal to wear.' },
  ],
};

const FAQS = [
  {
    q: 'What is a makeup cheat sheet?',
    a: 'It is a one-page summary of the makeup colors that suit your color season: lipstick, blush, eyeshadow, eyeliner and hair colors, plus the shades to skip. You can print it or save it as a PDF and take it shopping.',
  },
  {
    q: 'How do I save my makeup cheat sheet?',
    a: 'Pick your season, then press "Print or save as PDF". In the print window, choose "Save as PDF" to keep a copy on your phone or computer. You can also copy all the hex codes as text.',
  },
  {
    q: 'I do not know my color season. What should I pick?',
    a: 'Take the 12 season color quiz or the photo color analysis first. The quiz result has a button that opens this cheat sheet with your season already selected.',
  },
  {
    q: 'Are the hex codes exact product shades?',
    a: 'No. They are reference swatches. Hold a product next to the swatch on your screen or printout and choose the closest match in daylight.',
  },
  {
    q: 'Is the makeup cheat sheet free?',
    a: 'Yes. It is free, with no sign-up and no email needed.',
  },
];

export default function MakeupCheatSheetPage() {
  const palettes = getSeasonPalettes(12);
  return (
    <ToolPage
      path={PATH}
      crumb="Makeup Cheat Sheet"
      appName="Makeup Cheat Sheet by Color Season"
      description={DESCRIPTION}
      eyebrowIcon="sheet"
      eyebrow="Free printable makeup guide"
      h1="Makeup Cheat Sheet:"
      h1Accent="Your Color Season on One Page"
      lead="Pick your color season and get a free, printable page with your lipstick, blush, eyeshadow, eyeliner and hair colors, plus your best clothing colors, all with hex codes."
      alt={
        <>
          See every season side by side in <Link href="/makeup-color-palettes">makeup color palettes</Link>.
        </>
      }
      tool={<MakeupCheatSheet palettes={palettes} />}
      cards={CARDS}
      prose={{
        heading: 'How to Use Your Makeup Cheat Sheet',
        body: (
          <>
            <p>
              Save the sheet as a PDF on your phone. In the shop, hold a lipstick or blush next to the matching
              swatch in daylight and pick the closest one. Shop lighting is often warm, so check by a window or the
              door when you can.
            </p>
            <p>
              Start with one nude, one everyday and one bold lipstick, one blush and two eyeshadow neutrals from your
              sheet. For more detail on each product, use the <Link href="/lipstick-color-finder">lipstick shade finder</Link>,{' '}
              <Link href="/blush-color-finder">blush color finder</Link> and{' '}
              <Link href="/eyeshadow-color-finder">eyeshadow color finder</Link>, or read{' '}
              <Link href="/guides/makeup-colors-for-your-color-season">makeup colors for your color season</Link>.
            </p>
          </>
        ),
      }}
      faqs={FAQS}
      faqHeading="Makeup Cheat Sheet FAQ"
      idPrefix="mcs"
    />
  );
}
