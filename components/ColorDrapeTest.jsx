'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { loadPhoto } from '@/lib/photo-engine';
import { NEIGHBOR, SEASON_BLURBS, SEASON_NAMES, seasonFromScores } from '@/lib/season-estimate';

// Virtual color drape test: the same photo is shown twice, each with a
// different colored "drape" under the chin, like a color analyst's fabric
// drapes. Six rounds compare warm vs cool, light vs deep and bright vs
// soft; the person picks the side that flatters them, and the answers
// point to one of the 12 seasons. The photo stays in the browser.

const ROUNDS = [
  { id: 'temp', title: 'Warm or cool?', a: ['Peach', '#F4B49A'], b: ['Cool pink', '#E59AAE'], score: { w: 1 } },
  { id: 'metal', title: 'Gold or silver?', a: ['Gold', '#D4AF37'], b: ['Silver', '#C0C4C8'], score: { w: 1 }, metallic: true },
  { id: 'white', title: 'Cream or pure white?', a: ['Cream', '#F3E5C8'], b: ['Pure white', '#FAFAFA'], score: { w: 0.5 } },
  { id: 'depth', title: 'Light or deep?', a: ['Light beige', '#E3D3C3'], b: ['Deep brown', '#4A3326'], score: { d: -1 } },
  { id: 'chroma', title: 'Bright or soft?', a: ['Clear red', '#E0313F'], b: ['Dusty rose', '#C99098'], score: { c: 1 } },
  { id: 'black', title: 'Black or soft grey?', a: ['Black', '#141414'], b: ['Soft grey', '#9A958E'], score: { c: 0.5, d: 0.5 } },
];

const MAX = { w: 2.5, d: 1.5, c: 1.5 };

