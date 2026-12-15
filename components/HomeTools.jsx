'use client';

import { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';

// Homepage "More free tools": category tabs over a compact 4-column grid.
// Every tool link stays in the HTML (others are only hidden), so search
// engines still see all of them.

const TABS = [
  { key: 'all', label: 'All tools' },
  { key: 'skin', label: 'Season & skin', groups: ['season', 'skin'] },
  { key: 'makeup', label: 'Makeup', groups: ['makeup'] },
  { key: 'style', label: 'Clothes, hair & colors', groups: ['style'] },
];

export default function HomeTools({ tools }) {
  const [tab, setTab] = useState('all');
  const active = TABS.find((t) => t.key === tab);
  const show = (t) => tab === 'all' || active.groups.includes(t.group);
  const count = (k) => (k === 'all' ? tools.length : tools.filter((t) => TABS.find((x) => x.key === k).groups.includes(t.group)).length);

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
        {tools.map((t) => (
          <li key={t.href} hidden={!show(t) || undefined}>
            <Link href={t.href} className={`ht-card tc-${t.accent || 'purple'}`}>
              <span className="ht-top">
                <span className="tc-icon" aria-hidden="true">
                  <Icon name={t.icon} size={22} />
                </span>
                <span className="ht-go" aria-hidden="true">
                  <Icon name="chevron" size={18} />
                </span>
              </span>
              <span className="ht-title">{t.title}</span>
              <span className="ht-desc">{t.short}</span>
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
