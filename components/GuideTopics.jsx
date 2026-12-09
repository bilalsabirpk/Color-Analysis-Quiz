import Link from 'next/link';

// Homepage "Popular guides by topic": a crawlable hub of hand-picked guide
// links, grouped the way readers search (season, skin, clothes, hair & eyes).
const TOPICS = [
  {
    title: 'Color seasons',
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
          <h2 id="guideTopicsHeading">Popular Color Analysis Guides by Topic</h2>
          <p>Short, practical guides with hex codes, grouped by what you want to find out.</p>
        </div>
        <div className="gt-grid">
          {TOPICS.map((t) => (
            <nav key={t.title} className="gt-col" aria-label={t.title}>
              <h3>{t.title}</h3>
              <ul>
                {t.links.map(([slug, label]) => (
                  <li key={slug}>
                    <Link href={`/guides/${slug}`}>{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
    </section>
  );
}

export const GUIDE_TOPIC_SLUGS = TOPICS.flatMap((t) => t.links.map(([s]) => s));
