'use client';

import { useEffect, useState } from 'react';
import Link from '@/components/Link';
import Icon from '@/components/Icon';
import { hexToRgb } from '@/lib/photo-engine';
import { SEASON_BLURBS, SEASON_METALS, SEASON_NAMES } from '@/lib/season-estimate';

// Free printable color palette: pick one of the 12 seasons and print (or
// save as PDF / PNG) a full-page palette or a wallet-size swatch card to
// carry when shopping. ?season=<slug>&format=wallet preselects.

const FAMILIES = [
  ['Spring', ['light-spring', 'warm-spring', 'bright-spring']],
  ['Summer', ['light-summer', 'cool-summer', 'soft-summer']],
  ['Autumn', ['soft-autumn', 'warm-autumn', 'deep-autumn']],
  ['Winter', ['deep-winter', 'cool-winter', 'bright-winter']],
];

const SITE = 'coloranalyzerquiz.com';

function ink(hex) {
  const [r, g, b] = hexToRgb(hex);
  return 0.299 * r + 0.587 * g + 0.114 * b > 150 ? '#1b1d2e' : '#ffffff';
}

// ---- PNG export (drawn on a canvas so it matches the print layout) ----
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrap(ctx, text, x, y, maxW, lh) {
  const words = text.split(' ');
  let line = '';
  for (const w of words) {
    const t = line ? `${line} ${w}` : w;
    if (ctx.measureText(t).width > maxW && line) {
      ctx.fillText(line, x, y);
      line = w;
      y += lh;
    } else line = t;
  }
  if (line) ctx.fillText(line, x, y);
  return y + lh;
}

function drawSwatch(ctx, x, y, w, h, [name, hex], small) {
  ctx.fillStyle = hex;
  roundRect(ctx, x, y, w, h, small ? 8 : 14);
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,.12)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = ink(hex);
  ctx.textAlign = 'left';
  ctx.font = `600 ${small ? 17 : 24}px system-ui, sans-serif`;
  ctx.fillText(name, x + (small ? 10 : 16), y + h - (small ? 30 : 44), w - 20);
  ctx.font = `${small ? 15 : 20}px ui-monospace, Menlo, monospace`;
  ctx.fillText(hex, x + (small ? 10 : 16), y + h - (small ? 10 : 16));
}

function drawPage(d) {
  const W = 1240;
  const H = 1754;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, W, H);
  const m = 80;
  ctx.fillStyle = '#5b4bdb';
  ctx.font = '700 26px system-ui, sans-serif';
  ctx.fillText('MY COLOR PALETTE', m, 110);
  ctx.fillStyle = '#1b1d2e';
  ctx.font = '800 76px system-ui, sans-serif';
  ctx.fillText(d.name, m, 196);
  ctx.fillStyle = '#4a4d63';
  ctx.font = '28px system-ui, sans-serif';
  let y = wrap(ctx, d.blurb, m, 248, W - m * 2, 38) + 10;
  const cols = 4;
  const gap = 20;
  const sw = (W - m * 2 - gap * (cols - 1)) / cols;
  const sh = 190;
  d.best.slice(0, 12).forEach((s, i) => drawSwatch(ctx, m + (i % cols) * (sw + gap), y + Math.floor(i / cols) * (sh + gap), sw, sh, s));
  y += Math.ceil(Math.min(12, d.best.length) / cols) * (sh + gap) + 30;
  for (const [title, list] of [
    ['Everyday neutrals', d.neutrals],
    ['Statement colors', d.statement],
  ]) {
    ctx.fillStyle = '#1b1d2e';
    ctx.font = '700 32px system-ui, sans-serif';
    ctx.fillText(title, m, y);
    y += 22;
    list.slice(0, 4).forEach((s, i) => drawSwatch(ctx, m + i * (sw + gap), y, sw, 140, s));
    y += 140 + 60;
  }
  ctx.fillStyle = '#1b1d2e';
  ctx.font = '700 28px system-ui, sans-serif';
  ctx.fillText('Best metals:', m, y);
  ctx.font = '28px system-ui, sans-serif';
  ctx.fillText(d.metals, m + 190, y);
  y += 50;
  ctx.font = '700 28px system-ui, sans-serif';
  ctx.fillText('Avoid near your face:', m, y);
  ctx.font = '28px system-ui, sans-serif';
  wrap(ctx, d.avoid, m + 310, y, W - m * 2 - 310, 38);
  ctx.fillStyle = '#8a8da3';
  ctx.font = '24px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(`Free palette from ${SITE}`, W - m, H - 60);
  return c;
}

