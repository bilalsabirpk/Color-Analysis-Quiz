import Link from '@/components/Link';
import { OG_DEFAULTS } from '@/lib/site-config';
import ToolPage from '@/components/ToolPage';
import PrintablePalette from '@/components/PrintablePalette';
import { getSeasonPalettes } from '@/lib/season-palettes';
import { HIJAB } from '@/lib/shade-data';

// Free printable seasonal color palette: full page or wallet card for each
// of the 12 seasons, as print/PDF or PNG. Other sites sell these as paid
// PDF guides; here they are free.

const PATH = '/printable-color-palette';
const TITLE = 'Printable Color Palette: Free Season Palette Card & PDF';
const DESCRIPTION =
  'Free printable color palette for all 12 seasons: print or save a full-page palette or a wallet swatch card as PDF or PNG, with hex codes, neutrals and metals.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'printable color palette',
    'seasonal color palette pdf',
    'printable seasonal color palette',
    'color palette card',
    'color swatch card',
    'wallet color card',
    'color analysis palette pdf',
    'free seasonal colour palette pdf',
    'printable colour palette',
    'color season swatch card',
    'soft autumn palette pdf',
    'deep winter palette printable',
  ],
  alternates: { canonical: PATH },
  openGraph: { ...OG_DEFAULTS, url: PATH, title: TITLE, description: DESCRIPTION },
};

function data() {
  const best = getSeasonPalettes(12);
  const out = {};
  for (const [slug, h] of Object.entries(HIJAB)) {
    out[slug] = { best: best[slug] || [], neutrals: h.everyday, statement: h.statement, avoid: h.avoid };
  }
  return out;
}

const CARDS = {
  heading: 'Two Free Formats',
  sub: 'Both have hex codes, so you can also match colors online.',
  items: [
    { name: 'Full page', swatches: ['#C19A6B', '#9CAE99', '#5E8A86', '#E3A587'], text: '12 best colors, neutrals, statement colors, metals and colors to avoid on one A4 or Letter page.' },
    { name: 'Wallet card', swatches: ['#1F2F4F', '#B3446C', '#0F52BA', '#141414'], text: 'A credit-card-size swatch card, front and back, to keep in your wallet when shopping.' },
    { name: 'Phone wallpaper', swatches: ['#F4B49A', '#B9D6F2', '#B9A7D9', '#F3E5C8'], text: 'Download the PNG and save it to your phone photos to check colors in the store.' },
  ],
};

const FAQS = [
  {
    q: 'How do I print my color palette?',
    a: 'Pick your season and format, then press "Print or save as PDF". In the print window choose your printer, or "Save as PDF" to keep a file. Turn on "Background graphics" if the colors do not print.',
  },
  {
    q: 'Is the printable palette really free?',
    a: 'Yes. Every palette for all 12 seasons is free to print, save as PDF or download as PNG, with no sign-up.',
  },
  {
    q: 'Why do the printed colors look different from the screen?',
    a: 'Printers use ink (CMYK) and cannot make every screen color, so bright colors may print a little duller. Use the hex codes for exact matching online, and compare the printed card in daylight. See what is a color gamut for the details.',
  },
  {
    q: 'What size is the wallet card?',
    a: 'Each card is credit card size, 85.6 by 54 mm (3.37 by 2.13 inches). Print at 100% scale, not "fit to page", then cut along the dashed lines.',
  },
  {
    q: 'Is this the same as a seasonal colour palette PDF?',
    a: 'Yes. Colour is the British spelling of color. The palettes here are the same 12 seasonal colour palettes used in UK, Australian and New Zealand colour analysis.',
  },
  {
    q: 'I do not know my season. Which palette should I print?',
    a: 'Take the free 12 season color quiz or the photo color analysis first, then come back and print the palette for your result.',
  },
];

export default function PrintableColorPalettePage() {
  return (
    <ToolPage
      path={PATH}
      crumb="Printable Color Palette"
      appName="Printable Color Palette"
      description={DESCRIPTION}
      eyebrowIcon="printer"
      eyebrow="Free printable palettes"
      h1="Printable Color Palette:"
      h1Accent="Free Card and PDF for Your Season"
      lead="Print or download your seasonal color palette for free, as a full page or a wallet-size swatch card. Every color has its name and hex code, with your best neutrals, statement colors and metals."
      alt={
        <>
          Need makeup shades on one page? Use the <Link href="/makeup-cheat-sheet">makeup cheat sheet</Link>.
        </>
      }
      heroChecks={['Free, no sign-up', 'All 12 seasons', 'Print, PDF or PNG', 'Wallet card size']}
      tool={<PrintablePalette data={data()} />}
      cards={CARDS}
      prose={{
        heading: 'How to Use a Printed Palette When Shopping',
        body: (
          <>
            <p>
              Hold the card next to the clothing in daylight, near a window or the shop door. A piece is a match when it looks like it
              belongs on the card, not when it is an exact copy: similar warmth, depth and softness matter more than the exact shade.
            </p>
            <p>
              Want a fabric version? Read <Link href="/guides/how-to-make-a-color-swatch-book">how to make a color swatch book</Link>. More
              tips are in <Link href="/guides/how-to-use-your-color-analysis-palette">how to use your color analysis palette</Link>, and all
              palettes are on <Link href="/seasonal-color-palettes">seasonal color palettes</Link>.
            </p>
          </>
        ),
      }}
      faqs={FAQS}
      faqHeading="Printable Color Palette FAQ"
      idPrefix="ppc"
    />
  );
}
