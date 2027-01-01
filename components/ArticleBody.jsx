import Link from '@/components/Link';

// Turns "[text](/path)" inside guide text into real internal links, so
// guides can link to each other in context (not only via cards), and
// "**text**" into bold.
const INLINE_RE = /\[([^\]]+)\]\((\/[^)\s]*)\)|\*\*([^*]+)\*\*/g;

export function withLinks(text) {
  if (!text || (!text.includes('](/') && !text.includes('**'))) return text;
  const out = [];
  let last = 0;
  let m;
  INLINE_RE.lastIndex = 0;
  while ((m = INLINE_RE.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[3] !== undefined) {
      out.push(<strong key={m.index}>{m[3]}</strong>);
    } else {
      out.push(
        <Link key={m.index} href={m[2]}>
          {m[1]}
        </Link>
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

// Anchor id for an article heading ("On this page" links).
export function articleAnchor(text) {
  return `s-${text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
}

export default function ArticleBody({ blocks, paletteImage, outfitImage, compareImage, quickAnswer = false }) {
  return (
    <div className="prose">
      {blocks.map((block, i) => {
        if (block.type === 'h2') return <h2 key={i} id={articleAnchor(block.text)}>{block.text}</h2>;
        if (block.type === 'p' && quickAnswer && i === 0) {
          return (
            <div key={i} className="quick-answer">
              <p className="quick-answer-label">The quick answer</p>
              <p>{withLinks(block.text)}</p>
            </div>
          );
        }
        if (block.type === 'p') return <p key={i}>{withLinks(block.text)}</p>;
        if (block.type === 'table') {
          return (
            <div key={i} className="cp-table-wrap tg-table" tabIndex={0} role="region" aria-label={block.caption}>
              <table className={block.head.length <= 2 ? 'cp-table cp-table-2col' : 'cp-table'}>
                <caption className="visually-hidden">{block.caption}</caption>
                <thead>
                  <tr>
                    {block.head.map((h) => (
                      <th key={h} scope="col">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, j) => (
                    <tr key={j}>
                      {row.map((cell, k) =>
                        k === 0 ? (
                          <th key={k} scope="row">
                            {withLinks(cell)}
                          </th>
                        ) : (
                          <td key={k}>{withLinks(cell)}</td>
                        )
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        if (block.type === 'ol') {
          return (
            <ol key={i}>
              {block.items.map((item, j) => (
                <li key={j}>{withLinks(item)}</li>
              ))}
            </ol>
          );
        }
        if (block.type === 'ul') {
          const prev = blocks[i - 1];
          const isOutfits = outfitImage && prev?.type === 'h2' && /outfit color combinations$/i.test(prev.text);
          const ul = (
            <ul key={i}>
              {block.items.map((item, j) => (
                <li key={j}>{withLinks(item)}</li>
              ))}
            </ul>
          );
          if (!isOutfits) return ul;
          return [
            ul,
            <figure key={`${i}-img`} className="palette-figure">
              <img
                src={outfitImage.src}
                alt={outfitImage.alt}
                width={outfitImage.width}
                height={outfitImage.height}
                loading="lazy"
                decoding="async"
              />
            </figure>,
          ];
        }
        // Named swatches with hex codes as real text (searchable, copyable).
        if (block.type === 'palette') {
          const list = (
            <ul key={i} className="hex-palette" aria-label={block.label || 'Color palette with hex codes'}>
              {block.colors.map((c) => (
                <li key={c.hex + c.name}>
                  <span className="hex-chip" style={{ background: c.hex }} aria-hidden="true" />
                  <span className="hex-name">{c.name}</span>
                  <code className="hex-code">{c.hex}</code>
                </li>
              ))}
            </ul>
          );
          // The saveable chart goes under the first palette only.
          if (!paletteImage || blocks.findIndex((b) => b.type === 'palette') !== i) return list;
          return [
            list,
            <figure key={`${i}-img`} className="palette-figure">
              <img
                src={paletteImage.src}
                alt={paletteImage.alt}
                width={paletteImage.width}
                height={paletteImage.height}
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                Save this chart for shopping or pin it for later.{' '}
                <a href={paletteImage.src} download>
                  Download the palette image (PNG)
                </a>
              </figcaption>
            </figure>,
          ];
        }
        // Two seasons side by side: hex codes as text, plus the saveable image.
        if (block.type === 'compare') {
          return (
            <div key={i}>
              <div className="compare-grid">
                {block.sides.map((s) => (
                  <div key={s.name}>
                    <h3>{s.name}</h3>
                    <ul className="hex-palette" aria-label={`${s.name} colors with hex codes`}>
                      {s.colors.map((c) => (
                        <li key={c.hex + c.name}>
                          <span className="hex-chip" style={{ background: c.hex }} aria-hidden="true" />
                          <span className="hex-name">{c.name}</span>
                          <code className="hex-code">{c.hex}</code>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {compareImage && (
                <figure className="palette-figure">
                  <img
                    src={compareImage.src}
                    alt={compareImage.alt}
                    width={compareImage.width}
                    height={compareImage.height}
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>
                    Save this comparison or pin it for later.{' '}
                    <a href={compareImage.src} download>
                      Download the comparison image (PNG)
                    </a>
                  </figcaption>
                </figure>
              )}
            </div>
          );
        }
        // Short question-and-answer pairs (also emitted as FAQPage JSON-LD).
        if (block.type === 'faq') {
          return (
            <div key={i} className="guide-faq">
              {block.items.map((f) => (
                <div key={f.q} className="guide-faq-item">
                  <h3>{f.q}</h3>
                  <p>{withLinks(f.a)}</p>
                </div>
              ))}
            </div>
          );
        }
        return null;
      })}
    </div>
  );
}
