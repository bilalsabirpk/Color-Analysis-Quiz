import Link from '@/components/Link';
import { siteConfig } from '@/lib/site-config';
import FaqAccordion from '@/components/FaqAccordion';
import RelatedTools from '@/components/RelatedTools';
import RatingBox from '@/components/RatingBox';
import ToolGuide, { guideFaqs, guideAnchor, guideHeadingId } from '@/components/ToolGuide';
import ToolHeroArt from '@/components/ToolHeroArt';
import { TOOL_GUIDES } from '@/lib/tool-guides';
import { TOOL_RELATED_GUIDES } from '@/lib/tool-related-guides';
import PageToc from '@/components/PageToc';
import { PIN_IMAGES } from '@/lib/tools';
import Icon from '@/components/Icon';

// Shared layout for the quiz-style tool pages: hero → tool → rating →
// explainer cards → how-to prose → long guide (lib/tool-guides) → FAQ →
// related tools, with WebApplication, BreadcrumbList and FAQPage data.
//
// Section backgrounds alternate: tool + rating (alt-bg) → cards → prose
// (alt-bg) → guide → FAQ (alt-bg) → related.

const UPDATED = 'December 2026';
const DEFAULT_CHECKS = ['Free, no sign-up', 'No photo needed', 'Hex codes for every shade', 'Answers stay on your device'];

