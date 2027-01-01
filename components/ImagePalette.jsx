'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import Link from '@/components/Link';
import Icon from '@/components/Icon';
import { canvasPoint, downloadCanvas, extractPalette, hexToRgb, loadPhoto, rgbToLab, sampleColor } from '@/lib/photo-engine';
import { SEASON_NAMES } from '@/lib/season-estimate';

// Picture to palette: the main colors of any image as hex codes, worked out
// in the browser (k-means in Lab). Tapping the picture picks a single
// color. The palette is also matched to the closest of the 12 seasonal
// palettes, so people can see which season an outfit, room or mood board
// belongs to.

const MAX_PICKS = 6;

function deltaE(a, b) {
  return Math.sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2);
}

function matchSeasons(colors, seasonLabs) {
  if (!colors.length) return [];
  const total = colors.reduce((s, c) => s + c.share, 0) || 1;
  return Object.entries(seasonLabs)
    .map(([slug, labs]) => {
      let sum = 0;
      for (const c of colors) {
        let best = Infinity;
        for (const l of labs) best = Math.min(best, deltaE(c.lab, l));
        sum += best * (c.share / total);
      }
      return { slug, d: sum };
    })
    .sort((a, b) => a.d - b.d);
}

function textOn(hex) {
  const [r, g, b] = hexToRgb(hex);
  return 0.299 * r + 0.587 * g + 0.114 * b > 150 ? '#1b1d2e' : '#ffffff';
}

