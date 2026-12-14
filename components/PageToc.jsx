'use client';

import { useEffect, useState } from 'react';

// "On this page" list for long tool pages. Highlights the section that is
// currently in view; plain anchor links work without JavaScript.

export default function PageToc({ items, labelId }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items.map((it) => document.getElementById(it.id)).filter(Boolean);
    if (!els.length || typeof IntersectionObserver === 'undefined') return undefined;
    const seen = new Map();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target.id, e.isIntersecting ? e.boundingClientRect.top : null));
        // the first heading (in page order) that is inside the reading band
        const hit = items.find((it) => seen.get(it.id) != null);
        if (hit) setActive(hit.id);
      },
      { rootMargin: '-90px 0px -55% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav className="tp-toc" aria-labelledby={labelId}>
      <p id={labelId} className="tp-toc-title">On this page</p>
      <ol>
        {items.map((it) => (
          <li key={it.id}>
            <a href={`#${it.id}`} aria-current={active === it.id ? 'location' : undefined}>
              {it.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
