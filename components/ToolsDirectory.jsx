'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';

// /tools directory: category sidebar, search box and grouped tool rows.
// Every link is rendered on the server too, so search engines see all tools.
export default function ToolsDirectory({ groups }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(groups[0]?.key);

  const q = query.trim().toLowerCase();
  const shown = useMemo(
    () =>
      groups
        .map((g) => ({
          ...g,
          tools: q
            ? g.tools.filter((t) => `${t.title} ${t.short} ${t.words || ''}`.toLowerCase().includes(q))
            : g.tools,
        }))
        .filter((g) => g.tools.length),
    [groups, q]
  );
  const total = shown.reduce((n, g) => n + g.tools.length, 0);

  // Highlight the category whose section is on screen.
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const els = groups.map((g) => document.getElementById(`tg-${g.key}`)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id.slice(3));
      },
      { rootMargin: '-110px 0px -60% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [groups, shown.length]);

  return (
    <div className="td-layout">
      <aside className="td-side" aria-label="Tool categories">
        <p className="td-side-label">Categories</p>
        <ul>
          {groups.map((g) => {
            const count = (shown.find((s) => s.key === g.key)?.tools.length) ?? 0;
            return (
              <li key={g.key}>
                <a
                  href={`#tg-${g.key}`}
                  className={`td-cat${active === g.key ? ' is-active' : ''}${count ? '' : ' is-empty'}`}
                  aria-current={active === g.key ? 'true' : undefined}
                  onClick={() => setActive(g.key)}
                >
                  <Icon name={g.icon} size={17} />
                  <span className="td-cat-name">{g.label}</span>
                  <span className="td-count">{count}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </aside>

      <div className="td-main">
        <div className="td-search">
          <Icon name="search" size={18} />
          <label htmlFor="tool-search" className="visually-hidden">Search tools</label>
          <input
            id="tool-search"
            type="search"
            placeholder="Search: lipstick, hair, makeup…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
          />
          {query && (
            <button type="button" className="td-clear" onClick={() => setQuery('')} aria-label="Clear search">
              <Icon name="close" size={16} />
            </button>
          )}
        </div>
        <p className="visually-hidden" aria-live="polite">
          {q ? `${total} tool${total === 1 ? '' : 's'} found` : ''}
        </p>

        {shown.length === 0 && (
          <div className="td-empty">
            <p>No tool matches “{query}”.</p>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setQuery('')}>
              Show all tools
            </button>
          </div>
        )}

        {shown.map((g) => {
          const step = groups.findIndex((x) => x.key === g.key) + 1;
          return (
            <section key={g.key} id={`tg-${g.key}`} className={`td-group td-c-${g.key}`} aria-labelledby={`tgh-${g.key}`}>
              <div className="td-group-head">
                <span className="td-group-icon" aria-hidden="true"><Icon name={g.icon} size={24} /></span>
                <div>
                  <p className="td-step">Step {step}</p>
                  <h2 id={`tgh-${g.key}`}>{g.label}</h2>
                  <p>{g.intro}</p>
                </div>
              </div>
              <ul className="td-cards">
                {g.tools.map((t) => (
                  <li key={t.href}>
                    <Link href={t.href} className="td-card">
                      <span className="td-card-top">
                        <span className="td-card-icon" aria-hidden="true"><Icon name={t.icon} size={22} /></span>
                        <span className="td-card-text">
                          <strong>{t.title}</strong>
                          <small>{t.short}</small>
                        </span>
                      </span>
                      <span className="td-card-foot">
                        <span className={`td-tag${t.photo ? ' is-photo' : ''}`}>
                          <Icon name={t.photo ? 'camera' : 'check-circle'} size={14} />
                          {t.photo ? 'Needs a selfie' : 'No photo needed'}
                        </span>
                        <span className="td-open">Open tool <span aria-hidden="true">→</span></span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
