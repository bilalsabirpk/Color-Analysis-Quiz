import Link from '@/components/Link';
import { notFound } from 'next/navigation';
import { siteConfig, founder } from '@/lib/site-config';
import { GUIDES, getGuide, getRelatedGuides } from '@/lib/guides-data';
import ArticleBody, { articleAnchor } from '@/components/ArticleBody';
import { ToolDoc } from '@/components/ToolPage';
import Icon from '@/components/Icon';
import { CATEGORY_ICONS } from '@/components/GuideCard';
import { withToolLinks } from '@/lib/guide-tool-links';
import { withCrossLinks } from '@/lib/guide-cross-links';
import { withQueryFaqs } from '@/lib/guide-query-faqs';
import { withExtraSections, extraUpdated } from '@/lib/guide-extra-sections';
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
  const base = getGuide(slug);
  if (!base) notFound();
  // A newer extra section moves the guide's modified date forward.
  const xu = extraUpdated(base.slug);
  const guide = xu && xu > (base.updated || base.date) ? { ...base, updated: xu } : base;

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
      // Palette chart first: it is the most useful picture for Google to show
      // as the result thumbnail.
      image: [...(paletteImage ? [`${siteConfig.url}${paletteImage.src}`] : []), `${pageUrl}/opengraph-image`, ...(outfitImage ? [`${siteConfig.url}${outfitImage.src}`] : []), ...(compareImage ? [`${siteConfig.url}${compareImage.src}`] : [])],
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
  const body = withQueryFaqs(guide.slug, withExtraSections(guide.slug, guide.body));
  const faqItems = body.filter((b) => b.type === 'faq').flatMap((b) => b.items);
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
  const blocks = withToolLinks(guide.slug, withCrossLinks(guide.slug, body));
  const toc = blocks.filter((b) => b.type === 'h2').map((b) => ({ id: articleAnchor(b.text), label: b.text }));
  const article = (
    <div className="article-body">
      <ArticleBody blocks={blocks} quickAnswer={blocks[0]?.type === 'p'} paletteImage={paletteImage} outfitImage={outfitImage} compareImage={compareImage} />
      <div className="cta-banner">
        <p>Curious what your own season is?</p>
        <Link href="/#quiz" className="btn btn-primary btn-sm">
          Take the free color analysis quiz →
        </Link>
      </div>
    </div>
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <main id="main">
        <section className="article-hero">
          <div className="container">
            <nav aria-label="Breadcrumb" className="breadcrumb-nav">
              <Link href="/">Home</Link> / <Link href="/guides">Blog</Link> /{' '}
              <span aria-current="page">{guide.title}</span>
            </nav>
            <p className="article-hero-meta">
              {guide.category && (
                <span className="article-pill">
                  <Icon name={CATEGORY_ICONS[guide.category] || 'blog'} size={14} /> {guide.category}
                </span>
              )}
              <span>
                {showUpdated ? (
                  <>
                    Updated <time dateTime={guide.updated}>{fmt(guide.updated)}</time>
                  </>
                ) : (
                  <time dateTime={guide.date}>{fmt(guide.date)}</time>
                )}
                {' · '}
                {guide.readTime}
              </span>
            </p>
            <h1>{guide.title}</h1>
            {guide.description && <p className="article-dek">{guide.description}</p>}
            <p className="article-byline">
              Written by{' '}
              <Link href="/about" rel="author">
                {founder.name}
              </Link>
              , founder of {siteConfig.name}
            </p>
            <Link href="/#quiz" className="btn article-hero-cta">
              Find my color season free →
            </Link>
          </div>
        </section>

        {guide.quiz && (
          <UndertoneCheck
            id="guide-quiz"
            heading={guide.quiz.heading}
            sub={guide.quiz.sub}
          />
        )}

        {toc.length >= 3 ? (
          <ToolDoc toc={toc} labelId="article-toc">
            {article}
          </ToolDoc>
        ) : (
          <section className="article-plain">
            <div className="container">{article}</div>
          </section>
        )}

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
