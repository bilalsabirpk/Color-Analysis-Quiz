import Link from 'next/link';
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

const GROUP_ICON = { season: 'flower', skin: 'face', makeup: 'lipstick', style: 'palette' };

const GROUP_INTRO = {
  season: 'Start here: find your color season and contrast level.',
  skin: 'Check your undertone, skin tone, foundation, concealer and jewelry metal.',
  makeup: 'Lipstick, blush and eyeshadow shades for your season.',
  style: 'Clothing colors, hijab, hair color and color combinations.',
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

const publicTools = TOOLS.filter((t) => t.href !== '/embed-widget');
const embed = TOOLS.find((t) => t.href === '/embed-widget');
const startHere = publicTools.find((t) => t.href === '/#quiz');
const groups = TOOL_GROUPS.map((g) => ({
  key: g.key,
  label: g.label,
  icon: GROUP_ICON[g.key],
  intro: GROUP_INTRO[g.key],
  tools: publicTools
    .filter((t) => t.group === g.key)
    .map(({ href, title, short, icon }) => ({ href, title, short, icon, words: SEARCH_WORDS[href] || '', photo: PHOTO_TOOLS.has(href) })),
})).filter((g) => g.tools.length);
const HERO_ICONS = ['camera', 'face', 'target', 'lipstick', 'palettes', 'eye', 'hair', 'ring', 'tshirt'];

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
        <section className="page-hero td-hero">
          <div className="container td-hero-grid">
            <div>
              <nav aria-label="Breadcrumb" className="breadcrumb-nav">
                <Link href="/">Home</Link> / <span aria-current="page">Tools</span>
              </nav>
              <p className="td-kicker">Tool directory</p>
              <h1>
                Free Color Analysis Tools: <span className="grad-text">All in One Place</span>
              </h1>
              <p className="lead">
                Every tool runs in your browser, free and without sign-up. Photos stay on your
                device. Not sure where to start? Find your season first, then use the other tools
                to pick makeup, clothes and hair colors that match it.
              </p>
              <dl className="td-stats">
                <div><dt>{publicTools.length}</dt><dd>Tools</dd></div>
                <div><dt>{groups.length}</dt><dd>Categories</dd></div>
                <div><dt>Free</dt><dd>No sign-up</dd></div>
                <div><dt>Private</dt><dd>Photos stay on your device</dd></div>
              </dl>
            </div>
            <div className="td-hero-art" aria-hidden="true">
              {HERO_ICONS.map((n) => (
                <span key={n}><Icon name={n} size={30} /></span>
              ))}
            </div>
          </div>
        </section>

        <section className="td-body" aria-label="All tools">
          <div className="container">
            {startHere && (
              <Link href={startHere.href} className="td-start">
                <span className="td-start-icon" aria-hidden="true"><Icon name={startHere.icon} size={22} /></span>
                <span className="td-start-text">
                  <small>Start here</small>
                  <strong>{startHere.title}</strong>
                  <span>{startHere.short} Your season unlocks matching results in every other tool.</span>
                </span>
                <span className="td-start-go">Open →</span>
              </Link>
            )}
            <ToolsDirectory groups={groups} />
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
