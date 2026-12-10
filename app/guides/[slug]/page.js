import Link from 'next/link';
import { notFound } from 'next/navigation';
import { siteConfig, founder } from '@/lib/site-config';
import { GUIDES, getGuide, getRelatedGuides } from '@/lib/guides-data';
import ArticleBody from '@/components/ArticleBody';
import { withToolLinks } from '@/lib/guide-tool-links';
import { withCrossLinks } from '@/lib/guide-cross-links';
import GuideCard from '@/components/GuideCard';
import RelatedTools from '@/components/RelatedTools';
import UndertoneCheck from '@/components/UndertoneCheck';
import { getPaletteImage, getOutfitImage, getCompareImage } from '@/lib/palette-image';

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return {
    // Absolute title (no " | Color Analysis" suffix) so the full title fits
    // in Google results without being cut off.
    title: { absolute: guide.title },
    description: guide.description,
    ...(guide.keywords?.length ? { keywords: guide.keywords } : {}),
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      type: 'article',
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      url: `/guides/${guide.slug}`,
      title: guide.title,
      description: guide.description,
      publishedTime: guide.date,
    },
  };
}

export default async function GuideArticlePage({ params }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const pageUrl = `${siteConfig.url}/guides/${guide.slug}`;
  const paletteImage = getPaletteImage(guide);
  const outfitImage = getOutfitImage(guide);
  const compareImage = getCompareImage(guide);
  const articleJsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.title,
      description: guide.description,
      image: [`${pageUrl}/opengraph-image`, ...(paletteImage ? [`${siteConfig.url}${paletteImage.src}`] : []), ...(outfitImage ? [`${siteConfig.url}${outfitImage.src}`] : []), ...(compareImage ? [`${siteConfig.url}${compareImage.src}`] : [])],
      datePublished: guide.date,
      dateModified: guide.updated || guide.date,
      author: { '@type': 'Person', name: founder.name, url: `${siteConfig.url}/about` },
      publisher: {
        '@type': 'Organization',
        name: siteConfig.name,
        url: siteConfig.url,
        logo: { '@type': 'ImageObject', url: `${siteConfig.url}/icon-512.png` },
      },
      mainEntityOfPage: pageUrl,
      articleSection: guide.category,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteConfig.url}/guides` },
        { '@type': 'ListItem', position: 3, name: guide.title, item: pageUrl },
      ],
    },
  ];

  // FAQPage schema from any { type: 'faq' } blocks (links stripped to plain text).
  const faqItems = guide.body.filter((b) => b.type === 'faq').flatMap((b) => b.items);
  if (faqItems.length) {
    articleJsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqItems.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1') },
      })),
    });
  }

  const related = getRelatedGuides(guide);

  const fmt = (d) =>
    new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
  const showUpdated = guide.updated && guide.updated !== guide.date;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <main id="main">
        <section className="page-hero">
          <div className="container">
            <nav aria-label="Breadcrumb" className="breadcrumb-nav">
              <Link href="/">Home</Link> / <Link href="/guides">Blog</Link> /{' '}
              <span aria-current="page">{guide.title}</span>
            </nav>
            <h1>{guide.title}</h1>
            <p className="article-meta">
              <span>
                By <Link href="/about" rel="author">{founder.name}</Link>
              </span>
              <span className="dot" aria-hidden="true"></span>
              {showUpdated ? (
                <span>
                  Updated <time dateTime={guide.updated}>{fmt(guide.updated)}</time>
                </span>
              ) : (
                <time dateTime={guide.date}>{fmt(guide.date)}</time>
              )}
              <span className="dot dot-wrap" aria-hidden="true"></span>
              <span>{guide.readTime}</span>
            </p>
          </div>
        </section>

        {guide.quiz && (
          <UndertoneCheck
            id="guide-quiz"
            heading={guide.quiz.heading}
            sub={guide.quiz.sub}
          />
        )}

        <section style={guide.quiz ? undefined : { paddingTop: 0 }}>
          <div className="container">
            <ArticleBody blocks={withToolLinks(guide.slug, withCrossLinks(guide.slug, guide.body))} paletteImage={paletteImage} outfitImage={outfitImage} compareImage={compareImage} />

            <div className="cta-banner">
              <p>Curious what your own season is?</p>
              <Link href="/#quiz" className="btn btn-primary btn-sm">
                Take the free quiz →
              </Link>
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section className="alt-bg" aria-labelledby="keepReadingHeading">
            <div className="container">
              <div className="section-head">
                <h2 id="keepReadingHeading">Keep Reading</h2>
              </div>
              <div className="guide-list">
                {related.map((g) => (
                  <GuideCard key={g.slug} guide={g} headingLevel="h3" />
                ))}
              </div>
            </div>
          </section>
        )}

        <RelatedTools current="" heading="Free Color Analysis Tools" />
      </main>
    </>
  );
}
