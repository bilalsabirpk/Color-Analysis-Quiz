'use client';

import { useState } from 'react';
import Link from '@/components/Link';
import Icon from '@/components/Icon';

// Homepage "More free tools": category tabs over a compact 4-column grid.
// Every tool link stays in the HTML (others are only hidden), so search
// engines still see all of them.

const TABS = [
  { key: 'all', label: 'Popular' },
  { key: 'skin', label: 'Season & skin', groups: ['season', 'skin'] },
  { key: 'makeup', label: 'Makeup', groups: ['makeup'] },
  { key: 'style', label: 'Clothes, hair & colors', groups: ['style'] },
];

export default function HomeTools({ tools: list }) {
  // Newer tools go last, so "All tools" keeps the established ones on top.
  const tools = [...list.filter((t) => !t.added), ...list.filter((t) => t.added)];
  const [tab, setTab] = useState('all');
  const active = TABS.find((t) => t.key === tab);
  // "Popular" shows the first 16 (four full rows); the rest stay in the
  // HTML and appear under their category tab.
  const show = (t, i) => (tab === 'all' ? i < 16 : active.groups.includes(t.group));
  const count = (k) => (k === 'all' ? Math.min(16, tools.length) : tools.filter((t) => TABS.find((x) => x.key === k).groups.includes(t.group)).length);

  return (
    <div className="ht">
      <div className="ht-tabs" role="group" aria-label="Filter tools by category">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            className={`ht-tab${tab === t.key ? ' is-on' : ''}`}
            aria-pressed={tab === t.key}
            onClick={() => setTab(t.key)}
          >
            {t.label}
            <span>{count(t.key)}</span>
          </button>
        ))}
      </div>
      <ul className="ht-grid">
        {tools.map((t, i) => (
          <li key={t.href} hidden={!show(t, i) || undefined}>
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
          See all {tools.length + 1} free tools →
        </Link>
      </p>
    </div>
  );
}
