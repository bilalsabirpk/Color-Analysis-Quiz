import Link from 'next/link';
import Icon from '@/components/Icon';

// Homepage "Popular guides by topic": a crawlable hub of hand-picked guide
// links, grouped the way readers search (season, skin, clothes, hair & eyes).
const TOPICS = [
  {
    title: 'Color seasons',
    accent: 'purple',
    icon: 'flower',
    tagline: 'Find and understand your season',
    links: [
      ['how-seasonal-color-analysis-works', 'How seasonal color analysis works'],
      ['12-season-vs-4-season-color-analysis', '12 season vs 4 season'],
      ['dominant-characteristic-color-analysis', 'Dominant characteristic'],
      ['between-two-color-seasons', 'Between two seasons?'],
      ['personal-color-analysis', 'Personal color analysis explained'],
      ['color-analysis-seasons-chart', 'Color seasons chart'],
    ],
  },
  {
    title: 'Skin tone & undertone',
    accent: 'rose',
    icon: 'face',
    tagline: 'Read your skin correctly',
    links: [
      ['how-to-find-your-skin-tone', 'How to find your skin tone'],
      ['warm-vs-cool-undertones', 'Warm vs cool undertones'],
      ['skin-undertone-chart', 'Skin undertone chart'],
      ['skin-tone-chart', 'Skin color chart (all complexions)'],
      ['fair-skin-color-palette', 'Fair skin: what it is + best colors'],
      ['olive-skin-tone', 'Olive skin tone: do you have it?'],
    ],
  },
  {
    title: 'Clothes & makeup',
    accent: 'teal',
    icon: 'tshirt',
    tagline: 'Wear your colors every day',
    links: [
      ['color-analysis-for-clothes', 'Color analysis for clothes'],
      ['outfit-color-combinations', 'Outfit color combinations'],
      ['seasonal-palette-vs-personal-palette', 'Seasonal vs personal palette'],
      ['capsule-wardrobe-color-season', 'Capsule wardrobe by season'],
      ['makeup-colors-for-your-color-season', 'Makeup colors for your season'],
      ['best-lipstick-color-for-your-skin-tone', 'Best lipstick for your skin tone'],
    ],
  },
  {
    title: 'Hair & eyes',
    accent: 'amber',
    icon: 'hair',
    tagline: 'Hair shades and eye colors',
    links: [
      ['best-hair-color-for-your-skin-tone', 'Best hair color for your skin tone'],
      ['best-hair-color-for-pale-skin', 'Best hair color for pale skin'],
      ['hair-color-analysis', 'Hair color analysis'],
      ['colors-that-make-hazel-eyes-pop', 'Colors that make hazel eyes pop'],
      ['colors-that-make-brown-eyes-pop', 'Colors that make brown eyes pop'],
      ['best-colors-for-eye-color', 'Colors for green and blue eyes'],
    ],
  },
];

export default function GuideTopics() {
  return (
    <section id="guide-topics" aria-labelledby="guideTopicsHeading">
      <div className="container">
        <div className="section-head">
          <p className="tc-kicker">Free guides</p>
          <h2 id="guideTopicsHeading">
            Popular Color Analysis Guides <span className="grad-text">by Topic</span>
          </h2>
          <p>Short, practical guides with hex codes, grouped by what you want to find out.</p>
        </div>
        <div className="gt-grid">
          {TOPICS.map((t) => (
            <nav key={t.title} className={`gt-col tc-${t.accent}`} aria-label={t.title}>
              <div className="gt-head">
                <span className="tc-icon" aria-hidden="true">
                  <Icon name={t.icon} size={22} />
                </span>
                <span className="gt-titles">
                  <h3>{t.title}</h3>
                  <span className="tc-tag">{t.tagline}</span>
                </span>
              </div>
              <ul>
                {t.links.map(([slug, label]) => (
                  <li key={slug}>
                    <Link href={`/guides/${slug}`}>
                      <span>{label}</span>
                      <Icon name="chevron" size={16} />
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="gt-count">{t.links.length} guides</p>
            </nav>
          ))}
        </div>
        <p className="gt-all">
          <Link href="/guides" className="btn btn-outline btn-sm">
            Browse all guides →
          </Link>
        </p>
      </div>
    </section>
  );
}

export const GUIDE_TOPIC_SLUGS = TOPICS.flatMap((t) => t.links.map(([s]) => s));
