import Link from '@/components/Link';
import { CATEGORY_ICONS } from '@/components/GuideCard';
import Icon from '@/components/Icon';

// A plain, always-visible list of every guide on /guides, grouped by topic.
// Server component, so each guide has a real text link in the HTML that
// Google can follow (the card grid above only shows the first page).

const ORDER = ['Basics', 'Undertones', 'Spring', 'Summer', 'Autumn', 'Winter', 'Wardrobe', 'Makeup', 'Hair', 'Accessories'];

export default function AllGuidesIndex({ guides }) {
  const groups = new Map();
  for (const g of guides) {
    const cat = g.category || 'More';
    if (!groups.has(cat)) groups.set(cat, []);
    groups.get(cat).push(g);
  }
  const cats = [...groups.keys()].sort((a, b) => {
    const ia = ORDER.indexOf(a);
    const ib = ORDER.indexOf(b);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });

  const ACCENT = {
    Basics: 'purple',
    Undertones: 'rose',
    Spring: 'pink',
    Summer: 'indigo',
    Autumn: 'amber',
    Winter: 'teal',
    Wardrobe: 'purple',
    Makeup: 'rose',
    Hair: 'amber',
    Accessories: 'teal',
  };
  const SHOW = 6;

  return (
    <nav className="all-guides" aria-labelledby="allGuidesHeading">
      <p className="tc-kicker">The full library</p>
      <h2 id="allGuidesHeading">
        All Color Analysis <span className="grad-text">Guides</span>
      </h2>
      <p className="all-guides-sub">
        {guides.length} articles on the blog, grouped by topic. Jump to a topic:
      </p>
      <ul className="ag-jump">
        {cats.map((cat) => (
          <li key={cat}>
            <a href={`#ag-${cat.toLowerCase()}`} className={`ag-chip tc-${ACCENT[cat] || 'purple'}`}>
              <Icon name={CATEGORY_ICONS[cat] || 'blog'} size={15} />
              {cat}
              <span>{groups.get(cat).length}</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="ag-grid">
        {cats.map((cat) => {
          const list = groups.get(cat);
          const first = list.slice(0, SHOW);
          const rest = list.slice(SHOW);
          return (
            <section key={cat} id={`ag-${cat.toLowerCase()}`} className={`gt-col ag-col tc-${ACCENT[cat] || 'purple'}`} aria-labelledby={`agh-${cat}`}>
              <div className="gt-head">
                <span className="tc-icon" aria-hidden="true">
                  <Icon name={CATEGORY_ICONS[cat] || 'blog'} size={22} />
                </span>
                <span className="gt-titles">
                  <h3 id={`agh-${cat}`}>{cat}</h3>
                  <span className="tc-tag">
                    {list.length} guide{list.length === 1 ? '' : 's'}
                  </span>
                </span>
              </div>
              <ul>
                {first.map((g) => (
                  <li key={g.slug}>
                    <Link href={`/guides/${g.slug}`}>
                      <span>{g.title}</span>
                      <Icon name="chevron" size={16} />
                    </Link>
                  </li>
                ))}
              </ul>
              {rest.length > 0 && (
                <details className="ag-more">
                  <summary>
                    Show {rest.length} more {cat.toLowerCase()} guide{rest.length === 1 ? '' : 's'}
                  </summary>
                  <ul>
                    {rest.map((g) => (
                      <li key={g.slug}>
                        <Link href={`/guides/${g.slug}`}>
                          <span>{g.title}</span>
                          <Icon name="chevron" size={16} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              )}
            </section>
          );
        })}
      </div>
    </nav>
  );
}
