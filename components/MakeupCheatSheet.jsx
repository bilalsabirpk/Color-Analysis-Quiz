'use client';

import { useEffect, useState } from 'react';
import Link from '@/components/Link';
import Icon from '@/components/Icon';
import { BLUSH, EYESHADOW, HAIR, LIPSTICK } from '@/lib/shade-data';
import { SEASON_BLURBS, SEASON_METALS, SEASON_NAMES } from '@/lib/season-estimate';

// Makeup cheat sheet: pick one of the 12 seasons and get one printable page
// with the season's best colors, lipstick, blush, eyeshadow, eyeliner, hair
// colors and jewelry metal, all with hex codes. ?season=<slug> preselects a
// season (the 12-season quiz links here with its result).

const FAMILIES = [
  ['Spring', ['light-spring', 'warm-spring', 'bright-spring']],
  ['Summer', ['light-summer', 'cool-summer', 'soft-summer']],
  ['Autumn', ['soft-autumn', 'warm-autumn', 'deep-autumn']],
  ['Winter', ['deep-winter', 'cool-winter', 'bright-winter']],
];

function Swatches({ items }) {
  return (
    <ul className="mcs-sw">
      {items.map(([n, hex]) => (
        <li key={`${n}${hex}`}>
          <i style={{ background: hex }} aria-hidden="true" />
          <span>
            {n}
            <code>{hex}</code>
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function MakeupCheatSheet({ palettes = {} }) {
  const [season, setSeason] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const s = new URLSearchParams(window.location.search).get('season');
      if (s && SEASON_NAMES[s]) setSeason(s);
    } catch {
      /* ignore */
    }
  }, []);

  function pick(s) {
    setSeason(s);
    setCopied(false);
    try {
      const u = new URL(window.location.href);
      u.searchParams.set('season', s);
      window.history.replaceState(null, '', u);
    } catch {
      /* ignore */
    }
  }

  const name = season ? SEASON_NAMES[season] : '';
  const lip = season ? LIPSTICK[season] : null;
  const blush = season ? BLUSH[season] : null;
  const eye = season ? EYESHADOW[season] : null;
  const hair = season ? HAIR[season] : null;
  const colors = season ? palettes[season] || [] : [];

  function copyAll() {
    const lines = [
      `${name} makeup cheat sheet (coloranalyzerquiz.com)`,
      `Best colors: ${colors.map(([n, h]) => `${n} ${h}`).join(', ')}`,
      `Lipstick: ${[...lip.nude, ...lip.everyday, ...lip.bold].map(([n, h]) => `${n} ${h}`).join(', ')}`,
      `Blush: ${blush.shades.map(([n, h]) => `${n} ${h}`).join(', ')}`,
      `Eyeshadow: ${[...eye.neutrals, ...eye.accents].map(([n, h]) => `${n} ${h}`).join(', ')}`,
      `Eyeliner: ${eye.liner}`,
      `Hair: ${hair.shades.map(([n, h]) => `${n} ${h}`).join(', ')}`,
      `Metals: ${SEASON_METALS[season]}`,
    ];
    navigator.clipboard?.writeText(lines.join('\n')).then(
      () => setCopied(true),
      () => setCopied(false)
    );
  }

  return (
    <section id="cheat-sheet" className="alt-bg" aria-labelledby="mcsHeading">
      <div className="container">
        <div className="mcs-pick">
          <h2 id="mcsHeading">Pick your color season</h2>
          <p>
            Not sure? Take the <Link href="/12-season-color-quiz">12 season color quiz</Link> or the{' '}
            <Link href="/#quiz">photo color analysis</Link> first.
          </p>
          <div className="mcs-families">
            {FAMILIES.map(([fam, list]) => (
              <div key={fam} className="mcs-family" role="group" aria-label={fam}>
                <span className="mcs-fam">{fam}</span>
                {list.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={`mcs-btn${season === s ? ' is-on' : ''}`}
                    aria-pressed={season === s}
                    onClick={() => pick(s)}
                  >
                    {SEASON_NAMES[s]}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div aria-live="polite">
          {season && lip && (
            <article className="mcs-sheet" aria-labelledby="mcsSheetTitle">
              <div className="mcs-head">
                <div>
                  <p className="mcs-kicker">Makeup cheat sheet</p>
                  <h3 id="mcsSheetTitle">{name}</h3>
                  <p className="mcs-blurb">{SEASON_BLURBS[season]}</p>
                </div>
                <div className="mcs-actions">
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => window.print()}>
                    <Icon name="printer" size={16} /> Print or save as PDF
                  </button>
                  <button type="button" className="btn btn-outline btn-sm" onClick={copyAll}>
                    <Icon name="copy" size={16} /> {copied ? 'Copied' : 'Copy hex codes'}
                  </button>
                </div>
              </div>

              {colors.length > 0 && (
                <div className="mcs-block mcs-wide">
                  <h4>Best colors to wear</h4>
                  <Swatches items={colors} />
                </div>
              )}

              <div className="mcs-grid">
                <div className="mcs-block">
                  <h4>Lipstick</h4>
                  <p className="mcs-sub">Nude</p>
                  <Swatches items={lip.nude} />
                  <p className="mcs-sub">Everyday</p>
                  <Swatches items={lip.everyday} />
                  <p className="mcs-sub">Bold</p>
                  <Swatches items={lip.bold} />
                  <p className="mcs-note">{lip.finish}</p>
                </div>
                <div className="mcs-block">
                  <h4>Blush</h4>
                  <Swatches items={blush.shades} />
                  <p className="mcs-note">{blush.finish}</p>
                  <h4>Eyeshadow</h4>
                  <p className="mcs-sub">Neutrals</p>
                  <Swatches items={eye.neutrals} />
                  <p className="mcs-sub">Accents</p>
                  <Swatches items={eye.accents} />
                  <p className="mcs-note">
                    <strong>Eyeliner:</strong> {eye.liner}
                  </p>
                </div>
                <div className="mcs-block">
                  <h4>Hair colors</h4>
                  <Swatches items={hair.shades} />
                  <h4>Jewelry metals</h4>
                  <p className="mcs-note">{SEASON_METALS[season]}</p>
                  <h4>Skip these</h4>
                  <ul className="mcs-avoid">
                    <li>
                      <strong>Lips:</strong> {lip.avoid}
                    </li>
                    <li>
                      <strong>Blush:</strong> {blush.avoid}
                    </li>
                    <li>
                      <strong>Hair:</strong> {hair.avoid}
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mcs-foot">
                <span>Hex codes are reference swatches to compare products against.</span>
                <span>coloranalyzerquiz.com</span>
              </div>
              <p className="mcs-more">
                More on this season: <Link href={`/guides/${season}-color-palette`}>{name} color palette</Link>
                {' · '}
                <Link href="/makeup-color-palettes">makeup color palettes for all 12 seasons</Link>
              </p>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
