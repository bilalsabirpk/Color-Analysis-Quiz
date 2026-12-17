// In-browser photo helpers shared by the try-on tools (lipstick, hair
// color, color drape, eye color). Nothing is uploaded: the photo is drawn
// on a canvas and every calculation runs on its pixels.

export const MAX_SIDE = 900;

// Load an image file into an offscreen canvas no larger than MAX_SIDE.
export function loadPhoto(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      reject(new Error('Please choose an image file (JPG, PNG or WebP).'));
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(img.naturalWidth * scale));
      c.height = Math.max(1, Math.round(img.naturalHeight * scale));
      const ctx = c.getContext('2d', { willReadFrequently: true });
      // Flatten transparent PNGs onto white so empty pixels are not black.
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('That image could not be opened. Try a JPG or PNG photo.'));
    };
    img.src = url;
  });
}

// ---- sRGB <-> CIELAB (D65) ----
const toLin = (v) => {
  v /= 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};
const fromLin = (v) => {
  const s = v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
  return Math.max(0, Math.min(255, Math.round(s * 255)));
};
const f = (t) => (t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116);
const fi = (t) => (t ** 3 > 216 / 24389 ? t ** 3 : (116 * t - 16) / (24389 / 27));

export function rgbToLab(r, g, b) {
  const R = toLin(r);
  const G = toLin(g);
  const B = toLin(b);
  const X = (R * 0.4124 + G * 0.3576 + B * 0.1805) / 0.95047;
  const Y = R * 0.2126 + G * 0.7152 + B * 0.0722;
  const Z = (R * 0.0193 + G * 0.1192 + B * 0.9505) / 1.08883;
  const fx = f(X);
  const fy = f(Y);
  const fz = f(Z);
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}

export function labToRgb(L, a, b) {
  const fy = (L + 16) / 116;
  const fx = fy + a / 500;
  const fz = fy - b / 200;
  const X = fi(fx) * 0.95047;
  const Y = fi(fy);
  const Z = fi(fz) * 1.08883;
  const R = X * 3.2406 - Y * 1.5372 - Z * 0.4986;
  const G = -X * 0.9689 + Y * 1.8758 + Z * 0.0415;
  const B = X * 0.0557 - Y * 0.204 + Z * 1.057;
  return [fromLin(R), fromLin(G), fromLin(B)];
}

