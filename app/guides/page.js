import Link from '@/components/Link';
import { siteConfig, founder, OG_DEFAULTS } from '@/lib/site-config';
import { getLatestGuides } from '@/lib/guides-data';
import BlogList from '@/components/BlogList';
import AllGuidesIndex from '@/components/AllGuidesIndex';
import ShareLink from '@/components/ShareLink';
import Icon from '@/components/Icon';

const DESCRIPTION =
  'Free guides on seasonal color analysis: how the 4 seasons work, how to find your undertone, and how to use your palette for clothes, makeup, hair color and jewelry.';

export const metadata = {
  title: { absolute: 'Color Analysis Blog: 12 Season Palettes & Style Guides' },
  description: DESCRIPTION,
  alternates: { canonical: '/guides' },
  openGraph: {
    ...OG_DEFAULTS,
    url: '/guides',
    title: `Color Analysis Blog | ${siteConfig.name}`,
    description: DESCRIPTION,
  },
};

export default function GuidesIndexPage() {
  const guides = getLatestGuides();

  const blogJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: `${siteConfig.name} Blog`,
    url: `${siteConfig.url}/guides`,
    description: DESCRIPTION,
    blogPost: guides.map((g) => ({
      '@type': 'BlogPosting',
      headline: g.title,
      description: g.description,
      datePublished: g.date,
      url: `${siteConfig.url}/guides/${g.slug}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd).replace(/</g, '\\u003c') }}
      />
      <main id="main" className="blog-page">
        <section className="blog-hero">
          <div className="container">
            <span className="eyebrow"><Icon name="blog" size={16} /> Blog</span>
            <h1>
              Color Analysis <span className="grad-text">Blog</span>
            </h1>
            <p className="blog-sub">
              Expert guides, tips and insights on seasonal color analysis, undertones and
              wearing the colors that suit you best.
            </p>
            <div className="blog-intro">
              <p>
                This blog covers every part of color analysis and how it applies to real
                decisions: how the four seasons work, how to tell a warm undertone from a
                cool one, and how to put your palette to work in your wardrobe, makeup,
                hair color and jewelry.
              </p>
              <p>
                Browse {guides.length} guides below, or{' '}
                <Link href="/#quiz">take the free color analysis</Link> first to find your
                season, then come back for advice tailored to it. {siteConfig.name} is built
                by <Link href="/about">{founder.name}</Link>.
              </p>
            </div>
          </div>
        </section>

        <section className="blog-body">
          <div className="container">
            {/* Only the fields the cards need: passing full guides would ship every
                article body to the browser (BlogList is a client component). */}
            <BlogList
              guides={guides.map(({ slug, title, description, category, date, readTime, swatches }) => ({
                slug, title, description, category, date, readTime, swatches,
              }))}
            />

            <AllGuidesIndex guides={guides} />

            <div className="blog-cta">
              <div>
                <h2>Ready to discover your color season?</h2>
                <p>
                  Use the free color analysis tool for an instant season, palette and
                  colors to avoid. Your photo never leaves your device.
                </p>
              </div>
              <Link href="/#quiz" className="btn blog-cta-btn">
                Try the free analysis →
              </Link>
            </div>

            <ShareLink title={`${siteConfig.name} Blog`} />
          </div>
        </section>
      </main>
    </>
  );
}
