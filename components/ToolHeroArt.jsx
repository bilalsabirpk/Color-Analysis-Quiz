import Icon from '@/components/Icon';

// Decorative hero card for tool pages: the tool's icon with a fan of its
// colors next to a small mock of the quiz panel. Built from the page's own
// icon and swatches, so every tool gets a matching picture.

export default function ToolHeroArt({ icon = 'palette', swatches = [], variant = 'quiz' }) {
  const colors = (swatches.length ? swatches : ['#F27E63', '#D4A017', '#2E8B7A', '#D47A95', '#1B2A4A']).slice(0, 5);
  return (
    <div className="tha" aria-hidden="true">
      <div className="tha-left">
        <span className="tha-ring">
          <Icon name={icon} size={60} />
        </span>
        <span className="tha-fan">
          {colors.map((c, i) => (
            <i key={c + i} style={{ background: c, '--i': i }} />
          ))}
        </span>
      </div>
      {variant === 'palette' ? (
        <div className="tha-right">
          <span className="tha-head">
            <i />
          </span>
          <span className="tha-strip">
            {colors.map((c, i) => (
              <i key={c + i} style={{ background: c }} />
            ))}
          </span>
          <i className="tha-line" />
          <i className="tha-line tha-line-short" />
          <span className="tha-btn" />
        </div>
      ) : (
      <div className="tha-right">
        <span className="tha-head">
          <i />
          <b />
        </span>
        <i className="tha-line" />
        {[0, 1, 2, 3].map((n) => (
          <span key={n} className={`tha-opt${n === 1 ? ' is-on' : ''}`}>
            <i style={{ background: colors[n] }} />
            <em />
          </span>
        ))}
        <span className="tha-btn" />
      </div>
      )}
    </div>
  );
}