export default function ToolPage({
  path,
  crumb,
  appName,
  appCategory = 'LifestyleApplication',
  description,
  eyebrow,
  eyebrowIcon,
  h1,
  h1Accent,
  lead,
  alt,
  tool,
  cards,
  prose,
  faqs,
  faqHeading,
  idPrefix,
  // Optional "split" layout (used by the skin tone analyzer): a hero with a
  // feature checklist and an illustration, a "Discover more" link list,
  // and the long content next to an "On this page" list.
  heroChecks,
  heroArt,
  heroMeta,
  discover,
  toc,
  split = true,
  heroArtVariant,
}) {
  // Defaults for the split layout, built from what the page already has.
  if (split) {
    const guide = TOOL_GUIDES[path];
    heroChecks = heroChecks || DEFAULT_CHECKS;
    heroArt = heroArt || <ToolHeroArt icon={eyebrowIcon} variant={heroArtVariant} swatches={(cards?.items || []).flatMap((c) => c.swatches || [])} />;
    heroMeta = heroMeta || <ToolMeta guideHref={guide ? `#${guideHeadingId(path)}` : `#${idPrefix}-faq`} />;
    discover = discover || relatedGuideLinks(path);
    if (!discover.length) discover = null;
    toc =
      toc ||
      [
        cards && { id: `${idPrefix}-cards`, label: cards.heading },
        prose && { id: `${idPrefix}-how`, label: prose.heading },
        ...guideToc(path),
        { id: `${idPrefix}-faq`, label: 'FAQ' },
      ].filter(Boolean);
  }
  faqs = [...faqs, ...guideFaqs(path)];
  const url = `${siteConfig.url}${path}`;
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: appName,
      url,
      description,
      applicationCategory: appCategory,
      operatingSystem: 'Any (runs in browser)',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      isPartOf: { '@type': 'WebSite', name: siteConfig.name, url: siteConfig.url },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
        { '@type': 'ListItem', position: 2, name: crumb, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

  const altBg = toc ? '' : 'alt-bg';
  const content = (
    <>
        {cards && (
          <section aria-labelledby={`${idPrefix}-cards`}>
            <div className="container">
              <div className="section-head">
                <h2 id={`${idPrefix}-cards`}>{cards.heading}</h2>
                {cards.sub && <p>{cards.sub}</p>}
              </div>
              <div className={`wsai-best${cards.items.length === 3 ? ' tools-3' : ''}`}>
                {cards.items.map((c) => (
                  <div key={c.name} className="wsai-best-card">
                    <h3>{c.name}</h3>
                    {c.swatches && (
                      <div className="wsai-swatches" aria-hidden="true">
                        {c.swatches.map((s) => (
                          <i key={s} style={{ background: s }} />
                        ))}
                      </div>
                    )}
                    <p>{c.text}</p>
                    {c.href && <Link href={c.href}>{c.link} →</Link>}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {prose && (
          <section className={altBg || undefined} aria-labelledby={`${idPrefix}-how`}>
            <div className="container prose">
              <h2 id={`${idPrefix}-how`}>{prose.heading}</h2>
              {prose.body}
            </div>
          </section>
        )}

        <ToolGuide path={path} />

        <section className={altBg || undefined} aria-labelledby={`${idPrefix}-faq`}>
          <div className="container">
            <div className="section-head">
              <h2 id={`${idPrefix}-faq`}>{faqHeading}</h2>
            </div>
            <FaqAccordion items={faqs} idPrefix={idPrefix} headingLevel="h3" />
            {PIN_IMAGES.has(path) && (
              <div className="pin-box">
                {/* eslint-disable-next-line @next/next/no-img-element -- static pin image, sized and lazy-loaded */}
                <img src={`/pins${path}.jpg`} alt={`${appName}: free tool by ${siteConfig.name}`} width={1000} height={1500} loading="lazy" decoding="async" />
                <div>
                  <h3>Save this tool for later</h3>
                  <p>Pin it to your Pinterest board so you can come back to it when you shop for {crumb === 'Does This Color Suit Me?' ? 'clothes and makeup' : 'your next look'}.</p>
                  <a
                    className="btn btn-primary btn-sm"
                    href={`https://www.pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&media=${encodeURIComponent(`${siteConfig.url}/pins${path}.jpg`)}&description=${encodeURIComponent(`${appName}: ${description}`)}`}
                    target="_blank"
                    rel="noopener"
                  >
                    Save to Pinterest
                  </a>
                </div>
              </div>
            )}
          </div>
        </section>

    </>
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <main id="main">
        <ToolHero
          crumb={crumb}
          eyebrow={eyebrow}
          eyebrowIcon={eyebrowIcon}
          h1={h1}
          h1Accent={h1Accent}
          lead={lead}
          alt={alt}
          checks={heroChecks}
          meta={heroMeta}
          art={heroArt}
        />

        {heroArt ? <div className="tp-tool">{tool}</div> : tool}
        <section className="alt-bg rating-section" aria-label="Rate this tool">
          <div className="container">
            <RatingBox tool={path} />
          </div>
        </section>

        <DiscoverMore items={discover} id={`${idPrefix}-discover`} />

        {toc ? (
          <ToolDoc toc={toc} labelId={`${idPrefix}-toc`}>
            {content}
          </ToolDoc>
        ) : (
          content
        )}

        <RelatedTools current={path} />
      </main>
    </>
  );
}

// Pieces of the split layout, also used by tool pages that do not use
// ToolPage (undertone test, season quiz, harmony generator, palettes).

export function ToolHero({ crumb, eyebrow, eyebrowIcon, h1, h1Accent, lead, alt, checks, meta, art }) {
  return (
    <section className={`page-hero${art ? ' page-hero-split' : ''}`}>
      <div className={`container${art ? ' tp-hero-grid' : ''}`}>
        <div className="tp-hero-text">
          <nav aria-label="Breadcrumb" className="breadcrumb-nav">
            <Link href="/">Home</Link> / <span aria-current="page">{crumb}</span>
          </nav>
          <span className="eyebrow">
            {eyebrowIcon && <Icon name={eyebrowIcon} size={16} />}
            {eyebrow}
          </span>
          <h1>
            {h1} <span className="grad-text">{h1Accent}</span>
          </h1>
          {lead && <p className="lead">{lead}</p>}
          {checks && (
            <ul className="tp-checks">
              {checks.map((c) => (
                <li key={c}>
                  <Icon name="check" size={16} />
                  {c}
                </li>
              ))}
            </ul>
          )}
          {alt && <p className="wsai-alt">{alt}</p>}
          {meta && <p className="tp-meta">{meta}</p>}
        </div>
        {art && <div className="tp-hero-art">{art}</div>}
      </div>
    </section>
  );
}

export function ToolMeta({ guideHref }) {
  return (
    <>
      Free tool by {siteConfig.name} · Updated {UPDATED} · <a href={guideHref}>How it works</a>
    </>
  );
}

export function DiscoverMore({ items, id }) {
  if (!items || !items.length) return null;
  return (
    <section className="tp-discover-wrap" aria-labelledby={id}>
      <div className="container">
        <div className="tp-discover">
          <h2 id={id}>Discover more</h2>
          <ul>
            {items.map((d) => (
              <li key={d.href}>
                <Link href={d.href}>
                  <span>{d.label}</span>
                  <Icon name="chevron" size={18} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function relatedGuideLinks(path, max = 5) {
  return (TOOL_RELATED_GUIDES[path] || []).slice(0, max).map(([slug, label]) => ({ href: `/guides/${slug}`, label }));
}

export function guideToc(path, max = 4) {
  const guide = TOOL_GUIDES[path];
  if (!guide) return [];
  return [
    { id: guideHeadingId(path), label: guide.heading },
    ...guide.blocks.filter((b) => b.type === 'h2' || b.type === 'h3').slice(0, max).map((b) => ({ id: guideAnchor(b.text), label: b.text })),
  ];
}

export function ToolDoc({ toc, labelId, children }) {
  return (
    <div className="container tp-doc">
      <aside className="tp-doc-aside">
        <PageToc items={toc} labelId={labelId} />
      </aside>
      <div className="tp-doc-main">
        <details className="tp-toc-mobile">
          <summary>On this page</summary>
          <ol>
            {toc.map((it) => (
              <li key={it.id}>
                <a href={`#${it.id}`}>{it.label}</a>
              </li>
            ))}
          </ol>
        </details>
        {children}
      </div>
    </div>
  );
}