export default function ImagePalette({ seasonPalettes = {} }) {
  const uid = useId();
  const viewRef = useRef(null);
  const srcRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [count, setCount] = useState(6);
  const [colors, setColors] = useState([]);
  const [picks, setPicks] = useState([]);
  const [copied, setCopied] = useState('');
  const [drag, setDrag] = useState(false);

  const seasonLabs = useMemo(() => {
    const out = {};
    for (const [slug, list] of Object.entries(seasonPalettes)) out[slug] = list.map(([, hex]) => rgbToLab(...hexToRgb(hex)));
    return out;
  }, [seasonPalettes]);

  const matches = useMemo(() => matchSeasons(colors, seasonLabs).slice(0, 3), [colors, seasonLabs]);

  useEffect(() => {
    if (srcRef.current) setColors(extractPalette(srcRef.current, count));
  }, [count, ready]);

  async function openFile(file) {
    if (!file) return;
    setError('');
    setBusy(true);
    try {
      const src = await loadPhoto(file);
      srcRef.current = src;
      const view = viewRef.current;
      view.width = src.width;
      view.height = src.height;
      view.getContext('2d').drawImage(src, 0, 0);
      setPicks([]);
      setReady(false);
      requestAnimationFrame(() => setReady(true));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  function onFile(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    openFile(file);
  }

  function onPick(e) {
    if (!srcRef.current) return;
    const p = canvasPoint(e, viewRef.current);
    const c = sampleColor(srcRef.current, p.x, p.y);
    setPicks((list) => [c, ...list.filter((x) => x.hex !== c.hex)].slice(0, MAX_PICKS));
  }

  async function copy(text, key) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(''), 1400);
    } catch {
      setCopied('');
    }
  }

  function download() {
    const list = [...colors, ...picks];
    if (!list.length) return;
    const W = 1200;
    const H = 520;
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);
    const bw = W / list.length;
    list.forEach((col, i) => {
      ctx.fillStyle = col.hex;
      ctx.fillRect(i * bw, 0, Math.ceil(bw), H - 90);
      ctx.fillStyle = '#1b1d2e';
      ctx.font = '600 26px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(col.hex, i * bw + bw / 2, H - 40);
    });
    ctx.fillStyle = '#6b6f86';
    ctx.font = '16px system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('coloranalyzerquiz.com', W - 16, H - 10);
    downloadCanvas(c, 'color-palette.png');
  }

  const allHex = [...colors, ...picks].map((c) => c.hex).join(', ');

  return (
    <section className="st-tool ipx" aria-labelledby={`${uid}-heading`}>
      <div className="container">
        <h2 id={`${uid}-heading`} className="visually-hidden">
          Get a color palette from an image
        </h2>
        <div className="st-layout">
          <div
            className={`st-stage${ready ? ' has-photo' : ''}${drag ? ' is-drag' : ''}`}
            onDragOver={(e) => {
              e.preventDefault();
              setDrag(true);
            }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDrag(false);
              openFile(e.dataTransfer.files?.[0]);
            }}
          >
            <span className="st-badge">Image</span>
            <input id={`${uid}-file`} type="file" accept="image/*" className="visually-hidden" onChange={onFile} />
            {!ready && (
              <div className="st-stage-empty">
                <div className="ipx-art" aria-hidden="true">
                  <Icon name="image" size={52} />
                  <div className="ipx-art-bar">
                    {['#1F3A5F', '#5E8A86', '#D9BFA0', '#B5532A', '#F2E8D5'].map((c) => (
                      <i key={c} style={{ background: c }} />
                    ))}
                  </div>
                </div>
                <div className="st-addcard">
                  <h3>Add any image</h3>
                  <p>A photo, outfit, room, artwork or screenshot. Drop it here or choose a file. It never leaves your device.</p>
                  <div className="st-addbtns">
                    <label htmlFor={`${uid}-file`} className="btn btn-primary btn-sm st-upload">
                      <Icon name="upload" size={18} />
                      {busy ? 'Opening…' : 'Choose image'}
                    </label>
                  </div>
                  {error && (
                    <p className="tos-error" role="alert">
                      {error}
                    </p>
                  )}
                </div>
              </div>
            )}
            <div className={`st-photo${ready ? '' : ' is-empty'}`}>
              <div className="st-canvas-wrap ipx-wrap">
                <canvas ref={viewRef} onPointerDown={onPick} role="img" aria-label="Your image. Tap it to pick a single color." />
              </div>
              {ready && (
                <>
                  <p className="tos-tip">Tap the image to pick any single color.</p>
                  <div className="tos-sliders">
                    <label>
                      Colors
                      <input type="range" min="3" max="10" value={count} onChange={(e) => setCount(Number(e.target.value))} />
                      <output>{count}</output>
                    </label>
                    <label htmlFor={`${uid}-file`} className="tos-tool">
                      New image
                    </label>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="st-side ipx-side">
            <div className="st-side-head">
              <span>Palette</span>
              {colors.length > 0 && <span>{colors.length} colors</span>}
            </div>
            {!ready && <p className="ipx-empty">Your colors and hex codes will appear here.</p>}
            {colors.length > 0 && (
              <ul className="ipx-list" aria-label="Main colors of the image">
                {colors.map((c) => (
                  <li key={c.hex}>
                    <button
                      type="button"
                      className="ipx-chip"
                      style={{ background: c.hex, color: textOn(c.hex) }}
                      onClick={() => copy(c.hex, c.hex)}
                      aria-label={`Copy ${c.hex}`}
                    >
                      <span className="ipx-hex">{copied === c.hex ? 'Copied' : c.hex}</span>
                      <span className="ipx-meta">
                        RGB {c.rgb.join(', ')} · {Math.round(c.share * 100)}%
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {picks.length > 0 && (
              <>
                <p className="ipx-sub">Picked colors</p>
                <ul className="ipx-picks">
                  {picks.map((c) => (
                    <li key={c.hex}>
                      <button type="button" className="tos-sw" onClick={() => copy(c.hex, `p${c.hex}`)} aria-label={`Copy ${c.hex}`}>
                        <i style={{ background: c.hex }} aria-hidden="true" />
                        <span>{copied === `p${c.hex}` ? 'Copied' : c.hex}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {colors.length > 0 && (
              <div className="ipx-actions">
                <button type="button" className="btn btn-outline btn-sm" onClick={() => copy(allHex, 'all')}>
                  <Icon name="copy" size={16} />
                  {copied === 'all' ? 'Copied' : 'Copy all hex codes'}
                </button>
                <button type="button" className="btn btn-primary btn-sm" onClick={download}>
                  Download PNG
                </button>
              </div>
            )}
          </div>
        </div>

        <div aria-live="polite">
          {matches.length > 0 && (
            <div className="ut-result tf-result ipx-result">
              <div className="ut-result-main">
                <p className="ut-kicker">Closest seasonal palette</p>
                <h3>{SEASON_NAMES[matches[0].slug]}</h3>
                <p className="ut-tagline">
                  The colors in this image sit closest to the {SEASON_NAMES[matches[0].slug]} palette. Next closest:{' '}
                  {matches
                    .slice(1)
                    .map((m) => SEASON_NAMES[m.slug])
                    .join(' and ')}
                  .
                </p>
                <p className="ut-tip">
                  Handy for outfits and mood boards: if your own season is {SEASON_NAMES[matches[0].slug]}, these colors will work together on you.
                </p>
              </div>
              <div className="ut-result-side">
                <div className="ut-cta tf-cta">
                  <Link href={`/guides/${matches[0].slug}-color-palette`} className="btn btn-primary btn-sm">
                    {SEASON_NAMES[matches[0].slug]} palette →
                  </Link>
                  <Link href="/what-colors-look-good-on-me" className="btn btn-outline btn-sm">
                    What colors suit me?
                  </Link>
                </div>
                <p className="ut-note">
                  Want more colors that go with these? Try the <Link href="/color-harmony-generator">color harmony generator</Link> or the{' '}
                  <Link href="/color-palette-generator">palette generator</Link>.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