function drawDrape(ctx, img, color, top, metallic) {
  const { width: w, height: h } = ctx.canvas;
  ctx.drawImage(img, 0, 0, w, h);
  const y = Math.round(h * top);
  ctx.save();
  ctx.beginPath();
  // A soft neckline: shoulders curve down from the sides, with a shallow V.
  ctx.moveTo(0, y + h * 0.04);
  ctx.quadraticCurveTo(w * 0.18, y - h * 0.01, w * 0.36, y);
  ctx.lineTo(w * 0.5, y + h * 0.07);
  ctx.lineTo(w * 0.64, y);
  ctx.quadraticCurveTo(w * 0.82, y - h * 0.01, w, y + h * 0.04);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.clip();
  // Fabric shading: a gentle highlight at the top and folds.
  const g = ctx.createLinearGradient(0, y, 0, h);
  g.addColorStop(0, metallic ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.12)');
  g.addColorStop(0.5, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(0,0,0,0.18)');
  ctx.fillStyle = g;
  ctx.fillRect(0, y - h * 0.02, w, h);
  ctx.globalAlpha = metallic ? 0.18 : 0.08;
  for (let i = 1; i < 6; i++) {
    const x = (w / 6) * i;
    const fold = ctx.createLinearGradient(x - w * 0.04, 0, x + w * 0.04, 0);
    fold.addColorStop(0, 'rgba(0,0,0,0)');
    fold.addColorStop(0.5, i % 2 ? 'rgba(0,0,0,1)' : 'rgba(255,255,255,1)');
    fold.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = fold;
    ctx.fillRect(x - w * 0.04, y, w * 0.08, h - y);
  }
  ctx.restore();
}

export default function ColorDrapeTest() {
  const uid = useId();
  const imgRef = useRef(null);
  const aRef = useRef(null);
  const bRef = useRef(null);
  const headRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  const [top, setTop] = useState(0.74);
  const [step, setStep] = useState(0);
  const [picks, setPicks] = useState({});
  const done = step >= ROUNDS.length;
  const round = ROUNDS[Math.min(step, ROUNDS.length - 1)];

  useEffect(() => {
    const img = imgRef.current;
    if (!ready || !img || done) return;
    for (const [ref, [, hex]] of [
      [aRef, round.a],
      [bRef, round.b],
    ]) {
      const c = ref.current;
      if (!c) continue;
      c.width = img.width;
      c.height = img.height;
      drawDrape(c.getContext('2d'), img, hex, top, round.metallic);
    }
  }, [ready, round, top, done]);

  async function onFile(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setError('');
    try {
      imgRef.current = await loadPhoto(file);
      setReady(true);
      setStep(0);
      setPicks({});
    } catch (err) {
      setError(err.message);
    }
  }

  function choose(v) {
    setPicks((p) => ({ ...p, [round.id]: v }));
    setStep((s) => s + 1);
    requestAnimationFrame(() => headRef.current?.focus());
  }

  let result = null;
  if (done) {
    const t = { w: 0, d: 0, c: 0 };
    for (const r of ROUNDS) {
      const v = picks[r.id] || 0; // +1 = A, -1 = B, 0 = same
      for (const k of Object.keys(r.score)) t[k] += r.score[k] * v;
    }
    const season = seasonFromScores(t.w / MAX.w, t.d / MAX.d, t.c / MAX.c);
    result = { season, alt: NEIGHBOR[season] };
  }

  return (
    <section className="st-tool cdt" aria-labelledby={`${uid}-heading`}>
      <div className="container">
        <h2 id={`${uid}-heading`} className="visually-hidden">
          Virtual color drape test
        </h2>
        <input id={`${uid}-file`} type="file" accept="image/*" className="visually-hidden" onChange={onFile} />
        <input id={`${uid}-cam`} type="file" accept="image/*" capture="user" className="visually-hidden" onChange={onFile} />

        {!ready && (
          <div className="st-stage cdt-empty">
            <span className="st-badge">Photo</span>
            <div className="st-stage-empty">
              <div className="cdt-art" aria-hidden="true">
                {['#F4B49A', '#E59AAE', '#D4AF37', '#C0C4C8'].map((c) => (
                  <i key={c} style={{ background: c }} />
                ))}
              </div>
              <div className="st-addcard">
                <h3>Add a front-facing selfie</h3>
                <p>
                  Use daylight, no makeup, hair off your face, and include your neck and shoulders. Your photo never leaves your
                  device.
                </p>
                <div className="st-addbtns">
                  <label htmlFor={`${uid}-file`} className="btn btn-primary btn-sm st-upload">
                    <Icon name="upload" size={18} />
                    Upload photo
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
          </div>
        )}

        {ready && !done && (
          <div className="cdt-round">
            <div className="cdt-head">
              <p className="cdt-count">
                Round {step + 1} of {ROUNDS.length}
              </p>
              <h3 tabIndex={-1} ref={headRef}>
                {round.title}
              </h3>
              <p className="cdt-help">
                Look at your face, not the color. Pick the side where your skin looks smoother, your eyes brighter and shadows
                softer.
              </p>
            </div>
            <div className="cdt-pair">
              {[
                [aRef, round.a, 'A'],
                [bRef, round.b, 'B'],
              ].map(([ref, [name, hex], side]) => (
                <figure key={side} className="cdt-fig">
                  <canvas ref={ref} role="img" aria-label={`Your photo with a ${name} drape`} />
                  <figcaption>
                    <i style={{ background: hex }} aria-hidden="true" />
                    {side}: {name}
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="cdt-choose" role="group" aria-label="Which looks better?">
              <button type="button" className="btn btn-primary btn-sm" onClick={() => choose(1)}>
                A looks better
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => choose(0)}>
                About the same
              </button>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => choose(-1)}>
                B looks better
              </button>
            </div>
            <div className="cdt-tools">
              <label>
                Drape height
                <input type="range" min="45" max="92" value={Math.round(top * 100)} onChange={(e) => setTop(Number(e.target.value) / 100)} />
              </label>
              {step > 0 && (
                <button type="button" className="tos-tool" onClick={() => setStep((s) => s - 1)}>
                  Back
                </button>
              )}
              <label htmlFor={`${uid}-file`} className="tos-tool">
                New photo
              </label>
            </div>
          </div>
        )}

        {result && (
          <div className="ut-result tf-result cdt-result" aria-labelledby={`${uid}-rt`}>
            <div className="ut-result-main">
              <p className="ut-kicker">Your drape test result</p>
              <h3 id={`${uid}-rt`} tabIndex={-1} ref={headRef}>
                {SEASON_NAMES[result.season]}
              </h3>
              <p className="ut-tagline">{SEASON_BLURBS[result.season]}</p>
              <p className="ut-tip">
                Close second: <strong>{SEASON_NAMES[result.alt]}</strong>. Drapes on a screen are a guide: the colors of your
                photo depend on the light and the camera.
              </p>
            </div>
            <div className="ut-result-side">
              <div className="ut-cta tf-cta">
                <Link href={`/guides/${result.season}-color-palette`} className="btn btn-primary btn-sm">
                  {SEASON_NAMES[result.season]} palette →
                </Link>
                <Link href={`/makeup-cheat-sheet?season=${result.season}`} className="btn btn-outline btn-sm">
                  Makeup cheat sheet
                </Link>
                <button
                  type="button"
                  className="ut-reset"
                  onClick={() => {
                    setStep(0);
                    setPicks({});
                  }}
                >
                  Do the drapes again
                </button>
              </div>
              <p className="ut-note">
                Want to try it with real fabric? Follow the <Link href="/guides/drape-test-at-home">drape test at home</Link> guide.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
