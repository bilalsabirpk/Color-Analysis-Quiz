'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import Icon from '@/components/Icon';
import { brush, canvasPoint, downloadCanvas, featherMask, growRegion, labImage, loadPhoto, recolor } from '@/lib/photo-engine';

// Shared "try on a color" studio for the lipstick and hair color try-on
// tools. The person adds a photo, taps the area to color (lips or hair),
// fixes the edges with a brush if needed, then tries shades. Everything
// runs in the browser; the photo is never uploaded.

const KINDS = {
  lips: {
    area: 'lips',
    tol: 13,
    lightWeight: 0.5,
    radius: 0.14,
    brushSize: 0.018,
    opacity: 0.75,
    tip: 'Tap the middle of your top lip, then your bottom lip. Use the brush to fix any edge.',
  },
  hair: {
    area: 'hair',
    tol: 17,
    lightWeight: 0.35,
    radius: Infinity,
    brushSize: 0.035,
    opacity: 0.7,
    tip: 'Tap your hair in two or three places (top, sides, ends). Use the brush to add missed strands or erase skin.',
  },
};

export default function TryOnStudio({ kind = 'lips', palettes, defaultPalette, heading, intro, downloadName = 'try-on.png' }) {
  const cfg = KINDS[kind];
  const uid = useId();
  const viewRef = useRef(null);
  const srcRef = useRef(null); // offscreen original canvas
  const baseRef = useRef(null); // original ImageData
  const labRef = useRef(null);
  const maskRef = useRef(null);
  const undoRef = useRef([]);
  const drawing = useRef(false);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  const [mode, setMode] = useState('tap');
  const [tol, setTol] = useState(cfg.tol);
  const [opacity, setOpacity] = useState(cfg.opacity);
  const [paletteKey, setPaletteKey] = useState(defaultPalette);
  const [color, setColor] = useState(palettes[defaultPalette].shades[0][1]);
  const [hasMask, setHasMask] = useState(false);
  const [compare, setCompare] = useState(false);
  const [busy, setBusy] = useState(false);

  const render = useCallback(() => {
    const view = viewRef.current;
    const base = baseRef.current;
    if (!view || !base) return;
    const ctx = view.getContext('2d');
    if (compare || !maskRef.current) {
      ctx.putImageData(base, 0, 0);
      return;
    }
    const soft = featherMask(maskRef.current, view.width, view.height, kind === 'lips' ? 1 : 2);
    ctx.putImageData(recolor(base, labRef.current, soft, view.width, view.height, color, { opacity }), 0, 0);
  }, [color, opacity, compare, kind]);

  useEffect(() => {
    render();
  }, [render, hasMask]);

  async function onFile(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setError('');
    setBusy(true);
    try {
      const src = await loadPhoto(file);
      srcRef.current = src;
      const view = viewRef.current;
      view.width = src.width;
      view.height = src.height;
      baseRef.current = src.getContext('2d').getImageData(0, 0, src.width, src.height);
      labRef.current = labImage(src);
      maskRef.current = new Uint8Array(src.width * src.height);
      undoRef.current = [];
      setHasMask(false);
      setMode('tap');
      setReady(true);
      requestAnimationFrame(render);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  function snapshot() {
    undoRef.current.push(new Uint8Array(maskRef.current));
    if (undoRef.current.length > 12) undoRef.current.shift();
  }

  function tapAt(p) {
    const view = viewRef.current;
    const radius = Number.isFinite(cfg.radius) ? cfg.radius * Math.max(view.width, view.height) : Infinity;
    const region = growRegion(labRef.current, view.width, view.height, p.x, p.y, { tol, radius, lightWeight: cfg.lightWeight });
    snapshot();
    const m = maskRef.current;
    for (let i = 0; i < m.length; i++) if (region[i]) m[i] = 255;
    setHasMask(true);
    render();
  }

  const frame = useRef(0);
  function paintAt(p) {
    const view = viewRef.current;
    brush(maskRef.current, view.width, view.height, p.x, p.y, cfg.brushSize * Math.max(view.width, view.height), mode === 'add' ? 1 : 0);
    setHasMask(true);
    // Redraw at most once per frame while dragging.
    if (!frame.current) {
      frame.current = requestAnimationFrame(() => {
        frame.current = 0;
        render();
      });
    }
  }

  function onDown(e) {
    if (!ready) return;
    const p = canvasPoint(e, viewRef.current);
    if (mode === 'tap') {
      tapAt(p);
      return;
    }
    snapshot();
    drawing.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    paintAt(p);
  }
  function onMove(e) {
    if (drawing.current) paintAt(canvasPoint(e, viewRef.current));
  }
  function onUp() {
    drawing.current = false;
  }

  function undo() {
    const prev = undoRef.current.pop();
    if (!prev) return;
    maskRef.current = prev;
    setHasMask(prev.some((v) => v));
    render();
  }

  function clearMask() {
    snapshot();
    maskRef.current = new Uint8Array(maskRef.current.length);
    setHasMask(false);
    render();
  }

  const shades = palettes[paletteKey].shades;

  return (
    <section className="st-tool tos" aria-labelledby={`${uid}-heading`}>
      <div className="container">
        <h2 id={`${uid}-heading`} className="visually-hidden">
          {heading}
        </h2>
        <div className="st-layout">
          <div className={`st-stage${ready ? ' has-photo' : ''}`}>
            <span className="st-badge">Photo</span>
            <input id={`${uid}-file`} type="file" accept="image/*" className="visually-hidden" onChange={onFile} />
            <input id={`${uid}-cam`} type="file" accept="image/*" capture="user" className="visually-hidden" onChange={onFile} />

            {!ready && (
              <div className="st-stage-empty">
                <div className="tos-empty-art" aria-hidden="true">
                  <Icon name={kind === 'lips' ? 'lipstick' : 'hair'} size={56} />
                  <div className="tos-empty-sw">
                    {shades.slice(0, 5).map(([, hex]) => (
                      <i key={hex} style={{ background: hex }} />
                    ))}
                  </div>
                </div>
                <div className="st-addcard">
                  <h3>{heading}</h3>
                  <p>{intro} Your photo never leaves your device.</p>
                  <div className="st-addbtns">
                    <label htmlFor={`${uid}-file`} className="btn btn-primary btn-sm st-upload">
                      <Icon name="upload" size={18} />
                      {busy ? 'Opening…' : 'Upload photo'}
                    </label>
                    <label htmlFor={`${uid}-cam`} className="btn btn-outline btn-sm st-upload st-camera">
                      <Icon name="camera" size={18} />
                      Take a selfie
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
              <div className="st-canvas-wrap tos-canvas-wrap">
                <canvas
                  ref={viewRef}
                  className={`tos-canvas mode-${mode}`}
                  onPointerDown={onDown}
                  onPointerMove={onMove}
                  onPointerUp={onUp}
                  onPointerLeave={onUp}
                  role="img"
                  aria-label={`Your photo with the ${cfg.area} colored in the selected shade`}
                />
              </div>
              {ready && (
                <>
                  <p className="tos-tip" aria-live="polite">
                    {hasMask ? 'Now pick a shade. Hold "Before" to compare.' : cfg.tip}
                  </p>
                  <div className="tos-bar" role="toolbar" aria-label="Selection tools">
                    {[
                      ['tap', 'tap', `Tap ${cfg.area}`],
                      ['add', 'brush', 'Brush'],
                      ['erase', 'cancel', 'Erase'],
                    ].map(([m, icon, label]) => (
                      <button
                        key={m}
                        type="button"
                        className={`tos-tool${mode === m ? ' is-on' : ''}`}
                        aria-pressed={mode === m}
                        onClick={() => setMode(m)}
                      >
                        <Icon name={icon} size={16} />
                        {label}
                      </button>
                    ))}
                    <button type="button" className="tos-tool" onClick={undo}>
                      Undo
                    </button>
                    <button type="button" className="tos-tool" onClick={clearMask}>
                      Clear
                    </button>
                    <button
                      type="button"
                      className="tos-tool"
                      onPointerDown={() => setCompare(true)}
                      onPointerUp={() => setCompare(false)}
                      onPointerLeave={() => setCompare(false)}
                      onKeyDown={(e) => (e.key === ' ' || e.key === 'Enter') && setCompare(true)}
                      onKeyUp={() => setCompare(false)}
                    >
                      Before
                    </button>
                    <label htmlFor={`${uid}-file`} className="tos-tool">
                      New photo
                    </label>
                  </div>
                  <div className="tos-sliders">
                    <label>
                      Area size
                      <input type="range" min="6" max="30" value={tol} onChange={(e) => setTol(Number(e.target.value))} />
                    </label>
                    <label>
                      Strength
                      <input type="range" min="20" max="100" value={Math.round(opacity * 100)} onChange={(e) => setOpacity(Number(e.target.value) / 100)} />
                    </label>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="st-side tos-side">
            <div className="st-side-head">
              <span>Shades</span>
              <span className="tos-current">
                <i style={{ background: color }} aria-hidden="true" />
                {color}
              </span>
            </div>
            <label className="tos-select">
              <span>Show shades for</span>
              <select value={paletteKey} onChange={(e) => setPaletteKey(e.target.value)}>
                {Object.entries(palettes).map(([k, p]) => (
                  <option key={k} value={k}>
                    {p.label}
                  </option>
                ))}
              </select>
            </label>
            <div className="tos-swatches" role="group" aria-label="Shades">
              {shades.map(([n, hex]) => (
                <button
                  key={`${n}${hex}`}
                  type="button"
                  className={`tos-sw${color === hex ? ' is-on' : ''}`}
                  aria-pressed={color === hex}
                  onClick={() => setColor(hex)}
                >
                  <i style={{ background: hex }} aria-hidden="true" />
                  <span>{n}</span>
                </button>
              ))}
            </div>
            <label className="tos-custom">
              <span>Or pick any color</span>
              <input type="color" value={color.toLowerCase()} onChange={(e) => setColor(e.target.value.toUpperCase())} />
            </label>
            <button type="button" className="btn btn-outline btn-sm tos-download" disabled={!ready || !hasMask} onClick={() => downloadCanvas(viewRef.current, downloadName)}>
              Download my photo
            </button>
            <p className="tos-note">A preview made in your browser, not a perfect match. Real products look different under different light.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
