import Link from '@/components/Link';
import { siteConfig, OG_DEFAULTS } from '@/lib/site-config';
import { TOOLS, TOOL_GROUPS } from '@/lib/tools';
import Icon from '@/components/Icon';
import ToolsDirectory from '@/components/ToolsDirectory';

// /tools: every free tool on one page, grouped the same way as the header
// "Tools" menu. Reads lib/tools.js, so a new tool shows up here automatically.

const TITLE = 'Free Color Analysis Tools: Season, Undertone & Makeup';
const DESCRIPTION =
  'All our free color analysis tools in one place: find your color season, undertone and skin tone, plus lipstick, blush, foundation, hair and outfit color finders.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/tools' },
  openGraph: { ...OG_DEFAULTS, url: '/tools', title: TITLE, description: DESCRIPTION },
};

const SEARCH_WORDS = {
  '/#quiz': 'selfie photo picture season palette color analysis',
  '/what-season-am-i': 'season quiz questions no photo',
  '/contrast-test': 'contrast clothes outfit',
  '/seasonal-color-palettes': 'season palette hex colors',
  '/skin-tone-analyzer': 'skin tone complexion photo selfie',
  '/undertone-test': 'undertone warm cool neutral olive veins',
  '/foundation-undertone-finder': 'makeup foundation base shade',
  '/concealer-shade-finder': 'makeup concealer corrector',
  '/gold-or-silver-jewelry-test': 'jewelry jewellery gold silver metal',
  '/lipstick-color-finder': 'makeup lipstick lips lip',
  '/blush-color-finder': 'makeup blush cheeks',
  '/eyeshadow-color-finder': 'makeup eyeshadow eyes eyeliner',
  '/does-this-color-suit-me': 'clothes outfit dress check color',
  '/hijab-color-finder': 'hijab scarf clothes outfit',
  '/hair-color-finder': 'hair dye highlights',
  '/color-palette-generator': 'palette generator hex colors design',
  '/color-harmony-generator': 'harmony color combinations matching colors',
};
const PHOTO_TOOLS = new Set(['/#quiz', '/skin-tone-analyzer']);

const SWATCHES = {
  '/#quiz': ['#F27E63', '#A99BC9', '#B5532A', '#1B2A4A'],
  '/what-season-am-i': ['#F4A9A8', '#9DB4D8', '#C67B3E', '#2E3A6B'],
  '/contrast-test': ['#111827', '#6B7280', '#D1D5DB', '#F9FAFB'],
  '/seasonal-color-palettes': ['#F7B267', '#8FB8DE', '#A0522D', '#5B2A86'],
  '/skin-tone-analyzer': ['#F3D4C3', '#E8BFA4', '#C99877', '#6F4430'],
  '/undertone-test': ['#E8BF98', '#E6BCAE', '#DCC098', '#D4AF37'],
  '/foundation-undertone-finder': ['#F3D4C3', '#E1B899', '#C99877', '#A8714F'],
  '/concealer-shade-finder': ['#F2D3C2', '#F2B8A0', '#B9C99A', '#E8BFA4'],
  '/gold-or-silver-jewelry-test': ['#D4AF37', '#E5E4E2', '#B76E79', '#C0C0C0'],
  '/lipstick-color-finder': ['#C8102E', '#B3446C', '#D47A95', '#B5532A'],
  '/blush-color-finder': ['#F2A7A0', '#E07A8A', '#D4A07A', '#B3446C'],
  '/eyeshadow-color-finder': ['#8B6F5A', '#C19A6B', '#2E8B7A', '#4B3F72'],
  '/does-this-color-suit-me': ['#4F46E5', '#2E8B7A', '#D4A017', '#C8102E'],
  '/hijab-color-finder': ['#1B2A4A', '#D47A95', '#3E8E8A', '#C19A6B'],
  '/hair-color-finder': ['#3B2A20', '#6B4226', '#A0522D', '#E6C27A'],
  '/color-palette-generator': ['#F3E3C3', '#C9A27E', '#8A9A5B', '#3B2F2A'],
  '/color-harmony-generator': ['#1B2A4A', '#3E8E8A', '#F27E63', '#D4A017'],
};

