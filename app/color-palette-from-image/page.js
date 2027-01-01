import Link from '@/components/Link';
import { OG_DEFAULTS } from '@/lib/site-config';
import ToolPage from '@/components/ToolPage';
import ImagePalette from '@/components/ImagePalette';
import { getSeasonPalettes } from '@/lib/season-palettes';

// Tool page for "color palette from image" / "image to color palette".
// The random/seasonal palette maker is /color-palette-generator; this tool
// only reads colors out of an image, so the two answer different searches.

const PATH = '/color-palette-from-image';
const TITLE = 'Color Palette From Image: Extract Hex Codes Free';
const DESCRIPTION =
  'Free color palette from image tool: upload any photo to get its main colors as hex codes, pick any color, download the palette and see which color season it matches.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'color palette from image',
    'image to color palette',
    'color palette from photo',
    'extract colors from image',
    'image color picker',
    'get hex code from image',
    'palette from picture',
    'picture to palette',
    'color palette extractor',
    'colour palette from image',
  ],
  alternates: { canonical: PATH },
  openGraph: { ...OG_DEFAULTS, url: PATH, title: TITLE, description: DESCRIPTION },
};

const CARDS = {
  heading: 'What You Can Do With It',
  sub: 'Any image works: photos, outfits, rooms, art and screenshots.',
  items: [
    { name: 'Outfit and mood boards', swatches: ['#C19A6B', '#6B7A2E', '#F0E0C4', '#7A2E2A'], text: 'Pull the colors from an outfit you love and see which color season they belong to.' },
    { name: 'Design and branding', swatches: ['#1F3A5F', '#2E6B6B', '#F2E8D5', '#E07A5F'], text: 'Copy exact hex codes from a photo for a logo, website, slides or social posts.' },
    { name: 'Home and makeup', swatches: ['#D9BFA0', '#9CAE99', '#C9A0A6', '#5C3A21'], text: 'Match paint, fabric or makeup to a picture, then pick single colors with a tap.' },
  ],
};

const FAQS = [
  {
    q: 'How do I get a color palette from an image?',
    a: 'Choose or drop an image above. The tool finds its main colors and lists each one with its hex code, RGB value and how much of the image it covers. Change the number of colors with the slider, tap the image to pick any single color, then copy the codes or download the palette as a PNG.',
  },
  {
    q: 'How does the tool choose the colors?',
    a: 'It groups similar pixels together (k-means clustering in the Lab color space, which matches how people see color) and shows the average of each group, largest first.',
  },
  {
    q: 'How do I get the hex code of one color in a picture?',
    a: 'Tap or click that spot on the image. The tool averages a few pixels around it and adds the hex code to "Picked colors". Tap the code to copy it.',
  },
  {
    q: 'What does "closest seasonal palette" mean?',
    a: 'It compares the image colors with the 12 seasonal color palettes used in color analysis and names the closest one. If that is your season, the colors in the image will suit you and go together.',
  },
  {
    q: 'Is my image uploaded?',
    a: 'No. The image is read inside your browser and never sent to a server.',
  },
  {
    q: 'Is it free?',
    a: 'Yes, free with no sign-up and no watermark on the downloaded palette.',
  },
];

export default function ColorPaletteFromImagePage() {
  return (
    <ToolPage
      path={PATH}
      crumb="Color Palette From Image"
      appName="Color Palette From Image"
      description={DESCRIPTION}
      eyebrowIcon="eyedropper"
      eyebrow="Free image color picker"
      h1="Color Palette From Image:"
      h1Accent="Get the Hex Codes of Any Photo"
      lead="Upload a photo, outfit, room or artwork to get its main colors with hex and RGB codes. Tap to pick any single color, download the palette, and see which color season it matches."
      alt={
        <>
          Want a palette without an image? Use the <Link href="/color-palette-generator">color palette generator</Link>.
        </>
      }
      heroChecks={['Free, no sign-up', 'Your image stays on your device', '3 to 10 colors', 'Copy or download as PNG']}
      tool={<ImagePalette seasonPalettes={getSeasonPalettes(12)} />}
      cards={CARDS}
      prose={{
        heading: 'How to Get a Good Palette From a Photo',
        body: (
          <>
            <p>
              Crop the image to the part you care about first, for example just the outfit, so the background does not take over the
              palette. Start with five or six colors; raise the number to catch small accents, or lower it for a simple scheme.
            </p>
            <p>
              Turning a palette into an outfit? Use the <Link href="/guides/60-30-10-color-rule">60-30-10 color rule</Link>, find
              matching shades with the <Link href="/color-harmony-generator">color harmony generator</Link>, or check a single color
              with <Link href="/does-this-color-suit-me">does this color suit me</Link>.
            </p>
          </>
        ),
      }}
      faqs={FAQS}
      faqHeading="Color Palette From Image FAQ"
      idPrefix="ipx"
    />
  );
}
