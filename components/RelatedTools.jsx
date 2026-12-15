import { relatedTools } from '@/lib/tools';
import ToolCard from '@/components/ToolCard';

// "Related tools" strip shown at the bottom of tool pages and guides:
// nine other free tools (same category first) in a 3 × 3 grid.
export default function RelatedTools({ current, heading = 'Related Free Tools', className = '' }) {
  const items = relatedTools(current);
  return (
    <section className={className} aria-labelledby="relatedToolsHeading">
      <div className="container">
        <div className="section-head">
          <h2 id="relatedToolsHeading">{heading}</h2>
          <p>More free color analysis tools. Each one runs in your browser, with no sign-up.</p>
        </div>
        <div className="tc-grid">
          {items.map((t) => (
            <ToolCard key={t.href} tool={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
