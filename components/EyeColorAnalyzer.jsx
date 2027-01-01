'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from '@/components/Link';
import Icon from '@/components/Icon';
import { canvasPoint, labImage, loadPhoto, rgbToHex, labToRgb } from '@/lib/photo-engine';

// Eye color analyzer: tap the colored part of your eye (the iris) on a
// photo, or pick your eye color by hand. The tool averages a ring of iris
// pixels (skipping the dark pupil and bright reflections), names the eye
// color from its CIELAB lightness and hue, and shows the colors that make
// that eye color stand out. Cameras change eye color a lot, so the result
// is labelled as an estimate.

const EYES = {
  Blue: {
    hex: '#5B7FA8',
    text: 'Blue eyes have little pigment in the iris, so they look cool and change with the light around them.',
    pop: [['Copper', '#B87333'], ['Bronze', '#A97142'], ['Coral', '#F27E63'], ['Warm brown', '#6E4423'], ['Navy', '#1F3A5F'], ['Peach', '#F4B49A']],
    makeup: 'Bronze, copper and warm brown eyeshadow; brown or navy liner.',
    guide: ['/guides/best-colors-for-eye-color', 'Best colors for your eye color'],
  },
  Grey: {
    hex: '#8A9098',
    text: 'Grey eyes are cool and soft. They pick up the colors you wear, so they can look bluer or greener.',
    pop: [['Plum', '#6B2D5C'], ['Charcoal', '#36454F'], ['Silver', '#C0C0C0'], ['Smoky lavender', '#8C8193'], ['Navy', '#1F3A5F'], ['Rose', '#D47A95']],
    makeup: 'Smoky charcoal, plum and silver shadows; grey or black liner.',
    guide: ['/guides/best-colors-for-eye-color', 'Best colors for your eye color'],
  },
  Green: {
    hex: '#6B8E5A',
    text: 'Green eyes are one of the rarest eye colors. Red-purple shades sit opposite green on the color wheel and make it look greener.',
    pop: [['Plum', '#6B2D5C'], ['Burgundy', '#7B1E2B'], ['Mauve', '#A88AA6'], ['Copper', '#B87333'], ['Bronze', '#A97142'], ['Aubergine', '#4B2840']],
    makeup: 'Plum, burgundy, mauve and copper shadows; brown or plum liner.',
    guide: ['/guides/best-colors-for-eye-color', 'Best colors for your eye color'],
  },
  Hazel: {
    hex: '#8E7B45',
    text: 'Hazel eyes mix green, gold and brown, so they shift with what you wear and the light.',
    pop: [['Plum', '#6B2D5C'], ['Olive', '#708238'], ['Moss green', '#7E8C54'], ['Gold', '#C9A227'], ['Teal', '#2A7F7A'], ['Burgundy', '#7B1E2B']],
    makeup: 'Purple and plum bring out green flecks; gold and bronze bring out the brown.',
    guide: ['/guides/colors-that-make-hazel-eyes-pop', 'Colors that make hazel eyes pop'],
  },
  Amber: {
    hex: '#B07A2E',
    text: 'Amber eyes are a solid golden or copper color, without the green of hazel eyes.',
    pop: [['Purple', '#5B2A86'], ['Teal', '#2A7F7A'], ['Navy', '#1F3A5F'], ['Emerald', '#00704A'], ['Plum', '#6B2D5C'], ['Gold', '#C9A227']],
    makeup: 'Purple, teal and navy shadows contrast with the gold; gold liner on the lid.',
    guide: ['/guides/colors-that-make-brown-eyes-pop', 'Colors that make brown eyes pop'],
  },
  'Light brown': {
    hex: '#8B5E34',
    text: 'Light brown eyes are warm and often show gold or green flecks in daylight.',
    pop: [['Teal', '#2A7F7A'], ['Plum', '#6B2D5C'], ['Navy', '#1F3A5F'], ['Olive', '#708238'], ['Emerald', '#00704A'], ['Copper', '#B87333']],
    makeup: 'Teal, plum and navy contrast with warm brown; bronze looks soft and natural.',
    guide: ['/guides/colors-that-make-brown-eyes-pop', 'Colors that make brown eyes pop'],
  },
  Brown: {
    hex: '#5C3A21',
    text: 'Brown is the most common eye color. Almost any color works, so choose by your season.',
    pop: [['Cobalt', '#0047AB'], ['Purple', '#5B2A86'], ['Emerald', '#00704A'], ['Teal', '#2A7F7A'], ['Gold', '#C9A227'], ['Burgundy', '#7B1E2B']],
    makeup: 'Cobalt or navy liner, purple and emerald shadows, gold on the lid.',
    guide: ['/guides/colors-that-make-brown-eyes-pop', 'Colors that make brown eyes pop'],
  },
  'Dark brown': {
    hex: '#3A2418',
    text: 'Dark brown eyes look almost black in low light. Bright and metallic colors make them look deeper and clearer.',
    pop: [['Cobalt', '#0047AB'], ['Emerald', '#00704A'], ['Fuchsia', '#D6177E'], ['Gold', '#C9A227'], ['Silver', '#C0C0C0'], ['Royal purple', '#5B2A86']],
    makeup: 'Metallic gold or silver lids, cobalt or emerald liner.',
    guide: ['/guides/colors-that-make-brown-eyes-pop', 'Colors that make brown eyes pop'],
  },
};