export function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgbToHex(r, g, b) {
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`.toUpperCase();
}

// Lab values for every pixel of a canvas (Float32Array, 3 per pixel).
export function labImage(canvas) {
  const { width: w, height: h } = canvas;
  const d = canvas.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data;
  const lab = new Float32Array(w * h * 3);
  for (let i = 0, p = 0; i < d.length; i += 4, p += 3) {
    const [L, A, B] = rgbToLab(d[i], d[i + 1], d[i + 2]);
    lab[p] = L;
    lab[p + 1] = A;
    lab[p + 2] = B;
  }
  return lab;
}

// Grow a region from a tapped point: neighbours join while their color is
// within `tol` (Lab distance) of the seed color, inside a circle of
// `radius` pixels around the tap. Returns a Uint8Array mask (0/255).
export function growRegion(lab, w, h, sx, sy, { tol = 14, radius = Infinity, lightWeight = 0.6 } = {}) {
  const mask = new Uint8Array(w * h);
  // Seed color: average of a small patch around the tap.
  let sL = 0;
  let sA = 0;
  let sB = 0;
  let n = 0;
  for (let y = sy - 2; y <= sy + 2; y++) {
    for (let x = sx - 2; x <= sx + 2; x++) {
      if (x < 0 || y < 0 || x >= w || y >= h) continue;
      const p = (y * w + x) * 3;
      sL += lab[p];
      sA += lab[p + 1];
      sB += lab[p + 2];
      n++;
    }
  }
  sL /= n;
  sA /= n;
  sB /= n;
  const r2 = radius * radius;
  const stack = [sy * w + sx];
  mask[sy * w + sx] = 255;
  while (stack.length) {
    const i = stack.pop();
    const x = i % w;
    const y = (i - x) / w;
    const nb = [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, y > 0 ? i - w : -1, y < h - 1 ? i + w : -1];
    for (const j of nb) {
      if (j < 0 || mask[j]) continue;
      const jx = j % w;
      const jy = (j - jx) / w;
      if ((jx - sx) ** 2 + (jy - sy) ** 2 > r2) continue;
      const p = j * 3;
      // Lightness counts less than hue, so shadows and highlights on the
      // same surface still join the region.
      const dist = Math.hypot((lab[p] - sL) * lightWeight, lab[p + 1] - sA, lab[p + 2] - sB);
      if (dist <= tol) {
        mask[j] = 255;
        stack.push(j);
      }
    }
  }
  return closeMask(mask, w, h);
}

// Fill pin-holes (one dilate + one erode pass).
function closeMask(mask, w, h) {
  const grow = (src, on) => {
    const out = new Uint8Array(src);
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const i = y * w + x;
        const any = src[i - 1] || src[i + 1] || src[i - w] || src[i + w];
        const all = src[i - 1] && src[i + 1] && src[i - w] && src[i + w];
        if (on && !src[i] && any) out[i] = 255;
        if (!on && src[i] && !all) out[i] = 0;
      }
    }
    return out;
  };
  return grow(grow(mask, true), false);
}

// Paint (value 255) or erase (0) a soft round brush into the mask.
export function brush(mask, w, h, cx, cy, r, value) {
  const x0 = Math.max(0, Math.floor(cx - r));
  const x1 = Math.min(w - 1, Math.ceil(cx + r));
  const y0 = Math.max(0, Math.floor(cy - r));
  const y1 = Math.min(h - 1, Math.ceil(cy + r));
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const d = Math.hypot(x - cx, y - cy);
      if (d > r) continue;
      const i = y * w + x;
      const k = Math.min(1, (r - d) / (r * 0.35));
      mask[i] = value ? Math.max(mask[i], Math.round(255 * k)) : Math.min(mask[i], Math.round(255 * (1 - k)));
    }
  }
}

// Soften mask edges with a small box blur so the color fades in.
export function featherMask(mask, w, h, r = 2) {
  const tmp = new Float32Array(w * h);
  const out = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    let acc = 0;
    for (let x = -r; x < w + r; x++) {
      const add = x + r < w && x + r >= 0 ? mask[y * w + x + r] : 0;
      const sub = x - r - 1 >= 0 && x - r - 1 < w ? mask[y * w + x - r - 1] : 0;
      acc += add - sub;
      if (x >= 0 && x < w) tmp[y * w + x] = acc / (2 * r + 1);
    }
  }
  for (let x = 0; x < w; x++) {
    let acc = 0;
    for (let y = -r; y < h + r; y++) {
      const add = y + r < h && y + r >= 0 ? tmp[(y + r) * w + x] : 0;
      const sub = y - r - 1 >= 0 && y - r - 1 < h ? tmp[(y - r - 1) * w + x] : 0;
      acc += add - sub;
      if (y >= 0 && y < h) out[y * w + x] = Math.round(acc / (2 * r + 1));
    }
  }
  return out;
}

// Recolor the masked pixels to `hex`, keeping the photo's own light and
// shadow: each pixel keeps its lightness difference from the region's
// average, and takes the target's color (a*, b*).
export function recolor(base, lab, mask, w, h, hex, { opacity = 0.8, keepShade = 0.85 } = {}) {
  const out = new ImageData(new Uint8ClampedArray(base.data), w, h);
  const d = out.data;
  const [tr, tg, tb] = hexToRgb(hex);
  const [TL, TA, TB] = rgbToLab(tr, tg, tb);
  let mean = 0;
  let n = 0;
  for (let i = 0; i < w * h; i++) {
    if (mask[i] > 127) {
      mean += lab[i * 3];
      n++;
    }
  }
  if (!n) return out;
  mean /= n;
  for (let i = 0; i < w * h; i++) {
    const m = mask[i];
    if (!m) continue;
    const p = i * 3;
    const L = Math.max(0, Math.min(100, TL + (lab[p] - mean) * keepShade));
    const [r, g, b] = labToRgb(L, TA, TB);
    const a = (m / 255) * opacity;
    const q = i * 4;
    d[q] = Math.round(d[q] * (1 - a) + r * a);
    d[q + 1] = Math.round(d[q + 1] * (1 - a) + g * a);
    d[q + 2] = Math.round(d[q + 2] * (1 - a) + b * a);
  }
  return out;
}

export function canvasPoint(e, canvas) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: Math.max(0, Math.min(canvas.width - 1, Math.round(((e.clientX - rect.left) / rect.width) * canvas.width))),
    y: Math.max(0, Math.min(canvas.height - 1, Math.round(((e.clientY - rect.top) / rect.height) * canvas.height))),
  };
}

export function downloadCanvas(canvas, name) {
  canvas.toBlob((blob) => {
    if (!blob) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }, 'image/png');
}

// ---- Palette extraction (k-means in Lab) ----
// Returns up to k colors sorted by how much of the image they cover:
// [{ hex, rgb: [r, g, b], lab: [L, a, b], share }]. Deterministic: the same
// image and k always give the same palette.
export function extractPalette(canvas, k = 6) {
  const w = canvas.width;
  const h = canvas.height;
  const data = canvas.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data;
  const step = Math.max(1, Math.floor(Math.sqrt((w * h) / 14000)));
  const pts = [];
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      const i = (y * w + x) * 4;
      if (data[i + 3] < 128) continue;
      pts.push(rgbToLab(data[i], data[i + 1], data[i + 2]));
    }
  }
  const n = pts.length;
  if (!n) return [];
  k = Math.max(1, Math.min(k, n));
  let seed = 12345;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  };
  const dist = (p, q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2;
  // k-means++ start
  const centers = [pts[Math.floor(rand() * n)].slice()];
  const dmin = new Float64Array(n).fill(Infinity);
  while (centers.length < k) {
    const c = centers[centers.length - 1];
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const d = dist(pts[i], c);
      if (d < dmin[i]) dmin[i] = d;
      sum += dmin[i];
    }
    if (!sum) break;
    let r = rand() * sum;
    let pick = n - 1;
    for (let i = 0; i < n; i++) {
      r -= dmin[i];
      if (r <= 0) {
        pick = i;
        break;
      }
    }
    centers.push(pts[pick].slice());
  }
  const assign = new Int32Array(n);
  for (let iter = 0; iter < 14; iter++) {
    const acc = centers.map(() => [0, 0, 0, 0]);
    let moved = 0;
    for (let i = 0; i < n; i++) {
      let best = 0;
      let bd = Infinity;
      for (let j = 0; j < centers.length; j++) {
        const d = dist(pts[i], centers[j]);
        if (d < bd) {
          bd = d;
          best = j;
        }
      }
      if (assign[i] !== best) moved++;
      assign[i] = best;
      const a = acc[best];
      a[0] += pts[i][0];
      a[1] += pts[i][1];
      a[2] += pts[i][2];
      a[3]++;
    }
    for (let j = 0; j < centers.length; j++) {
      if (acc[j][3]) centers[j] = [acc[j][0] / acc[j][3], acc[j][1] / acc[j][3], acc[j][2] / acc[j][3]];
    }
    if (iter > 2 && moved < n * 0.002) break;
  }
  const counts = new Array(centers.length).fill(0);
  for (let i = 0; i < n; i++) counts[assign[i]]++;
  return centers
    .map((lab, j) => {
      const rgb = labToRgb(lab[0], lab[1], lab[2]);
      return { lab, rgb, hex: rgbToHex(...rgb), share: counts[j] / n };
    })
    .filter((c) => c.share > 0)
    .sort((a, b) => b.share - a.share);
}

// Average color of a small square around (x, y).
export function sampleColor(canvas, x, y, r = 2) {
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const x0 = Math.max(0, x - r);
  const y0 = Math.max(0, y - r);
  const w = Math.min(canvas.width - x0, r * 2 + 1);
  const h = Math.min(canvas.height - y0, r * 2 + 1);
  const d = ctx.getImageData(x0, y0, w, h).data;
  let R = 0;
  let G = 0;
  let B = 0;
  const m = d.length / 4;
  for (let i = 0; i < d.length; i += 4) {
    R += d[i];
    G += d[i + 1];
    B += d[i + 2];
  }
  const rgb = [Math.round(R / m), Math.round(G / m), Math.round(B / m)];
  return { rgb, hex: rgbToHex(...rgb), lab: rgbToLab(...rgb) };
}

// Draw a photo with a colored "drape" under the chin, like a color
// analyst's fabric. top is where the neckline starts (0..1 of the height).
export function drawDrape(ctx, img, color, top, metallic) {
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
