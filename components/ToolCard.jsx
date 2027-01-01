import Link from '@/components/Link';
import Icon from '@/components/Icon';

// One tool as a card: colored icon tile, name, short colored tagline,
// a two-line description and "Try it free". Used on the homepage, the
// /tools page and the "Related Free Tools" strip, so they all match.

export default function ToolCard({ tool, headingLevel = 3, badge }) {
  const H = `h${headingLevel}`;
  return (
    <Link href={tool.href} className={`tc tc-${tool.accent || 'purple'}`}>
      <span className="tc-head">
        <span className="tc-icon" aria-hidden="true">
          <Icon name={tool.icon} size={24} />
        </span>
        <span className="tc-titles">
          <H className="tc-title">{tool.title}</H>
          <span className="tc-tag">{tool.tagline || tool.short}</span>
        </span>
      </span>
      <span className="tc-desc">{tool.desc || tool.short}</span>
      <span className="tc-foot">
        {badge}
        <span className="tc-go">
          Try it free <span aria-hidden="true">→</span>
        </span>
      </span>
    </Link>
  );
}
