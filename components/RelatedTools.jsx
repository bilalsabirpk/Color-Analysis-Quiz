import Link from '@/components/Link';
import { relatedTools } from '@/lib/tools';
import Icon from '@/components/Icon';

// "Related tools" strip shown at the bottom of tool pages and guides:
// twelve other free tools (same category first) as compact rows, the same
// style as the homepage tools grid (4 × 3 on desktop).
export default function RelatedTools({ current, heading = 'Related Free Tools', className = '' }) {
  const items = relatedTools(current, 12);
  return (
    <section className={`rt ${className}`.trim()} aria-labelledby="relatedToolsHeading">
      <div className="container">
        <div className="section-head">
          <p className="tc-kicker">Free tools</p>
          <h2 id="relatedToolsHeading">{heading}</h2>
          <p>More free color analysis tools. Each one runs in your browser, with no sign-up.</p>
        </div>
        <ul className="ht-grid">
          {items.map((t) => (
            <li key={t.href}>
              <Link href={t.href} className={`ht-card tc-${t.accent || 'purple'}`}>
                <span className="tc-icon" aria-hidden="true">
                  <Icon name={t.icon} size={20} />
                </span>
                <span className="ht-text">
                  <span className="ht-title">{t.title}</span>
                  <span className="ht-desc">{t.short}</span>
                </span>
                <span className="ht-go" aria-hidden="true">
                  <Icon name="chevron" size={16} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="ht-all">
          <Link href="/tools" className="btn btn-outline btn-sm">
            See all free tools →
          </Link>
        </p>
      </div>
    </section>
  );
}