const publicTools = TOOLS.filter((t) => t.href !== '/embed-widget');
const embed = TOOLS.find((t) => t.href === '/embed-widget');
const GROUP_LABEL = Object.fromEntries(TOOL_GROUPS.map((g) => [g.key, g.label]));
const tools = publicTools.map(({ href, title, short, icon, group, accent, tagline, desc }) => ({
  href,
  title,
  short,
  icon,
  group,
  accent,
  tagline,
  desc,
  groupLabel: GROUP_LABEL[group],
  words: SEARCH_WORDS[href] || '',
  photo: PHOTO_TOOLS.has(href),
  swatches: SWATCHES[href] || ['#4F46E5', '#7C3AED', '#C4B5FD', '#EDE9FE'],
}));

const PATH = [
  {
    title: 'Find your color season',
    text: 'Upload a selfie, or answer six questions if you prefer no photo.',
    links: [
      { href: '/#quiz', label: 'Use a selfie' },
      { href: '/what-season-am-i', label: 'Take the quiz' },
    ],
  },
  {
    title: 'Check your undertone',
    text: 'Warm, cool or neutral decides which shades of each color suit you.',
    links: [
      { href: '/undertone-test', label: 'Undertone test' },
      { href: '/skin-tone-analyzer', label: 'Skin tone analyzer' },
    ],
  },
  {
    title: 'Pick your shades',
    text: 'Use your season in the makeup, clothing and hair tools.',
    links: [
      { href: '/lipstick-color-finder', label: 'Lipstick' },
      { href: '/does-this-color-suit-me', label: 'Check a color' },
    ],
  },
];

const GOALS = [
  { title: 'Find my color season', icon: 'flower', tools: ['/#quiz', '/what-season-am-i', '/seasonal-color-palettes'] },
  { title: 'Know my undertone and skin tone', icon: 'face', tools: ['/undertone-test', '/skin-tone-analyzer', '/gold-or-silver-jewelry-test'] },
  { title: 'Pick makeup shades', icon: 'lipstick', tools: ['/foundation-undertone-finder', '/concealer-shade-finder', '/lipstick-color-finder', '/blush-color-finder', '/eyeshadow-color-finder'] },
  { title: 'Dress in colors that suit me', icon: 'tshirt', tools: ['/does-this-color-suit-me', '/contrast-test', '/hijab-color-finder'] },
  { title: 'Choose a hair color', icon: 'hair', tools: ['/hair-color-finder'] },
  { title: 'Play with color combinations', icon: 'palette', tools: ['/color-palette-generator', '/color-harmony-generator'] },
];

export default function ToolsPage() {
  const url = `${siteConfig.url}/tools`;
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: TITLE,
      description: DESCRIPTION,
      url,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: publicTools.map((t, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: t.title,
          url: `${siteConfig.url}${t.href}`,
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
        { '@type': 'ListItem', position: 2, name: 'Tools', item: url },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <main id="main">
        <section className="page-hero tx-hero">
          <div className="container">
            <nav aria-label="Breadcrumb" className="breadcrumb-nav">
              <Link href="/">Home</Link> / <span aria-current="page">Tools</span>
            </nav>
            <span className="eyebrow">
              <Icon name="toolbox" size={16} /> {tools.length} free tools
            </span>
            <h1>
              Free Color Analysis Tools: <span className="grad-text">All in One Place</span>
            </h1>
            <p className="lead">
              Find your color season, undertone, makeup shades, outfit colors and hair color.
              Every tool is free, needs no sign-up and runs in your browser.
            </p>
            <ul className="tp-checks tx-checks">
              <li>
                <Icon name="check" size={16} /> No sign-up
              </li>
              <li>
                <Icon name="check" size={16} /> Most tools need no photo
              </li>
              <li>
                <Icon name="check" size={16} /> Photos stay on your device
              </li>
            </ul>
          </div>
        </section>

        <section className="tx-body" aria-label="All tools">
          <div className="container">
            <ToolsDirectory tools={tools} path={PATH} goals={GOALS} />
          </div>
        </section>

        <section aria-labelledby="tg-more">
          <div className="container">
            <div className="section-head">
              <h2 id="tg-more">Learn more</h2>
              <p>
                Read the <Link href="/guides">color analysis blog</Link> for palettes, makeup and
                outfit ideas, or see the <Link href="/faq">FAQ</Link>.
                {embed && (
                  <>
                    {' '}Have a website? <Link href={embed.href}>Embed the free quiz</Link> on it.
                  </>
                )}
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