function drawWallet(d) {
  // Two credit-card-size cards (85.6 x 54 mm) at about 300 dpi.
  const CW = 1012;
  const CH = 638;
  const gap = 40;
  const c = document.createElement('canvas');
  c.width = CW + 80;
  c.height = CH * 2 + gap + 80;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, c.width, c.height);
  const cards = [40, 40 + CH + gap];
  cards.forEach((top) => {
    ctx.strokeStyle = '#c9cbd8';
    ctx.setLineDash([10, 8]);
    ctx.lineWidth = 2;
    roundRect(ctx, 40, top, CW, CH, 30);
    ctx.stroke();
    ctx.setLineDash([]);
  });
  // Front
  let x = 76;
  let y = cards[0] + 70;
  ctx.fillStyle = '#1b1d2e';
  ctx.font = '800 46px system-ui, sans-serif';
  ctx.fillText(d.name, x, y);
  ctx.fillStyle = '#5b4bdb';
  ctx.font = '700 20px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('MY COLORS', 40 + CW - 36, y);
  ctx.textAlign = 'left';
  const cols = 6;
  const g = 12;
  const sw = (CW - 72 - g * (cols - 1)) / cols;
  const sh = 230;
  d.best.slice(0, 12).forEach((s, i) => drawSwatch(ctx, x + (i % cols) * (sw + g), y + 30 + Math.floor(i / cols) * (sh + g), sw, sh, s, true));
  // Back
  y = cards[1] + 60;
  ctx.fillStyle = '#1b1d2e';
  ctx.font = '700 26px system-ui, sans-serif';
  ctx.fillText('Neutrals', x, y);
  ctx.fillText('Statement', x + (CW - 72) / 2 + 8, y);
  const hw = (CW - 72 - 16) / 2;
  const qw = (hw - g * 3) / 4;
  d.neutrals.slice(0, 4).forEach((s, i) => drawSwatch(ctx, x + i * (qw + g), y + 16, qw, 200, s, true));
  d.statement.slice(0, 4).forEach((s, i) => drawSwatch(ctx, x + hw + 16 + i * (qw + g), y + 16, qw, 200, s, true));
  y += 270;
  ctx.fillStyle = '#1b1d2e';
  ctx.font = '700 24px system-ui, sans-serif';
  ctx.fillText('Metals:', x, y);
  ctx.font = '24px system-ui, sans-serif';
  ctx.fillText(d.metals, x + 100, y);
  y += 40;
  ctx.font = '700 24px system-ui, sans-serif';
  ctx.fillText('Avoid:', x, y);
  ctx.font = '24px system-ui, sans-serif';
  wrap(ctx, d.avoid, x + 90, y, CW - 72 - 90, 32);
  ctx.fillStyle = '#8a8da3';
  ctx.font = '20px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(SITE, 40 + CW - 36, cards[1] + CH - 30);
  return c;
}

function Sw({ items, size }) {
  return (
    <ul className={`ppc-sw ppc-sw-${size}`}>
      {items.map(([n, hex]) => (
        <li key={n + hex} style={{ background: hex, color: ink(hex) }}>
          <span>{n}</span>
          <code>{hex}</code>
        </li>
      ))}
    </ul>
  );
}

