'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';

// /tools directory. One search box and a row of filters on top; with no
// search or filter it also shows a 3-step "where to start" path and
// "What do you want to do?" goals, then every tool as a card. All links
// are rendered on the server too, so search engines see every tool.

const FILTERS = [
  { key: 'all', label: 'All tools' },
  { key: 'nophoto', label: 'No photo needed' },
  { key: 'season', label: 'Season' },
  { key: 'skin', label: 'Skin & undertone' },
  { key: 'makeup', label: 'Makeup' },
  { key: 'style', label: 'Clothes, hair & colors' },
];

export default function ToolsDirectory({ tools, path, goals }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const q = query.trim().toLowerCase();
  const browsing = !q && filter === 'all';

  const shown = useMemo(
    () =>
      tools.filter((t) => {
        if (filter === 'nophoto' && t.photo) return false;
        if (filter !== 'all' && filter !== 'nophoto' && t.group !== filter) return false;
        if (q && !`${t.title} ${t.short} ${t.words}`.toLowerCase().includes(q)) return false;
        return true;
      }),
    [tools, filter, q]
  );

  const byHref = Object.fromEntries(tools.map((t) => [t.href, t]));

  return (
    <div className="tx">
      <div className="tx-searchbar">
        <div className="tx-search">
          <Icon name="search" size={20} />
          <label htmlFor="tool-search" className="visually-hidden">
            Search tools
          </label>
          <input
            id="tool-search"
            type="search"
            placeholder="Search: lipstick, hair, undertone…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
          />
          {query && (
            <button type="button" className="tx-clear" onClick={() => setQuery('')} aria-label="Clear search">
              <Icon name="close" size={16} />
            </button>
          )}
        </div>
        <div className="tx-filters" role="group" aria-label="Filter tools">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              className={`tx-chip${filter === f.key ? ' is-on' : ''}`}
              aria-pressed={filter === f.key}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {browsing && (
        <>
          <section className="tx-block" aria-labelledby="tx-path">
            <h2 id="tx-path">Not sure where to start?</h2>
            <p className="tx-sub">Three steps. Each one makes the next tools more accurate.</p>
            <ol className="tx-path">
              {path.map((s, i) => (
                <li key={s.title} className="tx-step">
                  <span className="tx-step-num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <div className="tx-step-links">
                    {s.links.map((l, j) => (
                      <Link key={l.href} href={l.href} className={`btn btn-sm ${j === 0 ? 'btn-primary' : 'btn-outline'}`}>
                        {l.label}
                      </Link>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="tx-block" aria-labelledby="tx-goals">
            <h2 id="tx-goals">What do you want to do?</h2>
            <p className="tx-sub">Pick a goal and open the tool that fits.</p>
            <ul className="tx-goals">
              {goals.map((g) => (
                <li key={g.title} className="tx-goal">
                  <span className="tx-goal-icon" aria-hidden="true">
                    <Icon name={g.icon} size={24} />
                  </span>
                  <h3>{g.title}</h3>
                  <ul>
                    {g.tools.map((href) => {
                      const t = byHref[href];
                      if (!t) return null;
                      return (
                        <li key={href}>
                          <Link href={href}>
                            <span>{t.title}</span>
                            <Icon name="chevron" size={16} />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}

      <section className="tx-block" aria-labelledby="tx-all">
        <div className="tx-all-head">
          <h2 id="tx-all">{browsing ? `All ${tools.length} tools` : 'Matching tools'}</h2>
          <p className="tx-count" aria-live="polite">
            {browsing ? 'Free, no sign-up' : `${shown.length} tool${shown.length === 1 ? '' : 's'} found`}
          </p>
        </div>

        {shown.length === 0 ? (
          <div className="tx-empty">
            <p>No tool matches “{query}”.</p>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                setQuery('');
                setFilter('all');
              }}
            >
              Show all tools
            </button>
          </div>
        ) : (
          <ul className="tx-cards">
            {shown.map((t) => (
              <li key={t.href}>
                <Link href={t.href} className="tx-card">
                  <span className="tx-cover" aria-hidden="true">
                    {t.swatches.map((c) => (
                      <i key={c} style={{ background: c }} />
                    ))}
                    <span className="tx-card-icon">
                      <Icon name={t.icon} size={24} />
                    </span>
                  </span>
                  <span className="tx-card-body">
                    <span className="tx-card-group">{t.groupLabel}</span>
                    <strong>{t.title}</strong>
                    <small>{t.short}</small>
                    <span className="tx-card-foot">
                      <span className={`tx-tag${t.photo ? ' is-photo' : ''}`}>
                        <Icon name={t.photo ? 'camera' : 'check-circle'} size={14} />
                        {t.photo ? 'Uses a selfie' : 'No photo needed'}
                      </span>
                      <span className="tx-open">
                        Open <span aria-hidden="true">→</span>
                      </span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