function classify(L, a, b) {
  const C = Math.hypot(a, b);
  let h = (Math.atan2(b, a) * 180) / Math.PI;
  if (h < 0) h += 360;
  if (C < 7) return L >= 42 ? 'Grey' : 'Dark brown';
  if (h >= 180 && h < 300) return 'Blue';
  if (h >= 120 && h < 180) return 'Green';
  if (h >= 95 && h < 120) return 'Hazel';
  if (h >= 55 && h < 95) {
    if (C >= 28 && L >= 42) return 'Amber';
    return L >= 36 ? 'Light brown' : 'Brown';
  }
  if (L >= 38) return 'Light brown';
  return L >= 22 ? 'Brown' : 'Dark brown';
}

export default function EyeColorAnalyzer() {
  const uid = useId();
  const viewRef = useRef(null);
  const labRef = useRef(null);
  const resultRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  const [size, setSize] = useState(18);
  const [point, setPoint] = useState(null);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (result) resultRef.current?.focus();
  }, [result]);

  async function onFile(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setError('');
    try {
      const src = await loadPhoto(file);
      const v = viewRef.current;
      v.width = src.width;
      v.height = src.height;
      v.getContext('2d').drawImage(src, 0, 0);
      labRef.current = labImage(src);
      setPoint(null);
      setResult(null);
      setReady(true);
    } catch (err) {
      setError(err.message);
    }
  }

  function sample(p, r) {
    const v = viewRef.current;
    const lab = labRef.current;
    const { width: w, height: h } = v;
    const rad = Math.max(4, Math.round((r / 1000) * Math.max(w, h)));
    let L = 0;
    let A = 0;
    let B = 0;
    let n = 0;
    for (let y = p.y - rad; y <= p.y + rad; y++) {
      for (let x = p.x - rad; x <= p.x + rad; x++) {
        if (x < 0 || y < 0 || x >= w || y >= h) continue;
        const d = Math.hypot(x - p.x, y - p.y) / rad;
        if (d < 0.35 || d > 1) continue; // skip the pupil and outside the iris
        const i = (y * w + x) * 3;
        if (lab[i] > 82 || lab[i] < 6) continue; // skip reflections and deep shadow
        L += lab[i];
        A += lab[i + 1];
        B += lab[i + 2];
        n++;
      }
    }
    if (!n) {
      setResult({ unclear: true });
      return;
    }
    L /= n;
    A /= n;
    B /= n;
    const [rr, gg, bb] = labToRgb(L, A, B);
    setResult({ name: classify(L, A, B), hex: rgbToHex(rr, gg, bb), source: 'photo' });
  }

  function onTap(e) {
    if (!ready) return;
    const p = canvasPoint(e, viewRef.current);
    setPoint(p);
    sample(p, size);
  }

  const v = viewRef.current;
  const ringPx = v && point ? (Math.max(4, Math.round((size / 1000) * Math.max(v.width, v.height))) / v.width) * 100 : 0;
  const info = result && !result.unclear ? EYES[result.name] : null;

  return (
    <section className="st-tool eca" aria-labelledby={`${uid}-heading`}>
      <div className="container">
        <h2 id={`${uid}-heading`} className="visually-hidden">
          Find your eye color
        </h2>
        <div className="st-layout">
          <div className={`st-stage${ready ? ' has-photo' : ''}`}>
            <span className="st-badge">Photo</span>
            <input id={`${uid}-file`} type="file" accept="image/*" className="visually-hidden" onChange={onFile} />
            <input id={`${uid}-cam`} type="file" accept="image/*" capture="user" className="visually-hidden" onChange={onFile} />
            {!ready && (
              <div className="st-stage-empty">
                <div className="eca-art" aria-hidden="true">
                  <Icon name="eye" size={64} />
                </div>
                <div className="st-addcard">
                  <h3>Add a close-up of your eye</h3>
                  <p>Use daylight from a window, no filter, and look straight at the camera. Your photo never leaves your device.</p>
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
            )}
            <div className={`st-photo${ready ? '' : ' is-empty'}`}>
              <div className="st-canvas-wrap eca-wrap">
                <canvas ref={viewRef} onPointerDown={onTap} role="img" aria-label="Your photo. Tap the colored part of your eye." />
                {point && v && (
                  <span
                    className="eca-ring"
                    style={{ left: `${(point.x / v.width) * 100}%`, top: `${(point.y / v.height) * 100}%`, width: `${ringPx * 2}%` }}
                    aria-hidden="true"
                  />
                )}
              </div>
              {ready && (
                <>
                  <p className="tos-tip">Zoom in on your photo first if your eyes are small. Tap the center of your pupil so the ring covers the iris.</p>
                  <div className="tos-sliders">
                    <label>
                      Ring size
                      <input
                        type="range"
                        min="6"
                        max="60"
                        value={size}
                        onChange={(e) => {
                          const s = Number(e.target.value);
                          setSize(s);
                          if (point) sample(point, s);
                        }}
                      />
                    </label>
                    <label htmlFor={`${uid}-file`} className="tos-tool">
                      New photo
                    </label>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="st-side eca-side">
            <div className="st-side-head">
              <span>No photo? Pick your eye color</span>
            </div>
            <div className="eca-pick" role="group" aria-label="Eye colors">
              {Object.entries(EYES).map(([name, e]) => (
                <button
                  key={name}
                  type="button"
                  className={`tos-sw${result?.name === name ? ' is-on' : ''}`}
                  aria-pressed={result?.name === name}
                  onClick={() => setResult({ name, hex: e.hex, source: 'pick' })}
                >
                  <i style={{ background: e.hex }} aria-hidden="true" />
                  <span>{name}</span>
                </button>
              ))}
            </div>
            <ul className="eca-tips">
              <li>Use daylight from a window, not a lamp.</li>
              <li>Tap halfway between the pupil and the outer edge of the iris.</li>
              <li>Avoid the white glint; it is skipped automatically.</li>
            </ul>
            <p className="tos-note">
              See every shade side by side in the <Link href="/guides/eye-color-chart">eye color chart</Link>.
            </p>
          </div>
        </div>

        <div aria-live="polite">
          {result?.unclear && (
            <p className="tos-error" role="alert">
              That spot looks like a reflection or shadow. Tap the colored part of your eye, or make the ring smaller.
            </p>
          )}
          {info && (
            <div className="ut-result tf-result" tabIndex={-1} ref={resultRef} aria-labelledby={`${uid}-rt`}>
              <div className="ut-result-main">
                <p className="ut-kicker">{result.source === 'photo' ? 'Your eye color (estimate)' : 'Your eye color'}</p>
                <h3 id={`${uid}-rt`} className="eca-title">
                  <i style={{ background: result.hex }} aria-hidden="true" />
                  {result.name}
                  {result.source === 'photo' && <code>{result.hex}</code>}
                </h3>
                <p className="ut-tagline">{info.text}</p>
                <p className="ut-metal">
                  <strong>Colors that make {result.name.toLowerCase()} eyes pop:</strong>
                </p>
                <div className="tsq-swatches">
                  {info.pop.map(([n, hex]) => (
                    <span key={hex} className="tsq-sw">
                      <i style={{ background: hex }} aria-hidden="true" />
                      <span>{n}</span>
                    </span>
                  ))}
                </div>
              </div>
              <div className="ut-result-side">
                <p className="ut-metal">
                  <strong>Makeup:</strong> {info.makeup}
                </p>
                <p className="ut-note">
                  Eye color is one of three clues to your color season, with skin and hair. Check all three with the{' '}
                  <Link href="/#quiz">photo color analysis</Link>.
                </p>
                <div className="ut-cta tf-cta">
                  <Link href={info.guide[0]} className="btn btn-primary btn-sm">
                    {info.guide[1]} →
                  </Link>
                  <Link href="/eyeshadow-color-finder" className="btn btn-outline btn-sm">
                    Eyeshadow finder
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
        <p className="ut-disclaimer">Cameras and screens change eye colors. Treat a photo result as an estimate.</p>
      </div>
    </section>
  );
}