export default function PrintablePalette({ data = {} }) {
  const [season, setSeason] = useState('soft-autumn');
  const [format, setFormat] = useState('page');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search);
      const s = q.get('season');
      if (s && SEASON_NAMES[s]) setSeason(s);
      if (q.get('format') === 'wallet') setFormat('wallet');
    } catch {
      /* ignore */
    }
  }, []);

  function update(s, f) {
    setSeason(s);
    setFormat(f);
    setCopied(false);
    try {
      const u = new URL(window.location.href);
      u.searchParams.set('season', s);
      if (f === 'wallet') u.searchParams.set('format', 'wallet');
      else u.searchParams.delete('format');
      window.history.replaceState(null, '', u);
    } catch {
      /* ignore */
    }
  }

  const raw = data[season];
  const d = raw && {
    name: SEASON_NAMES[season],
    blurb: SEASON_BLURBS[season],
    metals: SEASON_METALS[season],
    ...raw,
  };

  function download() {
    if (!d) return;
    const c = format === 'wallet' ? drawWallet(d) : drawPage(d);
    c.toBlob((blob) => {
      if (!blob) return;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${season}-color-palette${format === 'wallet' ? '-card' : ''}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    }, 'image/png');
  }

  function copyAll() {
    if (!d) return;
    const lines = [
      `${d.name} color palette (${SITE})`,
      `Best colors: ${d.best.map(([n, h]) => `${n} ${h}`).join(', ')}`,
      `Neutrals: ${d.neutrals.map(([n, h]) => `${n} ${h}`).join(', ')}`,
      `Statement: ${d.statement.map(([n, h]) => `${n} ${h}`).join(', ')}`,
      `Metals: ${d.metals}`,
    ];
    navigator.clipboard?.writeText(lines.join('\n')).then(
      () => setCopied(true),
      () => setCopied(false)
    );
  }

  return (
    <section id="printable-palette" className="alt-bg ppc" aria-labelledby="ppcHeading">
      <div className="container">
        <div className="mcs-pick">
          <h2 id="ppcHeading">Pick your season and format</h2>
          <p>
            Not sure of your season? Take the <Link href="/12-season-color-quiz">12 season color quiz</Link> or the{' '}
            <Link href="/#quiz">photo color analysis</Link> first.
          </p>
          <div className="mcs-families">
            {FAMILIES.map(([fam, list]) => (
              <div key={fam} className="mcs-family" role="group" aria-label={fam}>
                <span className="mcs-fam">{fam}</span>
                {list.map((s) => (
                  <button key={s} type="button" className={`mcs-btn${season === s ? ' is-on' : ''}`} aria-pressed={season === s} onClick={() => update(s, format)}>
                    {SEASON_NAMES[s]}
                  </button>
                ))}
              </div>
            ))}
          </div>
          <div className="ppc-format" role="group" aria-label="Format">
            {[
              ['page', 'Full page (A4 / Letter)'],
              ['wallet', 'Wallet cards (credit card size)'],
            ].map(([f, label]) => (
              <button key={f} type="button" className={`tos-tool${format === f ? ' is-on' : ''}`} aria-pressed={format === f} onClick={() => update(season, f)}>
                {label}
              </button>
            ))}
          </div>
        </div>

        {d && (
          <>
            <div className="ppc-actions">
              <button type="button" className="btn btn-primary btn-sm" onClick={() => window.print()}>
                <Icon name="printer" size={16} /> Print or save as PDF
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={download}>
                Download PNG
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={copyAll}>
                <Icon name="copy" size={16} /> {copied ? 'Copied' : 'Copy hex codes'}
              </button>
            </div>

            {format === 'page' ? (
              <article className="ppc-print ppc-page" aria-label={`${d.name} printable color palette`}>
                <p className="ppc-kicker">My color palette</p>
                <h3>{d.name}</h3>
                <p className="ppc-blurb">{d.blurb}</p>
                <Sw items={d.best.slice(0, 12)} size="lg" />
                <div className="ppc-two">
                  <div>
                    <h4>Everyday neutrals</h4>
                    <Sw items={d.neutrals.slice(0, 4)} size="md" />
                  </div>
                  <div>
                    <h4>Statement colors</h4>
                    <Sw items={d.statement.slice(0, 4)} size="md" />
                  </div>
                </div>
                <p className="ppc-line">
                  <strong>Best metals:</strong> {d.metals}
                </p>
                <p className="ppc-line">
                  <strong>Avoid near your face:</strong> {d.avoid}
                </p>
                <p className="ppc-foot">Free palette from {SITE}</p>
              </article>
            ) : (
              <div className="ppc-print ppc-wallets" aria-label={`${d.name} wallet color cards`}>
                <article className="ppc-card">
                  <div className="ppc-card-head">
                    <h3>{d.name}</h3>
                    <span>My colors</span>
                  </div>
                  <Sw items={d.best.slice(0, 12)} size="sm" />
                </article>
                <article className="ppc-card ppc-card-back">
                  <div className="ppc-two">
                    <div>
                      <h4>Neutrals</h4>
                      <Sw items={d.neutrals.slice(0, 4)} size="sm" />
                    </div>
                    <div>
                      <h4>Statement</h4>
                      <Sw items={d.statement.slice(0, 4)} size="sm" />
                    </div>
                  </div>
                  <p className="ppc-line">
                    <strong>Metals:</strong> {d.metals}
                  </p>
                  <p className="ppc-line">
                    <strong>Avoid:</strong> {d.avoid}
                  </p>
                  <span className="ppc-site">{SITE}</span>
                </article>
                <p className="ppc-cut">Print at 100% scale, cut along the dashed lines and fold or glue back to back.</p>
              </div>
            )}

            <p className="ppc-more">
              Want makeup shades too? Get the <Link href={`/makeup-cheat-sheet?season=${season}`}>{d.name} makeup cheat sheet</Link>, or see the full{' '}
              <Link href={`/guides/${season}-color-palette`}>{d.name} palette guide</Link>.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
