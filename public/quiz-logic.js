(function(){

"use strict";

/* =========================================================
   1. SEASON DATA MODEL
   ========================================================= */
/* Flat outline icons (Material Design Icons, Apache-2.0). Same set as lib/icons.js. */
var ICONS = {"spring":"M3,13A9,9 0 0,0 12,22A9,9 0 0,0 3,13M5.44,15.44C7.35,16.15 8.85,17.65 9.56,19.56C7.65,18.85 6.15,17.35 5.44,15.44M12,22A9,9 0 0,0 21,13A9,9 0 0,0 12,22M14.42,19.57C15.11,17.64 16.64,16.11 18.57,15.42C17.86,17.34 16.34,18.86 14.42,19.57M12,14A6,6 0 0,0 18,8V3C17.26,3 16.53,3.12 15.84,3.39C15.29,3.62 14.8,3.96 14.39,4.39L12,2L9.61,4.39C9.2,3.96 8.71,3.62 8.16,3.39C7.47,3.12 6.74,3 6,3V8A6,6 0 0,0 12,14M8,5.61L9.57,7.26L12,4.83L14.43,7.26L16,5.61V8A4,4 0 0,1 12,12A4,4 0 0,1 8,8V5.61Z","summer":"M20,12H22V14H20C18.62,14 17.26,13.65 16,13C13.5,14.3 10.5,14.3 8,13C6.74,13.65 5.37,14 4,14H2V12H4C5.39,12 6.78,11.53 8,10.67C10.44,12.38 13.56,12.38 16,10.67C17.22,11.53 18.61,12 20,12M20,6H22V8H20C18.62,8 17.26,7.65 16,7C13.5,8.3 10.5,8.3 8,7C6.74,7.65 5.37,8 4,8H2V6H4C5.39,6 6.78,5.53 8,4.67C10.44,6.38 13.56,6.38 16,4.67C17.22,5.53 18.61,6 20,6M20,18H22V20H20C18.62,20 17.26,19.65 16,19C13.5,20.3 10.5,20.3 8,19C6.74,19.65 5.37,20 4,20H2V18H4C5.39,18 6.78,17.53 8,16.67C10.44,18.38 13.56,18.38 16,16.67C17.22,17.53 18.61,18 20,18Z","autumn":"M21.79,13L16,16L17,18L13,17.25V21H11V17.25L7,18L8,16L2.21,13L3.21,11.27L1.61,8L5.21,7.77L6.21,6L9.63,9.9L8,5H10L12,2L14,5H16L14.37,9.9L17.79,6L18.79,7.73L22.39,7.96L20.79,11.19L21.79,13Z","winter":"M20.79,13.95L18.46,14.57L16.46,13.44V10.56L18.46,9.43L20.79,10.05L21.31,8.12L19.54,7.65L20,5.88L18.07,5.36L17.45,7.69L15.45,8.82L13,7.38V5.12L14.71,3.41L13.29,2L12,3.29L10.71,2L9.29,3.41L11,5.12V7.38L8.5,8.82L6.5,7.69L5.92,5.36L4,5.88L4.47,7.65L2.7,8.12L3.22,10.05L5.55,9.43L7.55,10.56V13.45L5.55,14.58L3.22,13.96L2.7,15.89L4.47,16.36L4,18.12L5.93,18.64L6.55,16.31L8.55,15.18L11,16.62V18.88L9.29,20.59L10.71,22L12,20.71L13.29,22L14.7,20.59L13,18.88V16.62L15.5,15.17L17.5,16.3L18.12,18.63L20,18.12L19.53,16.35L21.3,15.88L20.79,13.95M9.5,10.56L12,9.11L14.5,10.56V13.44L12,14.89L9.5,13.44V10.56Z","heart":"M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z","heartOutline":"M12.1,18.55L12,18.65L11.89,18.55C7.14,14.24 4,11.39 4,8.5C4,6.5 5.5,5 7.5,5C9.04,5 10.54,6 11.07,7.36H12.93C13.46,6 14.96,5 16.5,5C18.5,5 20,6.5 20,8.5C20,11.39 16.86,14.24 12.1,18.55M16.5,3C14.76,3 13.09,3.81 12,5.08C10.91,3.81 9.24,3 7.5,3C4.42,3 2,5.41 2,8.5C2,12.27 5.4,15.36 10.55,20.03L12,21.35L13.45,20.03C18.6,15.36 22,12.27 22,8.5C22,5.41 19.58,3 16.5,3Z","star":"M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z","palette":"M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z","cancel":"M12 2C17.5 2 22 6.5 22 12S17.5 22 12 22 2 17.5 2 12 6.5 2 12 2M12 4C10.1 4 8.4 4.6 7.1 5.7L18.3 16.9C19.3 15.5 20 13.8 20 12C20 7.6 16.4 4 12 4M16.9 18.3L5.7 7.1C4.6 8.4 4 10.1 4 12C4 16.4 7.6 20 12 20C13.9 20 15.6 19.4 16.9 18.3Z","ring":"M12,10L8,4.4L9.6,2H14.4L16,4.4L12,10M15.5,6.8L14.3,8.5C16.5,9.4 18,11.5 18,14A6,6 0 0,1 12,20A6,6 0 0,1 6,14C6,11.5 7.5,9.4 9.7,8.5L8.5,6.8C5.8,8.1 4,10.8 4,14A8,8 0 0,0 12,22A8,8 0 0,0 20,14C20,10.8 18.2,8.1 15.5,6.8Z","lipstick":"M9 23C8.45 23 8 22.55 8 22V13C8 12.45 8.45 12 9 12H15C15.55 12 16 12.45 16 13V22C16 22.55 15.55 23 15 23H9M10 11C9.45 11 9 10.55 9 10V5.25C9 5.25 11 3 11.75 1C12.83 1.67 13.92 2.33 14.46 3.83C15 5.33 15 7.67 15 10C15 10.55 14.55 11 14 11H10Z","dress":"M12 4A3.5 3.5 0 0 0 8.5 7.5H10.5A1.5 1.5 0 0 1 12 6A1.5 1.5 0 0 1 13.5 7.5A1.5 1.5 0 0 1 12 9C11.45 9 11 9.45 11 10V11.75L2.4 18.2A1 1 0 0 0 3 20H21A1 1 0 0 0 21.6 18.2L13 11.75V10.85A3.5 3.5 0 0 0 15.5 7.5A3.5 3.5 0 0 0 12 4M12 13.5L18 18H6Z","neutral":"M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z","image":"M19,19H5V5H19M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M13.96,12.29L11.21,15.83L9.25,13.47L6.5,17H17.5L13.96,12.29Z","tshirt":"M16,21H8A1,1 0 0,1 7,20V12.07L5.7,13.12C5.31,13.5 4.68,13.5 4.29,13.12L1.46,10.29C1.07,9.9 1.07,9.27 1.46,8.88L7.34,3H9C9,4.1 10.34,5 12,5C13.66,5 15,4.1 15,3H16.66L22.54,8.88C22.93,9.27 22.93,9.9 22.54,10.29L19.71,13.12C19.32,13.5 18.69,13.5 18.3,13.12L17,12.07V20A1,1 0 0,1 16,21M20.42,9.58L16.11,5.28C15.8,5.63 15.43,5.94 15,6.2C14.16,6.7 13.13,7 12,7C10.3,7 8.79,6.32 7.89,5.28L3.58,9.58L5,11L8,9H9V19H15V9H16L19,11L20.42,9.58Z"};
function icon(name, size){ size = size || 18; var d = ICONS[name]; return d ? '<svg class="icon" viewBox="0 0 24 24" width="'+size+'" height="'+size+'" aria-hidden="true" focusable="false"><path fill="currentColor" d="'+d+'"/></svg>' : ''; }
var SEASONS = {
  spring: {
    key:'spring', name:'Spring', tagline:'Warm & Fresh', icon:'spring',
    desc:'Warm, clear and golden undertones with light-to-medium depth. You shine in fresh, bright, slightly warm colors.',
    best:['#FFD166','#F6A94A','#F0C808','#8CC084','#5FA8D3','#F17300','#EF5B5B','#7BC4C4','#F9C74F','#90BE6D','#F8961E','#C9CBA3'],
    avoid:['#4B3F72','#2C2C54','#000000','#7A004F','#5A5A5A'],
    metals:'Gold and rose-gold jewelry brighten your complexion beautifully, save silver for accent pieces only.',
    makeup:'Warm, peachy or coral blush and lipstick tones; golden-based foundation rather than pink-based.',
    styling:'Lean into warm brights and ivory instead of stark white; camel and warm denim make great neutrals.',
    neutrals:'Ivory, camel, warm beige, light gold-grey.'
  },
  summer: {
    key:'summer', name:'Summer', tagline:'Cool & Soft', icon:'summer',
    desc:'Cool, muted undertones with soft contrast. Powdery, dusty tones flatter you far more than bright saturated shades.',
    best:['#A7C6DA','#C9A9D9','#7F95D1','#9FB8AD','#D8A7B1','#8E9AAF','#B8B8D1','#6C8EA0','#CDB4DB','#A5A58D','#8FA3B0','#B392AC'],
    avoid:['#FF6B00','#FFD700','#8B0000','#7CFC00','#000000'],
    metals:'Silver, white gold and platinum sit best against your cool undertone; avoid heavy yellow gold.',
    makeup:'Rosy or berry blush, mauve or soft-pink lipstick; cool, pink-based foundation.',
    styling:'Soft, blended color combinations rather than high contrast; dusty pastels over neon brights.',
    neutrals:'Soft white, dove grey, taupe, cool navy.'
  },
  autumn: {
    key:'autumn', name:'Autumn', tagline:'Warm & Rich', icon:'autumn',
    desc:'Warm, deep and earthy undertones with rich muted saturation. Spice tones and deep golds are your signature.',
    best:['#B85C38','#A44A3F','#C48A3C','#6B4226','#8A9A5B','#D9A441','#7A6C3E','#914F26','#4A5D23','#B5651D','#C97B4A','#5E4B3C'],
    avoid:['#FF69B4','#00FFFF','#C0C0C0','#0000FF','#FFFFFF'],
    metals:'Antique or yellow gold, bronze and copper tones are your best friends; steer clear of icy silver.',
    makeup:'Terracotta, brick or warm brown blush and lipstick; golden or olive-based foundation.',
    styling:'Rich, warm layering colors, rust, olive, mustard and chocolate, beat anything stark or icy.',
    neutrals:'Camel, chocolate brown, warm khaki, cream.'
  },
  winter: {
    key:'winter', name:'Winter', tagline:'Cool & Bold', icon:'winter',
    desc:'Cool, deep undertones with high contrast. Bold, clear, saturated colors and true white/black are made for you.',
    best:['#0B1F3A','#7A0C2E','#1B1B3A','#00727A','#4B0082','#C40233','#003366','#2E294E','#0D2818','#800020','#1C1C1C','#3A0CA3'],
    avoid:['#F5DEB3','#FFE4C4','#D2B48C','#F0E68C','#FFDAB9'],
    metals:'Platinum, white gold and silver create striking contrast; bright gold can overpower you.',
    makeup:'Blue-red or berry lipstick, cool plum blush; neutral to slightly cool foundation.',
    styling:'High-contrast outfits (true white + true black), jewel tones, and bold single-color statements.',
    neutrals:'True white, jet black, charcoal, icy grey.'
  }
};
var SEASON_ORDER = ['spring','summer','autumn','winter'];

/* =========================================================
   2. COLOR MATH HELPERS
   ========================================================= */
function clamp(v,a,b){ return Math.min(b,Math.max(a,v)); }

function rgbToHex(r,g,b){
  return '#' + [r,g,b].map(function(v){
    var h = clamp(Math.round(v),0,255).toString(16);
    return h.length===1 ? '0'+h : h;
  }).join('').toUpperCase();
}

function rgbToHsl(r,g,b){
  r/=255; g/=255; b/=255;
  var max=Math.max(r,g,b), min=Math.min(r,g,b);
  var h,s,l=(max+min)/2;
  if(max===min){ h=s=0; }
  else{
    var d=max-min;
    s = l>0.5 ? d/(2-max-min) : d/(max+min);
    switch(max){
      case r: h=(g-b)/d+(g<b?6:0); break;
      case g: h=(b-r)/d+2; break;
      default: h=(r-g)/d+4;
    }
    h/=6;
  }
  return { h: Math.round(h*360), s: Math.round(s*100), l: Math.round(l*100) };
}

function rgbToCmyk(r,g,b){
  if(r===0 && g===0 && b===0){ return {c:0,m:0,y:0,k:100}; }
  var rr=r/255, gg=g/255, bb=b/255;
  var k = 1-Math.max(rr,gg,bb);
  var c = (1-rr-k)/(1-k);
  var m = (1-gg-k)/(1-k);
  var y = (1-bb-k)/(1-k);
  return { c:Math.round(c*100), m:Math.round(m*100), y:Math.round(y*100), k:Math.round(k*100) };
}

function hslToRgb(h,s,l){
  h = ((h%360)+360)%360 / 360; s/=100; l/=100;
  var r,g,b;
  if(s===0){ r=g=b=l; }
  else{
    var hue2rgb = function(p,q,t){
      if(t<0) t+=1;
      if(t>1) t-=1;
      if(t<1/6) return p+(q-p)*6*t;
      if(t<1/2) return q;
      if(t<2/3) return p+(q-p)*(2/3-t)*6;
      return p;
    };
    var q = l<0.5 ? l*(1+s) : l+s-l*s;
    var p = 2*l-q;
    r = hue2rgb(p,q,h+1/3);
    g = hue2rgb(p,q,h);
    b = hue2rgb(p,q,h-1/3);
  }
  return [Math.round(r*255), Math.round(g*255), Math.round(b*255)];
}

/** Rotate a hex color's hue by `degrees` (color-wheel math), keeping S/L. */
function rotateHue(hex, degrees){
  var rgb = hexToRgb(hex);
  var hsl = rgbToHsl(rgb[0], rgb[1], rgb[2]);
  var newRgb = hslToRgb(hsl.h + degrees, hsl.s, hsl.l);
  return rgbToHex(newRgb[0], newRgb[1], newRgb[2]);
}

/** Generate standard color-wheel harmony schemes from a base hex color. */
function generateHarmony(hex){
  return {
    base: hex,
    complementary: [rotateHue(hex, 180)],
    analogous: [rotateHue(hex, -30), rotateHue(hex, 30)],
    triadic: [rotateHue(hex, 120), rotateHue(hex, 240)],
    splitComplementary: [rotateHue(hex, 150), rotateHue(hex, 210)]
  };
}

function weightedAverage(values, weights){
  var sum = 0, wsum = 0;
  for(var i=0;i<values.length;i++){ sum += values[i]*weights[i]; wsum += weights[i]; }
  return wsum ? sum/wsum : 0;
}

/**
 * Classify a sampled skin/eye/hair RGB combo into one of the 4 seasons
 * using a simple, transparent color-theory heuristic (NOT a medical/
 * professional grading tool):
 *  - warmth   = (R + G) - 2*B of the SKIN sample → positive = warm/golden undertone, negative = cool/pink-blue undertone
 *  - depth    = weighted-average HSL lightness across skin (and hair/eyes if sampled) → how light vs deep you read overall
 *  - contrast = spread between your lightest and darkest sampled feature → separates soft (Summer/Spring) from bold (Winter/Autumn-deep)
 * hairRgb / eyesRgb are optional, pass null to fall back to a skin-only estimate.
 */
function classifySeasonFull(skinRgb, hairRgb, eyesRgb){
  var skinHsl = rgbToHsl(skinRgb[0], skinRgb[1], skinRgb[2]);
  var warmth = (skinRgb[0] + skinRgb[1]) - (2*skinRgb[2]);
  var isWarm = warmth >= 0;

  var lightnessValues = [skinHsl.l];
  var weights = [1];
  var hairHsl = null, eyesHsl = null;

  if(hairRgb){
    hairHsl = rgbToHsl(hairRgb[0], hairRgb[1], hairRgb[2]);
    lightnessValues.push(hairHsl.l);
    weights.push(0.85);
  }
  if(eyesRgb){
    eyesHsl = rgbToHsl(eyesRgb[0], eyesRgb[1], eyesRgb[2]);
    lightnessValues.push(eyesHsl.l);
    weights.push(0.5);
  }

  var depth = weightedAverage(lightnessValues, weights);
  var contrast;
  if(lightnessValues.length > 1){
    contrast = Math.max.apply(null, lightnessValues) - Math.min.apply(null, lightnessValues);
  } else {
    // no hair/eye sample, fall back to a saturation-based proxy for contrast
    contrast = skinHsl.s < 22 ? 15 : 45;
  }

  var season;
  if(isWarm){
    season = depth >= 55 ? 'spring' : 'autumn';
  } else {
    season = contrast >= 32 ? 'winter' : 'summer';
  }

  var contrastLabel = contrast >= 32 ? 'High Contrast' : (contrast >= 16 ? 'Medium Contrast' : 'Low Contrast');

  return {
    season: season,
    undertone: isWarm ? 'Warm' : 'Cool',
    depth: depth,
    contrast: contrast,
    contrastLabel: contrastLabel,
    warmth: warmth,
    skinHsl: skinHsl,
    hairHsl: hairHsl,
    eyesHsl: eyesHsl
  };
}

/* =========================================================
   3. SAMPLE "PHOTO" GENERATOR (canvas-drawn portrait silhouettes
      with different skin tones, so the demo works with zero
      external images / network calls)
   ========================================================= */
var SAMPLE_TONES = [
  {label:'Fair Warm', skin:[247,214,182], hair:'#caa46b', coat:'#3b5998'},
  {label:'Light Cool', skin:[215,185,205], hair:'#6b5a52', coat:'#6b2d5c'},
  {label:'Medium Warm', skin:[209,157,116], hair:'#3b2a1a', coat:'#2f5233'},
  {label:'Deep Cool', skin:[118,85,108], hair:'#1a1a1a', coat:'#4a4e69'}
];

function drawPortrait(canvas, skinRgb, hairColor, coatColor){
  var ctx = canvas.getContext('2d');
  var w = canvas.width, h = canvas.height;
  var skin = 'rgb('+skinRgb.join(',')+')';
  coatColor = coatColor || hairColor;
  // background
  var grad = ctx.createLinearGradient(0,0,0,h);
  grad.addColorStop(0,'#efe4fb'); grad.addColorStop(1,'#fbe9f3');
  ctx.fillStyle = grad; ctx.fillRect(0,0,w,h);
  // shoulders / coat
  ctx.fillStyle = coatColor;
  ctx.beginPath();
  ctx.ellipse(w/2, h*1.05, w*0.42, h*0.32, 0, Math.PI, 2*Math.PI);
  ctx.fill();
  // neck
  ctx.fillStyle = skin;
  ctx.fillRect(w*0.42, h*0.62, w*0.16, h*0.22);
  // face
  ctx.beginPath();
  ctx.ellipse(w/2, h*0.46, w*0.26, h*0.30, 0, 0, Math.PI*2);
  ctx.fill();
  // hair
  ctx.fillStyle = hairColor;
  ctx.beginPath();
  ctx.ellipse(w/2, h*0.30, w*0.30, h*0.22, 0, Math.PI, 2*Math.PI);
  ctx.fill();
  ctx.fillRect(w*0.24, h*0.28, w*0.06, h*0.20);
  ctx.fillRect(w*0.70, h*0.28, w*0.06, h*0.20);
  // simple eyes
  ctx.fillStyle = '#2b2b2b';
  ctx.beginPath(); ctx.ellipse(w*0.42,h*0.46,w*0.025,h*0.018,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(w*0.58,h*0.46,w*0.025,h*0.018,0,0,Math.PI*2); ctx.fill();
  // mouth
  ctx.strokeStyle = 'rgba(120,60,60,.6)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(w*0.5,h*0.56,w*0.06,0.15*Math.PI,0.85*Math.PI); ctx.stroke();
}

function buildSamplePhotos(){
  var wrap = document.getElementById('samplePhotos');
  SAMPLE_TONES.forEach(function(tone,i){
    var btn = document.createElement('button');
    btn.type='button';
    btn.className='sample-photo';
    btn.setAttribute('aria-label','Use sample photo: '+tone.label);
    btn.dataset.index = i;
    var c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    drawPortrait(c, tone.skin, tone.hair, tone.coat);
    btn.appendChild(c);
    btn.addEventListener('click', function(){
      selectSamplePhoto(i, btn);
    });
    wrap.appendChild(btn);
  });
}

function selectSamplePhoto(i, btnEl){
  document.querySelectorAll('.sample-photo').forEach(function(b){ b.classList.remove('selected'); });
  if(btnEl) btnEl.classList.add('selected');
  var tone = SAMPLE_TONES[i];
  var full = document.createElement('canvas');
  full.width = 600; full.height = 600;
  drawPortrait(full, tone.skin, tone.hair, tone.coat);
  full.toBlob(function(blob){
    var file = new File([blob], 'sample-'+tone.label.replace(/\s+/g,'-').toLowerCase()+'.png', {type:'image/png'});
    handleIncomingFile(file);
  }, 'image/png');
}

/* =========================================================
   4. STATE
   ========================================================= */
var SAMPLE_TARGETS = ['skin','eyes','hair'];
var DEFAULT_SAMPLE_POINTS = {
  skin: {x:0.5, y:0.42},
  eyes: {x:0.42, y:0.46},
  hair: {x:0.5, y:0.18}
};

var state = {
  currentStage: 1,
  imageEl: null,
  currentTarget: 'skin',
  samples: { skin: null, eyes: null, hair: null }, // each: {x,y,rgb}
  sampledRgb: [217,195,234], // kept for backwards-compatible download-card code paths
  lastResult: null,
  activeSeasonTab: 'spring',
  drapeColor: null,
  recolorMode: 'clothing', // 'clothing' (coat/shirt) or 'background', which region we detect + recolor
  clothingSample: null,   // {x, y, rgb}, the currently detected region's color we search for and replace
  originalPhotoImg: null, // cached pristine Image of the sampled photo, so re-recoloring never drifts
  bg: null,               // studio background: null | {type:'color',hex} | {type:'backdrop',key} | {type:'image',img}
  bgSample: null,         // fallback background color sample (used only without a person cutout)
  shoulderY: null,        // 0-1, the outfit recolor never goes above this line
  seg: null               // person cutout state, see ensurePersonMask
};

/* =========================================================
   5. DOM READY WIRING
   ========================================================= */
function initColorQuizApp(){
  buildSamplePhotos();
  buildSeasonExplorer();
  renderFavorites();
  wireUpload();
  wireSampling();
  wireResultActions();
  wireNewsletter();
  wireCopyButtons();
  wireHarmony();
  wireDrape();
  wireAddColor();
  wireRecolorMode();
  wireCropModal();
}


/* ---------- Toasts ---------- */
function showToast(msg){
  var region = document.getElementById('toastRegion');
  var t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  region.appendChild(t);
  requestAnimationFrame(function(){ t.classList.add('show'); });
  setTimeout(function(){
    t.classList.remove('show');
    setTimeout(function(){ t.remove(); }, 250);
  }, 2200);
}

/* ---------- Nav ---------- */

/* ---------- Stage management ---------- */
function goToStage(n){
  state.currentStage = n;
  document.querySelectorAll('.quiz-stage').forEach(function(s){
    s.classList.toggle('active', Number(s.dataset.stage) === n);
  });
  document.querySelectorAll('.step-pill').forEach(function(p){
    var idx = Number(p.dataset.stepIndicator);
    p.classList.toggle('active', idx === n);
    p.classList.toggle('done', idx < n);
  });
  var panel = document.querySelector('.quiz-panel');
  if(panel) panel.scrollIntoView({behavior:'smooth', block:'start'});
}

/* ---------- Upload (stage 1) ---------- */
function wireUpload(){
  var dz = document.getElementById('dropzone');
  var input = document.getElementById('fileInput');
  var browseBtn = document.getElementById('browseBtn');

  function openPicker(){ input.click(); }
  browseBtn.addEventListener('click', function(e){ e.stopPropagation(); openPicker(); });
  dz.addEventListener('click', openPicker);
  dz.addEventListener('keydown', function(e){
    if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); openPicker(); }
  });

  input.addEventListener('change', function(){
    if(input.files && input.files[0]) handleIncomingFile(input.files[0]);
  });

  ['dragenter','dragover'].forEach(function(evt){
    dz.addEventListener(evt, function(e){
      e.preventDefault(); e.stopPropagation();
      dz.classList.add('dragover');
    });
  });
  ['dragleave','drop'].forEach(function(evt){
    dz.addEventListener(evt, function(e){
      e.preventDefault(); e.stopPropagation();
      dz.classList.remove('dragover');
    });
  });
  dz.addEventListener('drop', function(e){
    var files = e.dataTransfer && e.dataTransfer.files;
    if(files && files[0]) handleIncomingFile(files[0]);
  });
}

function showUploadError(msg){
  var dz = document.getElementById('dropzone');
  var err = document.getElementById('uploadError');
  dz.classList.add('has-error');
  err.classList.add('show');
  err.querySelector('span').textContent = msg;
}
function clearUploadError(){
  var dz = document.getElementById('dropzone');
  var err = document.getElementById('uploadError');
  dz.classList.remove('has-error');
  err.classList.remove('show');
}

var ACCEPTED_TYPES = ['image/jpeg','image/png','image/webp'];
var MAX_BYTES = 10 * 1024 * 1024;

function handleIncomingFile(file){
  clearUploadError();
  if(!file){ return; }
  if(ACCEPTED_TYPES.indexOf(file.type) === -1){
    showUploadError('Please upload a JPG, PNG or WEBP image.');
    return;
  }
  if(file.size > MAX_BYTES){
    showUploadError('That file is too large, please upload something under 10MB.');
    return;
  }
  var reader = new FileReader();
  reader.onerror = function(){
    showUploadError('We could not read that file. Please try a different photo.');
  };
  reader.onload = function(){
    var img = new Image();
    img.onload = function(){
      state.imageEl = img;
      state.samples = { skin: null, eyes: null, hair: null };
      setCurrentTarget('skin');
      loadSamplingStage(img);
      goToStage(2);
    };
    img.onerror = function(){
      showUploadError('That does not look like a valid image. Please try another file.');
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

/* ---------- Sampling (stage 2): Skin / Eyes / Hair 3-point sampling ---------- */
var TARGET_MARKER_IDS = { skin:'markerSkin', eyes:'markerEyes', hair:'markerHair' };
var TARGET_MINI_IDS = { skin:'miniSkin', eyes:'miniEyes', hair:'miniHair' };

function loadSamplingStage(img){
  var canvas = document.getElementById('sampleCanvas');
  var maxW = 640;
  var scale = Math.min(1, maxW / img.naturalWidth);
  canvas.width = Math.round(img.naturalWidth * scale);
  canvas.height = Math.round(img.naturalHeight * scale);
  var ctx = canvas.getContext('2d', {willReadFrequently:true});
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  // auto-preset all three sample points using typical front-facing portrait proportions
  SAMPLE_TARGETS.forEach(function(target){
    var p = DEFAULT_SAMPLE_POINTS[target];
    sampleAtRelative(target, p.x, p.y);
  });
  setCurrentTarget('skin');
}

function sampleAtRelative(target, rx, ry){
  var canvas = document.getElementById('sampleCanvas');
  var ctx = canvas.getContext('2d', {willReadFrequently:true});
  var x = clamp(Math.round(rx * canvas.width), 0, canvas.width-1);
  var y = clamp(Math.round(ry * canvas.height), 0, canvas.height-1);

  // average a small neighborhood for stability
  var radius = Math.max(3, Math.round(canvas.width * 0.02));
  var x0 = clamp(x-radius,0,canvas.width-1), x1 = clamp(x+radius,0,canvas.width-1);
  var y0 = clamp(y-radius,0,canvas.height-1), y1 = clamp(y+radius,0,canvas.height-1);
  var w = x1-x0+1, h = y1-y0+1;
  var data;
  try{
    data = ctx.getImageData(x0,y0,w,h).data;
  }catch(e){
    // canvas got tainted (shouldn't happen with data URLs), fall back gracefully
    data = ctx.getImageData(0,0,1,1).data;
  }
  var r=0,g=0,b=0,count=0;
  for(var i=0;i<data.length;i+=4){
    r+=data[i]; g+=data[i+1]; b+=data[i+2]; count++;
  }
  r=Math.round(r/count); g=Math.round(g/count); b=Math.round(b/count);

  state.samples[target] = { x: rx, y: ry, rgb: [r,g,b] };
  if(target === 'skin') state.sampledRgb = [r,g,b];

  var hex = rgbToHex(r,g,b);
  var marker = document.getElementById(TARGET_MARKER_IDS[target]);
  marker.hidden = false;
  marker.classList.add('has-sample');
  marker.style.left = (rx*100)+'%';
  marker.style.top = (ry*100)+'%';

  var mini = document.getElementById(TARGET_MINI_IDS[target]);
  mini.querySelector('.chip').style.background = hex;
  mini.querySelector('.hex').textContent = hex;
}

function setCurrentTarget(target){
  state.currentTarget = target;
  document.querySelectorAll('.target-tab').forEach(function(t){
    var active = t.dataset.target === target;
    t.classList.toggle('active', active);
    t.setAttribute('aria-selected', active ? 'true':'false');
  });
  Object.keys(TARGET_MARKER_IDS).forEach(function(key){
    document.getElementById(TARGET_MARKER_IDS[key]).classList.toggle('current', key === target);
  });
}

function wireSampling(){
  var wrap = document.getElementById('sampleCanvasWrap');
  wrap.addEventListener('click', function(e){
    var rect = wrap.getBoundingClientRect();
    var rx = clamp((e.clientX - rect.left) / rect.width, 0, 1);
    var ry = clamp((e.clientY - rect.top) / rect.height, 0, 1);
    sampleAtRelative(state.currentTarget, rx, ry);
  });
  document.querySelectorAll('.target-tab').forEach(function(tab){
    tab.addEventListener('click', function(){
      setCurrentTarget(tab.dataset.target);
    });
  });
  document.getElementById('backToUpload').addEventListener('click', function(){
    goToStage(1);
  });
  document.getElementById('confirmSample').addEventListener('click', function(){
    runAnalysis();
  });
}

/* ---------- Analyzing (stage 3) ---------- */
function runAnalysis(){
  goToStage(3);
  var fill = document.getElementById('progressFill');
  var txt = document.getElementById('analyzingText');
  fill.style.width = '0%';
  var messages = ['Reading undertone…','Measuring depth & contrast…','Matching your season…','Building your palette…'];
  var step = 0;
  var timer = setInterval(function(){
    step++;
    fill.style.width = Math.min(100, step*25) + '%';
    if(messages[step]) txt.textContent = messages[step];
    if(step >= 4){
      clearInterval(timer);
      setTimeout(function(){
        var skin = state.samples.skin ? state.samples.skin.rgb : state.sampledRgb;
        var hair = state.samples.hair ? state.samples.hair.rgb : null;
        var eyes = state.samples.eyes ? state.samples.eyes.rgb : null;
        var classification = classifySeasonFull(skin, hair, eyes);
        state.lastResult = {
          rgb: skin,
          hex: rgbToHex(skin[0],skin[1],skin[2]),
          hsl: rgbToHsl(skin[0],skin[1],skin[2]),
          cmyk: rgbToCmyk(skin[0],skin[1],skin[2]),
          hairRgb: hair,
          eyesRgb: eyes,
          classification: classification,
          season: classification.season,
          photoDataUrl: getCroppedSamplePhoto()
        };
        renderResults(state.lastResult);
        goToStage(4);
      }, 350);
    }
  }, 420);
}

function getCroppedSamplePhoto(){
  var canvas = document.getElementById('sampleCanvas');
  try{
    return canvas.toDataURL('image/png');
  }catch(e){
    return '';
  }
}

/* ---------- Custom ("Add New Color") palette, per season, saved locally ---------- */
var CUSTOM_COLORS_KEY = 'colorAnalysisCustomColors';
function loadCustomColorsMap(){
  try{
    var raw = JSON.parse(localStorage.getItem(CUSTOM_COLORS_KEY));
    return raw && typeof raw === 'object' ? raw : {};
  }catch(e){ return {}; }
}
function saveCustomColorsMap(map){
  try{ localStorage.setItem(CUSTOM_COLORS_KEY, JSON.stringify(map)); }catch(e){ /* ignore */ }
}
function getCustomColorsFor(seasonKey){
  var map = loadCustomColorsMap();
  var list = Array.isArray(map[seasonKey]) ? map[seasonKey] : [];
  var season = SEASONS[seasonKey];
  if(season && list.length){
    // Self-heal: drop any saved "custom" color that duplicates one of that
    // season's built-in best colors (e.g. from before this check existed).
    var cleaned = list.filter(function(h){ return season.best.indexOf(h) === -1; });
    if(cleaned.length !== list.length){
      map[seasonKey] = cleaned;
      saveCustomColorsMap(map);
    }
    return cleaned;
  }
  return list;
}
/** Saves `hex` as a custom color for that season. Returns false (and adds
 * nothing) when it's already one of that season's built-in best colors, or
 * already been added before, so callers never end up with the same swatch
 * listed twice. Returns true when it was actually newly added. */
function addCustomColorFor(seasonKey, hex){
  var season = SEASONS[seasonKey];
  if(season && season.best.indexOf(hex) !== -1) return false;
  var map = loadCustomColorsMap();
  if(!Array.isArray(map[seasonKey])) map[seasonKey] = [];
  if(map[seasonKey].indexOf(hex) !== -1) return false;
  map[seasonKey].push(hex);
  saveCustomColorsMap(map);
  return true;
}
function removeCustomColorFor(seasonKey, hex){
  var map = loadCustomColorsMap();
  if(Array.isArray(map[seasonKey])) map[seasonKey] = map[seasonKey].filter(function(h){ return h !== hex; });
  saveCustomColorsMap(map);
}

/** Re-renders just the "Your Best Colors" swatch rows (main + quick-try),
 * including any custom colors the user has added, without touching the
 * photo/canvas, so this never disturbs whatever's currently applied. */
function refreshPaletteRows(){
  if(!state.lastResult) return;
  var seasonKey = state.lastResult.season;
  var season = SEASONS[seasonKey];
  var customColors = getCustomColorsFor(seasonKey);
  function handleRemove(hex){
    removeCustomColorFor(seasonKey, hex);
    showToast('Removed ' + hex + ' from Your Best Colors');
    refreshPaletteRows();
  }
  fillPaletteRow('bestPalette', season.best.concat(customColors), false, pickOutfitFromPalette, customColors, handleRemove);
  fillPaletteRow('drapeBestSwatches', season.best.slice(0,6).concat(customColors), false, applyOutfitColor, customColors, handleRemove);
  syncSeasonExplorerIfShowing(seasonKey);
}

/** The quiz results and the Season Explorer both display the same
 * per-season custom-color list, but each renders its own DOM independently
 *, so whichever side changes it needs to poke the other one to re-render
 * too, or an add/remove on one wouldn't be reflected on the other until an
 * unrelated re-render happened to occur. Only re-renders when that season's
 * tab is the one currently open, so it's cheap to call after every change. */
function syncSeasonExplorerIfShowing(seasonKey){
  if(state.activeSeasonTab === seasonKey && document.getElementById('seasonCardMount').innerHTML){
    renderSeasonCard(seasonKey);
  }
}

/* ---------- Results (stage 4) ---------- */
function renderResults(result){
  var season = SEASONS[result.season];
  document.getElementById('resultPhoto').src = result.photoDataUrl;
  document.getElementById('resultSeasonName').innerHTML = icon(season.icon, 28) + ' ' + season.name;
  document.getElementById('resultTagline').textContent = season.tagline + ', ' + season.desc;

  // HEX/RGB/HSL cards show whichever color is currently applied to the photo
  // (kept in sync live by updateAppliedColorInfo, see applyColorToPhoto),
  // not the original skin sample; Undertone/Contrast stay about the person.
  document.getElementById('detUndertone').textContent = result.classification.undertone;
  document.getElementById('detContrast').textContent = result.classification.contrastLabel || '';

  refreshPaletteRows();
  fillPaletteRow('avoidPalette', season.avoid, true, pickOutfitFromPalette);
  fillPaletteRow('drapeAvoidSwatches', season.avoid.slice(0,5), true, applyOutfitColor);

  document.getElementById('tipMetals').textContent = season.metals;
  document.getElementById('tipMakeup').textContent = season.makeup;
  document.getElementById('tipStyling').textContent = season.styling;
  document.getElementById('tipNeutrals').textContent = season.neutrals;

  document.getElementById('favoriteBtn').innerHTML = isFavorited(result) ? icon('heart') + ' Saved to Favorites' : icon('heartOutline') + ' Add to Favorites';

  document.getElementById('resultPhoto').style.display = '';

  // fresh result / fresh photo, never reuse a garment/background sample
  // from a previous photo (applyColorToPhoto below also refreshes all the
  // caption/hint copy for both the results-page tool and the Harmony one)
  state.clothingSample = null;
  state.originalPhotoImg = null;
  state.bgSample = null;
  state.shoulderY = null;
  state.bg = null;
  state.recolorMode = 'clothing';
  markActiveBgOption();
  setBgStatus('');
  state.drapeColor = null;
  renderStudio();
  ensurePersonMask(function(ok){ if(ok) renderStudio(); });

  renderHarmonyQuickpicks();
}

function fillPaletteRow(mountId, colors, isAvoid, onSelect, customHexes, onRemove){
  var mount = document.getElementById(mountId);
  if(!mount) return;
  mount.innerHTML = '';
  colors.forEach(function(hex){
    var isCustom = customHexes && customHexes.indexOf(hex) !== -1;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'swatch' + (isCustom ? ' is-custom' : '');
    // studio rows only try the color on the photo; the full palette also copies it
    var tryOnly = mountId === 'drapeBestSwatches' || mountId === 'drapeAvoidSwatches';
    btn.setAttribute('aria-label', (isAvoid?'Avoid ':'') + hex + (isCustom ? ', your added color' : '') + (tryOnly ? ', try it on your photo' : ', click to copy and apply'));
    btn.innerHTML = '<div class="sw-color" style="background:'+hex+'"></div><div class="sw-label">'+hex+(isCustom?' '+icon('star',13):'')+'</div>' + (tryOnly ? '' : '<div class="copied-badge">Copied!</div>');
    btn.addEventListener('click', function(){
      if(!tryOnly){
        copyToClipboard(hex);
        btn.classList.add('copied');
        setTimeout(function(){ btn.classList.remove('copied'); }, 1000);
      }
      if(tryOnly){
        mount.querySelectorAll('.swatch').forEach(function(b){ b.classList.remove('is-on'); b.setAttribute('aria-pressed','false'); });
        btn.classList.add('is-on'); btn.setAttribute('aria-pressed','true');
      }
      if(typeof onSelect === 'function') onSelect(hex);
    });
    if(isCustom && typeof onRemove === 'function'){
      var rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'swatch-remove';
      rm.setAttribute('aria-label', 'Remove your added color ' + hex);
      rm.textContent = '×';
      rm.addEventListener('click', function(e){
        e.stopPropagation();
        onRemove(hex);
      });
      btn.appendChild(rm);
    }
    mount.appendChild(btn);
  });
}

function wireResultActions(){
  document.getElementById('retakeBtn').addEventListener('click', function(){
    resetQuiz();
  });
  document.getElementById('favoriteBtn').addEventListener('click', function(){
    toggleFavorite(state.lastResult);
  });
  document.getElementById('downloadBtn').addEventListener('click', function(){
    downloadResultCard(state.lastResult);
  });  wireShareResult();
}

/* ---------- Share my season ----------
 * Shares only the season name and a link to the quiz (never the photo).
 * Phones get the native share sheet; desktops get WhatsApp / Facebook / X /
 * Pinterest links and a copy button. Mirrors lib/share.js. */
var SHARE_SITE = 'https://coloranalyzerquiz.com';
function shareData(result){
  var season = SEASONS[result.season];
  return {
    key: season.key,
    text: 'My color season is ' + season.name + ' (' + season.tagline + ')! What\'s yours? Free color analysis quiz:',
    url: SHARE_SITE + '/?utm_source=share&utm_medium=social&utm_campaign=photo-' + season.key
  };
}
function trackShare(method, key){
  if(typeof window.gtag === 'function'){
    window.gtag('event', 'share', { method: method, content_type: 'result', item_id: 'photo-' + key });
  }
}
function wireShareResult(){
  var btn = document.getElementById('shareResultBtn');
  var panel = document.getElementById('shareResultPanel');
  if(!btn || !panel) return;
  btn.addEventListener('click', function(){
    if(!state.lastResult) return;
    var d = shareData(state.lastResult);
    if(navigator.share && window.matchMedia('(pointer: coarse)').matches){
      navigator.share({ text: d.text, url: d.url }).then(function(){ trackShare('native', d.key); }).catch(function(){});
      return;
    }
    var t = encodeURIComponent(d.text), u = encodeURIComponent(d.url);
    var hrefs = {
      whatsapp: 'https://wa.me/?text=' + encodeURIComponent(d.text + ' ' + d.url),
      facebook: 'https://www.facebook.com/sharer/sharer.php?u=' + u,
      x: 'https://twitter.com/intent/tweet?text=' + t + '&url=' + u,
      pinterest: 'https://www.pinterest.com/pin/create/button/?url=' + u + '&media=' + encodeURIComponent(SHARE_SITE + '/opengraph-image') + '&description=' + t
    };
    panel.querySelectorAll('a[data-share]').forEach(function(a){ a.href = hrefs[a.getAttribute('data-share')]; });
    var show = panel.hidden;
    panel.hidden = !show;
    btn.setAttribute('aria-expanded', show ? 'true' : 'false');
  });
  panel.addEventListener('click', function(e){
    var el = e.target.closest('[data-share]');
    if(!el || !state.lastResult) return;
    var d = shareData(state.lastResult);
    var method = el.getAttribute('data-share');
    if(method === 'copy'){
      e.preventDefault();
      silentCopyToClipboard(d.text + ' ' + d.url);
      showToast('Link copied! Paste it anywhere to share.');
    }
    trackShare(method, d.key);
  });
}

function resetQuiz(){
  var sp = document.getElementById('shareResultPanel');
  if(sp){ sp.hidden = true; document.getElementById('shareResultBtn').setAttribute('aria-expanded','false'); }
  document.getElementById('fileInput').value = '';
  clearUploadError();
  document.querySelectorAll('.sample-photo').forEach(function(b){ b.classList.remove('selected'); });
  state.samples = { skin: null, eyes: null, hair: null };
  state.clothingSample = null;
  state.originalPhotoImg = null;
  state.bg = null;
  state.bgSample = null;
  state.shoulderY = null;
  hideGarmentDetect();
  Object.keys(TARGET_MARKER_IDS).forEach(function(key){
    var marker = document.getElementById(TARGET_MARKER_IDS[key]);
    marker.hidden = true;
    marker.classList.remove('has-sample');
  });
  goToStage(1);
}

/* ---------- Clipboard ---------- */
function copyToClipboard(text){
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(function(){
      showToast('Copied ' + text + ' to clipboard');
    }).catch(function(){ legacyCopy(text); });
  } else {
    legacyCopy(text);
  }
}
function legacyCopy(text){
  var ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try{ document.execCommand('copy'); showToast('Copied ' + text + ' to clipboard'); }
  catch(e){ showToast('Could not copy, please copy manually: ' + text); }
  document.body.removeChild(ta);
}
/** Copies to clipboard without its own toast, used where the caller wants
 * to show one combined message instead (e.g. "Added + copied"). */
function silentCopyToClipboard(text){
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).catch(function(){
      try{
        var ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }catch(e){ /* ignore */ }
    });
  }
}

function wireCopyButtons(){
  document.querySelectorAll('.copy-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
      var targetId = btn.dataset.copyTarget;
      var val = document.getElementById(targetId).textContent;
      copyToClipboard(val);
      var original = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(function(){ btn.textContent = original; }, 1200);
    });
  });
}

/* ---------- Download result card ---------- */
function downloadResultCard(result){
  if(!result){ return; }
  var season = SEASONS[result.season];
  var W = 900, H = 1150;
  var canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  var ctx = canvas.getContext('2d');

  var grad = ctx.createLinearGradient(0,0,W,H);
  grad.addColorStop(0,'#f3e8ff'); grad.addColorStop(1,'#fce7f3');
  ctx.fillStyle = grad; ctx.fillRect(0,0,W,H);

  ctx.fillStyle = '#111827';
  ctx.font = '700 30px Arial';
  ctx.fillText('Color Analysis Result', 50, 70);

  function drawPhoto(){
    ctx.font = '800 46px Arial';
    ctx.fillStyle = '#4f46e5';
    ctx.save(); ctx.translate(50, 222); ctx.scale(1.75, 1.75); ctx.fill(new Path2D(ICONS[season.icon])); ctx.restore();
    ctx.fillText(season.name, 104, 260);
    ctx.font = '600 22px Arial';
    ctx.fillStyle = '#4b5563';
    ctx.fillText(season.tagline, 50, 300);

    ctx.font = '400 18px Arial';
    ctx.fillStyle = '#111827';
    wrapText(ctx, season.desc, 50, 340, W-100, 26);

    ctx.font = '700 20px Arial';
    ctx.fillText('Your Best Colors', 50, 470);
    var sw = 90, gap=14, cols=8;
    season.best.forEach(function(hex,i){
      var x = 50 + (i%cols)*(sw+gap);
      var y = 490 + Math.floor(i/cols)*(sw+gap);
      ctx.fillStyle = hex;
      roundRect(ctx, x, y, sw, sw, 10, true);
    });

    var avoidY = 490 + Math.ceil(season.best.length/cols)*(sw+gap) + 40;
    ctx.font = '700 20px Arial';
    ctx.fillStyle = '#111827';
    ctx.fillText('Colors To Avoid', 50, avoidY);
    season.avoid.forEach(function(hex,i){
      var x = 50 + (i%cols)*(sw+gap);
      var y = avoidY + 20 + Math.floor(i/cols)*(sw+gap);
      ctx.fillStyle = hex;
      roundRect(ctx, x, y, sw, sw, 10, true);
    });

    ctx.font = 'italic 15px Arial';
    ctx.fillStyle = '#6b7280';
    ctx.font = '700 20px Arial';
    ctx.fillStyle = '#4f46e5';
    ctx.fillText('Find your season free: coloranalyzerquiz.com', 50, H-70);
    ctx.font = 'italic 15px Arial';
    ctx.fillStyle = '#6b7280';
    ctx.fillText('Generated with Color Analysis · colors run entirely in your browser', 50, H-40);

    var link = document.createElement('a');
    link.download = 'color-analysis-'+season.key+'-result.png';
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Result card downloaded!');
  }

  // Use the photo WITH whatever color you've applied in "Try A Color On Your
  // Photo" (below), so the downloaded card always matches what's on screen.
  var appliedPhotoUrl = result.photoDataUrl;
  var drapeCanvasEl = document.getElementById('drapeCanvas');
  if(result.photoDataUrl && drapeCanvasEl){
    try{ appliedPhotoUrl = drapeCanvasEl.toDataURL('image/png'); }
    catch(e){ appliedPhotoUrl = result.photoDataUrl; }
  }

  if(appliedPhotoUrl){
    var img = new Image();
    img.onload = function(){
      ctx.save();
      roundRectPath(ctx, W-260, 40, 200, 200, 20);
      ctx.clip();
      drawImageCover(ctx, img, W-260, 40, 200, 200);
      ctx.restore();
      drawPhoto();
    };
    img.onerror = drawPhoto;
    img.src = appliedPhotoUrl;
  } else {
    drawPhoto();
  }
}

/** Draw `img` into the destination box using object-fit:cover-style cropping. */
function drawImageCover(ctx, img, dx, dy, dw, dh){
  var ir = img.width / img.height, tr = dw / dh;
  var sx, sy, sw, sh;
  if(ir > tr){ sh = img.height; sw = sh * tr; sx = (img.width - sw) / 2; sy = 0; }
  else { sw = img.width; sh = sw / tr; sx = 0; sy = (img.height - sh) / 2; }
  // transparent PNGs (e.g. a background-removed or round-cut photo) would
  // read as black; put them on white like any photo viewer does
  ctx.save(); ctx.fillStyle = '#fff'; ctx.fillRect(dx, dy, dw, dh); ctx.restore();
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

function roundRectPath(ctx,x,y,w,h,r){
  ctx.beginPath();
  ctx.moveTo(x+r,y);
  ctx.arcTo(x+w,y,x+w,y+h,r);
  ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r);
  ctx.arcTo(x,y,x+w,y,r);
  ctx.closePath();
}
function roundRect(ctx,x,y,w,h,r,fill){
  roundRectPath(ctx,x,y,w,h,r);
  if(fill) ctx.fill();
}
function wrapText(ctx, text, x, y, maxWidth, lineHeight){
  var words = text.split(' ');
  var line = '';
  for(var n=0;n<words.length;n++){
    var testLine = line + words[n] + ' ';
    if(ctx.measureText(testLine).width > maxWidth && n > 0){
      ctx.fillText(line, x, y);
      line = words[n] + ' ';
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, y);
}

/* =========================================================
   6. FAVORITES (localStorage)
   ========================================================= */
var FAV_KEY = 'colorAnalysisFavorites';

function loadFavorites(){
  try{
    var raw = window.localStorage.getItem(FAV_KEY);
    return raw ? JSON.parse(raw) : [];
  }catch(e){ return []; }
}
function saveFavorites(list){
  try{ window.localStorage.setItem(FAV_KEY, JSON.stringify(list)); }
  catch(e){ /* private browsing or storage disabled, fail silently */ }
}
function isFavorited(result){
  if(!result) return false;
  return loadFavorites().some(function(f){ return f.hex === result.hex; });
}
function toggleFavorite(result){
  if(!result) return;
  var list = loadFavorites();
  var idx = list.findIndex(function(f){ return f.hex === result.hex; });
  if(idx > -1){
    list.splice(idx,1);
    showToast('Removed from favorites');
  } else {
    list.unshift({
      hex: result.hex,
      season: result.season,
      savedAt: new Date().toISOString()
    });
    list = list.slice(0,12);
    showToast('Saved to favorites');
  }
  saveFavorites(list);
  document.getElementById('favoriteBtn').innerHTML = isFavorited(result) ? icon('heart') + ' Saved to Favorites' : icon('heartOutline') + ' Add to Favorites';
  renderFavorites();
}
function removeFavorite(hex){
  var list = loadFavorites().filter(function(f){ return f.hex !== hex; });
  saveFavorites(list);
  renderFavorites();
  if(state.lastResult && state.lastResult.hex === hex){
    document.getElementById('favoriteBtn').innerHTML = icon('heartOutline') + ' Add to Favorites';
  }
}
function renderFavorites(){
  var mount = document.getElementById('favoritesMount');
  var list = loadFavorites();
  // Only show the Favorites section once something has been saved.
  var favSection = document.getElementById('favorites');
  if(favSection) favSection.hidden = !list.length;
  if(!list.length){
    mount.innerHTML = '';
    return;
  }
  var grid = document.createElement('div');
  grid.className = 'fav-grid';
  list.forEach(function(f){
    var season = SEASONS[f.season];
    var card = document.createElement('div');
    card.className = 'fav-card';
    var swatchesHtml = season.best.slice(0,6).map(function(c){ return '<span style="background:'+c+'"></span>'; }).join('');
    card.innerHTML =
      '<div class="fav-top"><strong>'+icon(season.icon)+' '+season.name+'</strong><button class="fav-remove" data-hex="'+f.hex+'">Remove</button></div>'+
      '<div class="fav-swatches">'+swatchesHtml+'</div>'+
      '<div style="font-family:ui-monospace,monospace;font-size:12.5px;color:#4b5563;">'+f.hex+'</div>';
    grid.appendChild(card);
  });
  mount.innerHTML = '';
  mount.appendChild(grid);
  grid.querySelectorAll('.fav-remove').forEach(function(btn){
    btn.addEventListener('click', function(){ removeFavorite(btn.dataset.hex); });
  });
}

/* =========================================================
   7. SEASON EXPLORER (tabs)
   ========================================================= */
var SEASON_ACCENT = { spring:'pink', summer:'indigo', autumn:'amber', winter:'teal' };
function buildSeasonExplorer(){
  var tabsWrap = document.getElementById('seasonTabs');
  SEASON_ORDER.forEach(function(key, i){
    var s = SEASONS[key];
    var tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'season-tab tc-'+SEASON_ACCENT[key];
    tab.id = 'tab-'+key;
    tab.setAttribute('role','tab');
    tab.setAttribute('aria-selected', key === state.activeSeasonTab ? 'true':'false');
    tab.setAttribute('aria-controls','season-panel');
    tab.innerHTML = icon(s.icon) + ' ' + s.name;
    tab.addEventListener('click', function(){ setActiveSeasonTab(key); });
    tabsWrap.appendChild(tab);
  });
  renderSeasonCard(state.activeSeasonTab);
}
function setActiveSeasonTab(key){
  state.activeSeasonTab = key;
  document.querySelectorAll('.season-tab').forEach(function(t){
    t.setAttribute('aria-selected', t.id === 'tab-'+key ? 'true':'false');
  });
  renderSeasonCard(key);
}
function renderSeasonCard(key){
  var s = SEASONS[key];
  var mount = document.getElementById('seasonCardMount');
  var customColors = getCustomColorsFor(key);
  var bestSw = s.best.concat(customColors).map(function(c){
    var isCustom = customColors.indexOf(c) !== -1;
    return '<div class="swatch'+(isCustom?' is-custom':'')+'" tabindex="0" role="button" aria-label="'+c+(isCustom?', your added color':'')+', click to add to Your Best Colors and copy">'+
      '<div class="sw-color" style="background:'+c+'"></div><div class="sw-label">'+c+(isCustom?' '+icon('star',13):'')+'</div>'+
      '<div class="copied-badge">Added!</div>'+
      (isCustom ? '<button type="button" class="swatch-remove" aria-label="Remove your added color '+c+'" data-hex="'+c+'">×</button>' : '')+
    '</div>';
  }).join('');
  var avoidSw = s.avoid.map(function(c){ return '<div class="swatch" tabindex="0" role="button" aria-label="Avoid '+c+', click to copy"><div class="sw-color" style="background:'+c+'"></div><div class="sw-label">'+c+'</div><div class="copied-badge">Copied!</div></div>'; }).join('');
  mount.innerHTML =
    '<div class="season-card tc-'+SEASON_ACCENT[key]+'" id="season-panel" role="tabpanel" aria-labelledby="tab-'+key+'">'+
      '<div class="season-card-top">'+
        '<div class="season-card-head"><span class="season-card-icon" aria-hidden="true">'+icon(s.icon,24)+'</span><div><h3>'+s.name+' <span class="season-pill">'+s.tagline+'</span></h3><p class="season-sub">'+s.desc+'</p></div></div>'+
        '<button class="btn btn-primary btn-sm" id="thisIsMySeason" data-key="'+key+'">This Is My Season →</button>'+
      '</div>'+
      '<div class="palette-block">'+
        '<h3>'+icon('palette',20)+' Best Colors</h3><p class="add-color-hint">Click any color you like, it copies to your clipboard and joins "Your Best Colors" in your results.</p><div class="palette-row" id="seasonBestRow">'+bestSw+'</div>'+
        '<h3>'+icon('cancel',20)+' Colors To Avoid</h3><div class="palette-row avoid-row">'+avoidSw+'</div>'+
        '<div class="tips-grid">'+
          '<div class="tip-card"><p class="tip-title">'+icon('ring')+' Best Metals</p><p>'+s.metals+'</p></div>'+
          '<div class="tip-card"><p class="tip-title">'+icon('lipstick')+' Makeup Tone</p><p>'+s.makeup+'</p></div>'+
          '<div class="tip-card"><p class="tip-title">'+icon('dress')+' Styling Tip</p><p>'+s.styling+'</p></div>'+
          '<div class="tip-card"><p class="tip-title">'+icon('neutral')+' Best Neutrals</p><p>'+s.neutrals+'</p></div>'+
        '</div>'+
      '</div>'+
    '</div>';

  // Best-color swatches: clicking one both copies it AND saves it into this
  // season's personal palette (localStorage), so it shows up as a real,
  // removable swatch in "Your Best Colors" the next time that season's
  // results are viewed, exactly like the quiz results' own Add Color tool.
  document.getElementById('seasonBestRow').querySelectorAll('.swatch').forEach(function(sw){
    sw.addEventListener('click', function(e){
      if(e.target.classList.contains('swatch-remove')) return;
      var hex = sw.querySelector('.sw-label').textContent.trim();
      silentCopyToClipboard(hex);
      var added = addCustomColorFor(key, hex);
      if(added){
        showToast('Added ' + hex + ' to ' + s.name + '’s Best Colors (and copied it too)!');
      } else if(s.best.indexOf(hex) !== -1){
        showToast('Copied ' + hex + ', already one of ' + s.name + '’s best colors!');
      } else {
        showToast('Copied ' + hex + ' to clipboard');
      }
      sw.classList.add('copied');
      setTimeout(function(){ sw.classList.remove('copied'); }, 1000);
      renderSeasonCard(key);
      if(state.lastResult && state.lastResult.season === key) refreshPaletteRows();
    });
    sw.addEventListener('keydown', function(e){
      if(e.key==='Enter' || e.key===' '){ e.preventDefault(); sw.click(); }
    });
  });

  mount.querySelectorAll('#seasonBestRow .swatch-remove').forEach(function(rm){
    rm.addEventListener('click', function(e){
      e.stopPropagation();
      var hex = rm.dataset.hex;
      removeCustomColorFor(key, hex);
      showToast('Removed ' + hex + ' from ' + s.name + '’s Best Colors');
      renderSeasonCard(key);
      if(state.lastResult && state.lastResult.season === key) refreshPaletteRows();
    });
  });

  mount.querySelectorAll('.avoid-row .swatch').forEach(function(sw){
    sw.addEventListener('click', function(){
      var hex = sw.querySelector('.sw-label').textContent;
      copyToClipboard(hex);
      sw.classList.add('copied');
      setTimeout(function(){ sw.classList.remove('copied'); }, 1000);
    });
    sw.addEventListener('keydown', function(e){
      if(e.key==='Enter' || e.key===' '){ e.preventDefault(); sw.click(); }
    });
  });

  document.getElementById('thisIsMySeason').addEventListener('click', function(){
    var seasonKey = this.dataset.key;
    var s2 = SEASONS[seasonKey];
    var fakeRgb = hexToRgb(s2.best[0]);
    var fakeResult = {
      rgb: fakeRgb,
      hex: rgbToHex(fakeRgb[0],fakeRgb[1],fakeRgb[2]),
      hsl: rgbToHsl(fakeRgb[0],fakeRgb[1],fakeRgb[2]),
      cmyk: rgbToCmyk(fakeRgb[0],fakeRgb[1],fakeRgb[2]),
      classification:{undertone: (seasonKey==='spring'||seasonKey==='autumn') ? 'Warm':'Cool'},
      season: seasonKey,
      photoDataUrl: ''
    };
    state.lastResult = fakeResult;
    renderResults(fakeResult);
    document.getElementById('resultPhoto').style.display = 'none';
    document.getElementById('quiz').scrollIntoView({behavior:'smooth'});
    goToStage(4);
    showToast('Loaded the '+s2.name+' palette');
  });
}
function hexToRgb(hex){
  hex = hex.replace('#','');
  return [parseInt(hex.substring(0,2),16), parseInt(hex.substring(2,4),16), parseInt(hex.substring(4,6),16)];
}


/* =========================================================
   9. NEWSLETTER (client-side validation only, no real backend)
   ========================================================= */
function wireNewsletter(){
  var form = document.getElementById('newsletterForm');
  var input = document.getElementById('newsletterEmail');
  var msg = document.getElementById('newsletterMsg');
  if(!form || !input || !msg) return; // newsletter removed from the homepage
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var val = input.value.trim();
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(val)){
      msg.style.color = '#ffffff';
      msg.textContent = 'Please enter a valid email address.';
      input.setAttribute('aria-invalid','true');
      return;
    }
    input.setAttribute('aria-invalid','false');
    msg.style.color = '#ffffff';
    msg.textContent = 'Thanks for subscribing! (Demo only, connect a real email service to go live.)';
    // NOTE: For production, replace this with a real API call, e.g.:
    // fetch('/api/subscribe', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({email: val})});
    form.reset();
  });
}

/* =========================================================
   10. COLOR HARMONY GENERATOR
   ========================================================= */
function isValidHex(v){ return /^#[0-9A-F]{6}$/i.test(v); }
function normalizeHex(v){
  v = (v || '').trim();
  if(v && v[0] !== '#') v = '#' + v;
  return v.toUpperCase();
}

function wireHarmony(){
  var picker = document.getElementById('harmonyColorPicker');
  var hexInput = document.getElementById('harmonyHexInput');
  var genBtn = document.getElementById('harmonyGenerateBtn');
  if(!picker) return;

  function applyFromHexInput(){
    var v = normalizeHex(hexInput.value);
    if(isValidHex(v)){
      hexInput.value = v;
      picker.value = v;
      renderHarmony(v);
      applyColorToPhoto(v);
    } else {
      showToast('Please enter a valid 6-digit hex color, e.g. #4F46E5');
      hexInput.value = picker.value.toUpperCase();
    }
  }

  picker.addEventListener('input', function(){
    hexInput.value = picker.value.toUpperCase();
    renderHarmony(picker.value);
  });
  hexInput.addEventListener('change', applyFromHexInput);
  hexInput.addEventListener('keydown', function(e){
    if(e.key === 'Enter'){ e.preventDefault(); applyFromHexInput(); }
  });
  genBtn.addEventListener('click', applyFromHexInput);

  renderHarmony(picker.value.toUpperCase());
  renderHarmonyQuickpicks();
  applyColorToPhoto(picker.value.toUpperCase());
}

function renderHarmonyQuickpicks(){
  var row = document.getElementById('harmonyQuickRow');
  if(!row) return;
  var colors = state.lastResult
    ? SEASONS[state.lastResult.season].best.slice(0, 8)
    : SEASON_ORDER.map(function(k){ return SEASONS[k].best[0]; });
  row.innerHTML = '';
  colors.forEach(function(hex){
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'harmony-quick-swatch';
    b.style.background = hex;
    b.title = hex;
    b.setAttribute('aria-label', 'Use ' + hex + ' as the base color');
    b.addEventListener('click', function(){
      document.getElementById('harmonyColorPicker').value = hex;
      document.getElementById('harmonyHexInput').value = hex;
      renderHarmony(hex);
      applyColorToPhoto(hex);
    });
    row.appendChild(b);
  });
}

function renderHarmony(hex){
  hex = normalizeHex(hex);
  if(!isValidHex(hex)) return;
  var scheme = generateHarmony(hex);
  var mount = document.getElementById('harmonyResults');
  if(!mount) return;

  function renderGroup(label, desc, colors){
    var items = [hex].concat(colors);
    var html = items.map(function(c, i){
      var isBase = i === 0;
      return '<button type="button" class="hg-sw harmony-swatch" data-hex="'+c+'" aria-label="'+c+(isBase?' (base color)':'')+'. Try it on the photo and copy the hex code">'+
        '<span class="hg-sw-color" style="background:'+c+'"></span>'+
        '<span class="hg-sw-label">'+c+(isBase?'<small>Base</small>':'')+'</span>'+
        '<span class="hg-sw-done" aria-hidden="true">Applied</span>'+
      '</button>';
    }).join('');
    return '<div class="harmony-group hg-card"><div class="hg-head"><h3>'+label+'</h3><p>'+desc+'</p></div><div class="hg-strip">'+html+'</div></div>';
  }

  mount.innerHTML =
    renderGroup('Complementary', 'Opposite on the wheel: bold contrast.', scheme.complementary) +
    renderGroup('Analogous', 'Neighbors on the wheel: calm and easy.', scheme.analogous) +
    renderGroup('Triadic', 'Evenly spaced: lively and balanced.', scheme.triadic) +
    renderGroup('Split-Complementary', 'Softer than complementary, still vivid.', scheme.splitComplementary);

  // Dots on the color wheel for the base and every harmony color.
  var wheel = document.getElementById('harmonyWheel');
  if(wheel){
    wheel.querySelectorAll('.hx-dot').forEach(function(d){ d.remove(); });
    var all = [hex].concat(scheme.complementary, scheme.analogous, scheme.triadic, scheme.splitComplementary);
    var seen = {};
    all.forEach(function(c, i){
      if(seen[c]) return; seen[c] = 1;
      var rgb = hexToRgb(c), hsl = rgbToHsl(rgb[0], rgb[1], rgb[2]);
      var ang = (hsl.h - 90) * Math.PI / 180;
      var dot = document.createElement('span');
      dot.className = 'hx-dot' + (i === 0 ? ' is-base' : '');
      dot.style.background = c;
      dot.style.left = (50 + 40 * Math.cos(ang)) + '%';
      dot.style.top = (50 + 40 * Math.sin(ang)) + '%';
      wheel.appendChild(dot);
    });
    var baseEl = document.getElementById('harmonyWheelBase');
    if(baseEl) baseEl.style.background = hex;
  }

  mount.querySelectorAll('.harmony-swatch').forEach(function(btn){
    btn.addEventListener('click', function(){
      copyToClipboard(btn.dataset.hex);
      applyColorToPhoto(btn.dataset.hex);
      btn.classList.add('copied');
      setTimeout(function(){ btn.classList.remove('copied'); }, 1000);
    });
  });
}

/* =========================================================
   11. GARMENT RECOLOR TOOL
   Finds the pixels that match a sampled "garment" color (your coat/shirt)
   and replaces just that color, keeping the original shading, folds and
   highlights intact, instead of drawing a flat shape over the photo.
   This is a pixel-color heuristic (hue + saturation matching in HSL
   space), not real garment/segmentation detection, so it works best on a
   single solid-colored garment that's visually distinct from the skin,
   hair and background behind it.
   ========================================================= */
var RECOLOR_HUE_TOLERANCE = 32;   // degrees on the color wheel
var RECOLOR_SAT_TOLERANCE = 38;   // percentage points
var RECOLOR_NEUTRAL_SAT_MAX = 15; // below this, treat the sampled color as "neutral" (white/grey/black garment)
var RECOLOR_LUM_TOLERANCE = 36;   // for neutral-garment matching

/** Draw the flat illustrative "drape" shape used only when there's no real photo to recolor. */
function drawIllustrativeDrape(ctx, W, H, hex){
  var topY = H * 0.62;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, H);
  ctx.lineTo(0, topY + 22);
  ctx.quadraticCurveTo(W * 0.5, topY - 20, W, topY + 22);
  ctx.lineTo(W, H);
  ctx.closePath();
  ctx.fillStyle = hex;
  ctx.globalAlpha = 0.94;
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.beginPath();
  ctx.moveTo(W*0.5 - 20, topY);
  ctx.lineTo(W*0.5, topY + 18);
  ctx.lineTo(W*0.5 + 20, topY);
  ctx.strokeStyle = 'rgba(0,0,0,.16)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

function drawGenericBust(ctx, W, H, hex){
  var grad = ctx.createLinearGradient(0,0,0,H);
  grad.addColorStop(0,'#f3e8ff'); grad.addColorStop(1,'#fce7f3');
  ctx.fillStyle = grad; ctx.fillRect(0,0,W,H);
  ctx.fillStyle = '#e8d3b8';
  ctx.beginPath();
  ctx.ellipse(W/2, H*0.32, W*0.20, H*0.22, 0, 0, Math.PI*2);
  ctx.fill();
  drawIllustrativeDrape(ctx, W, H, hex);
}

/** Sample the average color at a relative (0-1, 0-1) point on a canvas. */
function samplePixelFromCanvas(canvas, rx, ry){
  var ctx = canvas.getContext('2d', {willReadFrequently:true});
  var x = clamp(Math.round(rx*canvas.width), 0, canvas.width-1);
  var y = clamp(Math.round(ry*canvas.height), 0, canvas.height-1);
  var radius = Math.max(2, Math.round(canvas.width*0.025));
  var x0=clamp(x-radius,0,canvas.width-1), x1=clamp(x+radius,0,canvas.width-1);
  var y0=clamp(y-radius,0,canvas.height-1), y1=clamp(y+radius,0,canvas.height-1);
  var w=x1-x0+1, h=y1-y0+1;
  var data = ctx.getImageData(x0,y0,w,h).data;
  var r=0,g=0,b=0,count=0;
  for(var i=0;i<data.length;i+=4){ r+=data[i]; g+=data[i+1]; b+=data[i+2]; count++; }
  return [Math.round(r/count), Math.round(g/count), Math.round(b/count)];
}

/** Load (and cache) the pristine, un-recolored version of the current result's photo. */
function loadOriginalPhoto(callback){
  if(!state.lastResult || !state.lastResult.photoDataUrl){ callback(null); return; }
  if(state.originalPhotoImg){ callback(state.originalPhotoImg); return; }
  var img = new Image();
  img.onload = function(){ state.originalPhotoImg = img; callback(img); };
  img.onerror = function(){ callback(null); };
  img.src = state.lastResult.photoDataUrl;
}

/** Two HSL colors are "the same cluster" if hue+saturation AND lightness are
 * close (or both count as neutral / low-saturation greys). The lightness
 * check matters even for hue-matching colors: skin and a garment can share
 * a hue family (e.g. both pinkish) while being very different tones, and
 * without gating on lightness too they'd wrongly merge into one "region". */
function colorsCluster(aHsl, bHsl){
  var aNeutral = aHsl.s < RECOLOR_NEUTRAL_SAT_MAX, bNeutral = bHsl.s < RECOLOR_NEUTRAL_SAT_MAX;
  if(aNeutral && bNeutral) return Math.abs(aHsl.l - bHsl.l) < 22;
  if(aNeutral !== bNeutral) return false;
  var hueDiff = Math.abs(aHsl.h - bHsl.h);
  if(hueDiff > 180) hueDiff = 360 - hueDiff;
  return hueDiff < 30 && Math.abs(aHsl.s - bHsl.s) < 35 && Math.abs(aHsl.l - bHsl.l) < 32;
}

/** A much STRICTER version of colorsCluster, used only for growing the
 * background flood fill from one grid cell into its immediate neighbor.
 * colorsCluster's looser tolerance is meant for judging "are these two
 * ALREADY-SAMPLED points the same region", a one-shot comparison, but
 * chaining that same loose tolerance step-by-step across a fine grid
 * lets the fill "leak": a smooth lighting gradient (or shadow/fold on a
 * garment) can drift a little at a time, cell to cell, until the region
 * has wandered from a light background all the way into a completely
 * different, much darker garment color a few steps later. Requiring each
 * individual step to be a close match keeps the fill inside one visually
 * flat region and stops it at real edges, while still tolerating the
 * ordinary pixel-to-pixel noise a flat studio background has. */
function regionAdjacent(aHsl, bHsl){
  var aNeutral = aHsl.s < RECOLOR_NEUTRAL_SAT_MAX, bNeutral = bHsl.s < RECOLOR_NEUTRAL_SAT_MAX;
  if(aNeutral && bNeutral) return Math.abs(aHsl.l - bHsl.l) < 9;
  if(aNeutral !== bNeutral) return false;
  var hueDiff = Math.abs(aHsl.h - bHsl.h);
  if(hueDiff > 180) hueDiff = 360 - hueDiff;
  return hueDiff < 12 && Math.abs(aHsl.s - bHsl.s) < 14 && Math.abs(aHsl.l - bHsl.l) < 11;
}

/** The HSL of the skin/hair colors already sampled in Stage 2, so garment
 * and background detection can both avoid mistaking a face for "the region". */
function knownSkinHairHsl(){
  var knownHsl = [];
  if(state.samples){
    if(state.samples.skin) knownHsl.push(rgbToHsl(state.samples.skin.rgb[0], state.samples.skin.rgb[1], state.samples.skin.rgb[2]));
    if(state.samples.hair) knownHsl.push(rgbToHsl(state.samples.hair.rgb[0], state.samples.hair.rgb[1], state.samples.hair.rgb[2]));
  }
  return knownHsl;
}

/** Shared by initClothingSample/initBackgroundSample: throws out any
 * candidate point that clearly matches a known skin/hair tone, clusters
 * what's left by color, and returns the biggest cluster's average position
 * + color, a solid region usually covers more of the grid than any one
 * stray patch does. */
function pickBiggestClusterSample(candidates, knownHsl){
  var filtered = knownHsl.length ? candidates.filter(function(c){
    return !knownHsl.some(function(k){ return colorsCluster(c.hsl, k); });
  }) : candidates;
  var pool = filtered.length >= 3 ? filtered : candidates;

  // Compare each new point to a cluster's RUNNING AVERAGE color, not to
  // whichever point happened to be added to it first. A real garment
  // has natural shading across it (a lit lapel vs. a shadowed fold), and
  // comparing everything back to one fixed first sample fragments that
  // single physical region into several small clusters the moment the
  // shading drifts past the tolerance from that one point, letting a
  // smaller but more uniform patch (a shirt sliver, say) outnumber the
  // garment purely on a clustering technicality. Letting the reference
  // drift with the cluster's own average absorbs gradual shading while
  // still keeping genuinely different colors (a white shirt, a grey tie)
  // in their own clusters.
  var clusters = [];
  pool.forEach(function(c){
    var best = null, bestScore = Infinity;
    clusters.forEach(function(cl){
      if(!colorsCluster(c.hsl, cl.avgHsl)) return;
      var score = Math.abs(c.hsl.h - cl.avgHsl.h) + Math.abs(c.hsl.s - cl.avgHsl.s) + Math.abs(c.hsl.l - cl.avgHsl.l);
      if(score < bestScore){ bestScore = score; best = cl; }
    });
    if(best){
      best.members.push(c);
      best.sum[0] += c.rgb[0]; best.sum[1] += c.rgb[1]; best.sum[2] += c.rgb[2];
      var n = best.members.length;
      best.avgHsl = rgbToHsl(best.sum[0]/n, best.sum[1]/n, best.sum[2]/n);
    } else {
      clusters.push({ members:[c], sum:[c.rgb[0], c.rgb[1], c.rgb[2]], avgHsl: c.hsl });
    }
  });
  clusters.sort(function(a,b){ return b.members.length - a.members.length; });

  var winners = clusters[0].members;
  var sum = [0,0,0], sx=0, sy=0;
  winners.forEach(function(m){ sum[0]+=m.rgb[0]; sum[1]+=m.rgb[1]; sum[2]+=m.rgb[2]; sx+=m.x; sy+=m.y; });
  var n2 = winners.length;
  return {
    x: sx/n2, y: sy/n2,
    rgb: [Math.round(sum[0]/n2), Math.round(sum[1]/n2), Math.round(sum[2]/n2)]
  };
}

/**
 * Builds a fine grid of averaged colors across the whole photo, then
 * flood-fills "background" inward from the TOP of the frame (and the
 * upper portion of the left/right edges) using local color similarity
 * between neighboring cells, not a fixed set of guessed coordinates.
 *
 * Why the top (and not all four edges): in a headshot/portrait crop the
 * bottom of the frame is almost always the subject's chest/coat, not
 * background, so seeding from the bottom would flood-fill the ENTIRE
 * garment as "background" the moment it's a single solid color. The top
 * of the frame (above the head) and the upper sides are reliably
 * background in virtually any portrait framing, so growing outward from
 * there, following actual color continuity rather than an assumed
 * shape, finds the real background region regardless of how the photo
 * is cropped, zoomed or off-center. Everything the flood fill can't
 * reach from up there is "foreground" (face, hair, coat, shirt, tie);
 * excluding the already-known skin/hair tones from that leaves the
 * garment. This is still a color heuristic, not real segmentation, but
 * it adapts to the photo's actual layout instead of assuming one.
 */
function buildRegionMap(img, W, H){
  var off = document.createElement('canvas');
  off.width = W; off.height = H;
  drawImageCover(off.getContext('2d'), img, 0, 0, W, H);
  var ctx = off.getContext('2d', {willReadFrequently:true});
  var data = ctx.getImageData(0, 0, W, H).data;

  var cols = 46, rows = 56;
  var cellW = W / cols, cellH = H / rows;
  var cells = new Array(cols * rows);
  for(var r=0; r<rows; r++){
    for(var c=0; c<cols; c++){
      var cx = (c + 0.5) * cellW, cy = (r + 0.5) * cellH;
      var x0 = clamp(Math.round(cx - cellW*0.4), 0, W-1), x1 = clamp(Math.round(cx + cellW*0.4), 0, W-1);
      var y0 = clamp(Math.round(cy - cellH*0.4), 0, H-1), y1 = clamp(Math.round(cy + cellH*0.4), 0, H-1);
      var sr=0, sg=0, sb=0, n=0;
      for(var yy=y0; yy<=y1; yy++){
        for(var xx=x0; xx<=x1; xx++){
          var idx = (yy*W + xx) * 4;
          sr += data[idx]; sg += data[idx+1]; sb += data[idx+2]; n++;
        }
      }
      var rgb = [Math.round(sr/n), Math.round(sg/n), Math.round(sb/n)];
      cells[r*cols+c] = { x:(c+0.5)/cols, y:(r+0.5)/rows, rgb:rgb, hsl: rgbToHsl(rgb[0], rgb[1], rgb[2]) };
    }
  }

  // Pure color-continuity flood fill, deliberately NOT gated on the
  // Stage-2 skin/hair sample here. A warm/beige studio background can
  // land very close to a warm skin tone in hue+lightness, differing
  // mainly in saturation; gating the fill on "does this look like skin"
  // was throwing out real background cells near the corners whenever
  // that happened, leaving unfilled beige "islands" that then got
  // mistaken for foreground. Hair/skin still won't falsely join the
  // background region on their own merits: they're reliably darker or
  // higher-saturation than the connected background around them, so the
  // color-similarity check alone keeps the fill out of the face and hair.
  var isBg = new Array(cols*rows).fill(false);
  var queue = [];
  var bgSumR = 0, bgSumG = 0, bgSumB = 0, bgCount = 0;
  function seed(i){
    if(isBg[i]) return;
    isBg[i] = true;
    queue.push(i);
    bgSumR += cells[i].rgb[0]; bgSumG += cells[i].rgb[1]; bgSumB += cells[i].rgb[2]; bgCount++;
  }
  for(var c0=0; c0<cols; c0++){ seed(c0); seed(cols + c0); } // top 2 rows
  var sideRows = Math.round(rows * 0.45); // upper ~45% of the side edges
  for(var r0=0; r0<sideRows; r0++){
    seed(r0*cols); seed(r0*cols + 1);
    seed(r0*cols + cols-1); seed(r0*cols + cols-2);
  }

  var qi = 0;
  while(qi < queue.length){
    var i = queue[qi++];
    var r2 = Math.floor(i / cols), c2 = i % cols;
    var here = cells[i];
    // Also compare each candidate to the background region's running
    // average color (not just its one immediate neighbor). A gradual
    // vignette still passes this since the average drifts slowly with
    // it, but a garment reached only through a chain of small
    // step-by-step nudges won't, it'll have wandered far from the
    // region's overall average long before it's actually reached.
    var avgHsl = rgbToHsl(bgSumR/bgCount, bgSumG/bgCount, bgSumB/bgCount);
    var neighbors = [[r2-1,c2], [r2+1,c2], [r2,c2-1], [r2,c2+1]];
    for(var k=0; k<neighbors.length; k++){
      var nr = neighbors[k][0], nc = neighbors[k][1];
      if(nr<0 || nr>=rows || nc<0 || nc>=cols) continue;
      var ni = nr*cols + nc;
      if(isBg[ni]) continue;
      if(regionAdjacent(here.hsl, cells[ni].hsl) && regionAdjacent(avgHsl, cells[ni].hsl)) seed(ni);
    }
  }

  return { cells:cells, isBg:isBg, cols:cols, rows:rows };
}

/** Finds roughly where the shoulders start: the topmost row where BOTH
 * the far-left and far-right columns are foreground (not background) for
 * several rows in a row. A head is narrower than the frame, so its rows
 * still show background at the outer edges; shoulders/a coat are wide
 * enough to reach edge-to-edge. This sidesteps color entirely, no
 * amount of a garment happening to share a hair-like or skin-like tone
 * can fool a purely geometric "how wide is the foreground here" check,
 * which is what a color-only hair/skin exclusion was vulnerable to
 * (dark hair and a dark coat are often nearly the same color). Falls
 * back to an approximate midpoint if the frame never clearly widens
 * (e.g. a very loose/wide crop where background remains beside the
 * shoulders too). */
function findShoulderLine(map){
  var cols = map.cols, rows = map.rows;
  var widths = new Array(rows);
  for(var r=0; r<rows; r++){
    var w = 0;
    for(var c=0; c<cols; c++){ if(!map.isBg[r*cols+c]) w++; }
    widths[r] = w;
  }
  // The neck/chin is the narrowest point of the silhouette; shoulders
  // flare out wider than it. Find that narrowest width in the plausible
  // neck/chin band, then walk down from there to the first point the
  // foreground has clearly started widening past it, that's the top of
  // the shoulder slope, not the row where it finally reaches edge-to-edge
  // (which can be well below the actual shoulder line on a tighter crop).
  var bandStart = Math.round(rows * 0.25), bandEnd = Math.round(rows * 0.65);
  var neckWidth = null;
  for(var r2=bandStart; r2<bandEnd; r2++){
    if(widths[r2] > 0 && (neckWidth === null || widths[r2] < neckWidth)) neckWidth = widths[r2];
  }
  if(!neckWidth) return 0.55;
  var threshold = neckWidth * 1.3, needed = 2, streak = 0;
  for(var r3=bandStart; r3<rows; r3++){
    if(widths[r3] >= threshold){
      streak++;
      if(streak >= needed) return Math.max(0, r3 - needed + 1) / rows;
    } else {
      streak = 0;
    }
  }
  return 0.55;
}

/** The region NOT reachable from the top/upper-sides background flood
 * fill is the subject, face, hair, coat/shirt/tie. Restricting to cells
 * at/below the shoulder line (see findShoulderLine) keeps this to the
 * garment even when the coat happens to share a similar dark tone with
 * the hair; excluding the already-sampled skin tone on top of that
 * catches any bit of neck/chest visible through an open collar. A solid
 * coat/blazer usually covers more of what's left than a tie or
 * shirt-collar sliver does, so the biggest cluster is the garment. */
function initClothingSample(img, W, H){
  var map = buildRegionMap(img, W, H);
  var shoulderY = findShoulderLine(map);
  state.shoulderY = shoulderY;
  var fgCandidates = [];
  for(var i=0; i<map.cells.length; i++){
    if(!map.isBg[i] && map.cells[i].y >= shoulderY) fgCandidates.push(map.cells[i]);
  }
  if(fgCandidates.length < 3){
    fgCandidates = [];
    for(var j=0; j<map.cells.length; j++){ if(!map.isBg[j]) fgCandidates.push(map.cells[j]); }
  }
  // Deliberately NOT excluding the Stage-2 "known skin" tone here: the
  // shoulder line above already keeps this to the torso, and the
  // Stage-2 skin sample is just one point that itself won't always be
  // accurate, if it happens to land close to the garment's own color
  // (a dark coat and a mis-sampled "skin" reading can coincide), using
  // it to exclude candidates would wrongly throw out the actual coat.
  // A stray bit of neck skin below the shoulder line is a small minority
  // of the area compared to the garment, so the biggest-cluster pick
  // below naturally favors the coat anyway.
  state.clothingSample = pickBiggestClusterSample(fgCandidates.length ? fgCandidates : map.cells, []);
}

/** The region the flood fill in buildRegionMap reaches from the top/upper
 * sides of the frame IS the background, grown from actual color
 * continuity instead of guessed coordinates, so it adapts to however the
 * photo happens to be framed. Used when recolorMode is 'background'.
 * (No skin/hair filtering here: the connectivity mask has already
 * isolated the real background, and filtering it further by "does this
 * resemble skin" is exactly what let a warm-toned background get
 * mistaken for skin in some photos, see buildRegionMap above.) */
function initBackgroundSample(img, W, H){
  var map = buildRegionMap(img, W, H);
  var bgCandidates = [];
  for(var i=0; i<map.cells.length; i++){ if(map.isBg[i]) bgCandidates.push(map.cells[i]); }
  state.bgSample = pickBiggestClusterSample(bgCandidates.length ? bgCandidates : map.cells, []);
}

/** Recolor every pixel in `canvas` whose color is close to `seedRgb`,
 * replacing its hue/saturation with `targetHex` while keeping each
 * pixel's own lightness so shading, folds and highlights are preserved.
 * Returns the fraction (0-1) of pixels that were meaningfully changed,
 * so the caller can warn the user when almost nothing matched. */
function recolorRegion(canvas, seedRgb, targetHex, opts){
  opts = opts || {};
  var avoid = opts.avoid || [];
  var W = canvas.width, H = canvas.height;
  var ctx = canvas.getContext('2d', {willReadFrequently:true});
  var imgData = ctx.getImageData(0, 0, W, H);
  var data = imgData.data;

  var seedHsl = rgbToHsl(seedRgb[0], seedRgb[1], seedRgb[2]);
  var targetRgb = hexToRgb(targetHex);
  var targetHsl = rgbToHsl(targetRgb[0], targetRgb[1], targetRgb[2]);
  var seedIsNeutral = seedHsl.s < RECOLOR_NEUTRAL_SAT_MAX;
  var matchedPixels = 0, totalPixels = data.length / 4;
  var scores = opts.smooth ? new Float32Array(totalPixels) : null;

  for(var i=0; i<data.length; i+=4){
    var r=data[i], g=data[i+1], b=data[i+2];
    var hsl = rgbToHsl(r,g,b);
    var matchScore;

    if(seedIsNeutral){
      // white/grey/black garments: hue is meaningless, match on lightness + low saturation instead
      matchScore = hsl.s > 28 ? 0 : clamp(1 - Math.abs(hsl.l - seedHsl.l)/RECOLOR_LUM_TOLERANCE, 0, 1);
    } else {
      var hueDiff = Math.abs(hsl.h - seedHsl.h);
      if(hueDiff > 180) hueDiff = 360 - hueDiff;
      var loose = opts.loose ? 1.6 : 1;
      var hueScore = clamp(1 - hueDiff/(RECOLOR_HUE_TOLERANCE*loose), 0, 1);
      var satScore = clamp(1 - Math.abs(hsl.s - seedHsl.s)/(RECOLOR_SAT_TOLERANCE*loose), 0, 1);
      // Soft falloff (not a hard cutoff) near deep-shadow/blown-highlight folds,
      // so the darkest/brightest parts of the garment still pick up the color
      // instead of being left as untouched patches.
      var extremesPenalty = 1;
      if(hsl.l < 8) extremesPenalty = clamp(hsl.l / 8, 0.2, 1);
      else if(hsl.l > 94) extremesPenalty = clamp((100 - hsl.l) / 6, 0.2, 1);
      matchScore = hueScore * satScore * extremesPenalty;
      if(opts.lumGate){
        // a garment's shading varies, but skin is usually much lighter or
        // darker than the coat, so lightness keeps the face out
        var dl = Math.abs(hsl.l - seedHsl.l);
        matchScore *= opts.loose ? clamp(1 - (dl - 34) / 34, 0, 1) : clamp(1 - (dl - 24) / 30, 0, 1);
      }
    }
    if(matchScore > 0.02 && avoid.length){
      // a pixel that looks more like the person's skin or hair than like
      // the garment is never recolored
      var dSeed = colorDist(r, g, b, seedRgb);
      for(var k = 0; k < avoid.length; k++){
        var av = avoid[k], f = av.ratio || 1;
        var dA = colorDist(r, g, b, av.rgb);
        var rel = dA / Math.max(dSeed, 1) / f;
        if(rel < 1.15){ matchScore *= clamp((rel - 0.85) / 0.3, 0, 1); }
      }
    }

    if(scores){ scores[i/4] = matchScore; continue; }
    if(matchScore > 0.02){
      matchedPixels++;
      var newL = clamp(hsl.l * 0.75 + targetHsl.l * 0.25, 4, 96); // mostly keep original shading
      var newRgb = hslToRgb(targetHsl.h, targetHsl.s, newL);
      data[i]   = Math.round(r + (newRgb[0]-r) * matchScore);
      data[i+1] = Math.round(g + (newRgb[1]-g) * matchScore);
      data[i+2] = Math.round(b + (newRgb[2]-b) * matchScore);
    }
  }
  if(scores){
    // fill small gaps (dark folds, shadows) inside the garment: a pixel
    // surrounded by matched pixels is treated as part of it too
    var blurred = boxBlur(scores, W, H, Math.max(2, Math.round(W / 70)));
    for(var p2 = 0; p2 < totalPixels; p2++){
      var sc = Math.max(scores[p2], clamp((blurred[p2] - 0.25) * 1.6, 0, 1));
      if(sc <= 0.02) continue;
      matchedPixels++;
      var o = p2 * 4, rr = data[o], gg = data[o+1], bb = data[o+2];
      var h2 = rgbToHsl(rr, gg, bb);
      var nl = clamp(h2.l * 0.75 + targetHsl.l * 0.25, 4, 96);
      var nr = hslToRgb(targetHsl.h, targetHsl.s, nl);
      data[o]   = Math.round(rr + (nr[0]-rr) * sc);
      data[o+1] = Math.round(gg + (nr[1]-gg) * sc);
      data[o+2] = Math.round(bb + (nr[2]-bb) * sc);
    }
  }
  ctx.putImageData(imgData, 0, 0);
  return matchedPixels / totalPixels;
}

/** Simple separable box blur over a W x H score array. */
function boxBlur(src, W, H, r){
  var tmp = new Float32Array(src.length), out = new Float32Array(src.length);
  var win = 2 * r + 1;
  for(var y = 0; y < H; y++){
    var acc = 0, row = y * W;
    for(var x = -r; x <= r; x++) acc += src[row + clamp(x, 0, W - 1)];
    for(var x2 = 0; x2 < W; x2++){
      tmp[row + x2] = acc / win;
      acc += src[row + clamp(x2 + r + 1, 0, W - 1)] - src[row + clamp(x2 - r, 0, W - 1)];
    }
  }
  for(var x3 = 0; x3 < W; x3++){
    var acc2 = 0;
    for(var y2 = -r; y2 <= r; y2++) acc2 += tmp[clamp(y2, 0, H - 1) * W + x3];
    for(var y3 = 0; y3 < H; y3++){
      out[y3 * W + x3] = acc2 / win;
      acc2 += tmp[clamp(y3 + r + 1, 0, H - 1) * W + x3] - tmp[clamp(y3 - r, 0, H - 1) * W + x3];
    }
  }
  return out;
}

function colorDist(r, g, b, c){
  var dr = r - c[0], dg = g - c[1], db = b - c[2];
  return Math.sqrt(dr*dr*0.3 + dg*dg*0.59 + db*db*0.11) * 1.7;
}

function drawClothingMarker(ctx, W, H){
  if(!state.clothingSample) return;
  var x = state.clothingSample.x * W, y = state.clothingSample.y * H;
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, 8, 0, Math.PI*2);
  ctx.fillStyle = 'rgba(255,255,255,.85)';
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#4f46e5';
  ctx.stroke();
  ctx.restore();
}

/* =========================================================
   PHOTO STUDIO: outfit color + background
   The photo is never uploaded. Outfit color uses the garment color match
   (recolorRegion) limited to the person and to below the shoulders, so the
   face and the background never change. Background uses an on-device
   person cutout (MediaPipe selfie segmentation, self-hosted under
   /vendor/selfie-seg/, loaded only once a result is shown).
   ========================================================= */
var STUDIO_CANVAS_IDS = ['drapeCanvas', 'harmonyCanvas'];
var SEG_BASE = '/vendor/selfie-seg/';
var BG_COLOR_PRESETS = [
  { label: 'White', hex: '#FFFFFF' },
  { label: 'Soft grey', hex: '#E5E7EB' },
  { label: 'Cream', hex: '#F3EBDD' },
  { label: 'Blush', hex: '#F4D9D6' },
  { label: 'Sky', hex: '#D6E6F5' },
  { label: 'Sage', hex: '#D9E4D3' },
  { label: 'Charcoal', hex: '#2B2D33' }
];
var BG_BACKDROPS = [
  { key: 'studio', label: 'Studio' },
  { key: 'warm', label: 'Warm glow' },
  { key: 'sky', label: 'Sky' },
  { key: 'season', label: 'Your season' }
];

function makeCanvas(W, H){ var c = document.createElement('canvas'); c.width = W; c.height = H; return c; }

/* ---------- person cutout (lazy) ---------- */
function loadScriptOnce(src, cb){
  if(window.SelfieSegmentation){ cb(true); return; }
  var existing = document.querySelector('script[data-seg]');
  if(existing){ existing.addEventListener('load', function(){ cb(true); }); existing.addEventListener('error', function(){ cb(false); }); return; }
  var s = document.createElement('script');
  s.src = src; s.async = true; s.setAttribute('data-seg', '1');
  s.onload = function(){ cb(!!window.SelfieSegmentation); };
  s.onerror = function(){ cb(false); };
  document.head.appendChild(s);
}

/** Builds state.seg.mask: a canvas (same framing as the studio canvases)
 * whose alpha is 255 on the person and 0 on the background. */
function ensurePersonMask(done){
  done = done || function(){};
  var photoKey = state.lastResult && state.lastResult.photoDataUrl;
  if(!photoKey){ done(false); return; }
  var seg = state.seg || (state.seg = { status: 'idle', waiters: [] });
  if(seg.key === photoKey && seg.status === 'ready'){ done(true); return; }
  if(seg.key === photoKey && seg.status === 'error'){ done(false); return; }
  seg.waiters.push(done);
  if(seg.key === photoKey && seg.status === 'loading') return;
  seg.key = photoKey; seg.status = 'loading'; seg.mask = null;
  setStudioBusy(true);

  function finish(ok){
    if(seg.key !== photoKey) return;
    seg.status = ok ? 'ready' : 'error';
    setStudioBusy(false);
    var w = seg.waiters; seg.waiters = [];
    w.forEach(function(fn){ try{ fn(ok); }catch(e){} });
  }

  loadOriginalPhoto(function(img){
    if(!img){ finish(false); return; }
    loadScriptOnce(SEG_BASE + 'selfie_segmentation.js', function(ok){
      if(!ok){ finish(false); return; }
      try{
        if(!state.segModel){
          state.segModel = new window.SelfieSegmentation({ locateFile: function(f){ return SEG_BASE + f; } });
          state.segModel.setOptions({ modelSelection: 0, selfieMode: false });
        }
        var W = 476, H = 560;
        var input = makeCanvas(W, H);
        drawImageCover(input.getContext('2d'), img, 0, 0, W, H);
        seg.round = looksRoundCropped(input);
        state.segModel.onResults(function(results){
          if(seg.key !== photoKey) return;
          try{
            var raw = makeCanvas(W, H);
            var rctx = raw.getContext('2d', { willReadFrequently: true });
            rctx.drawImage(results.segmentationMask, 0, 0, W, H);
            var d = rctx.getImageData(0, 0, W, H);
            var px = d.data, useAlpha = false;
            for(var i = 3; i < px.length; i += 4000){ if(px[i] < 250){ useAlpha = true; break; } }
            var covered = 0;
            for(var j = 0; j < px.length; j += 4){
              var v = (useAlpha ? px[j+3] : px[j]) / 255;
              if(v > 0.5) covered++;
              // keep the model's soft edge, only trim the faint halo (smoothstep 0.25..0.75)
              var t = clamp((v - 0.25) / 0.5, 0, 1);
              t = t * t * (3 - 2 * t);
              px[j] = 255; px[j+1] = 255; px[j+2] = 255; px[j+3] = Math.round(t * 255);
            }
            // no person found (e.g. a drawn sample face): don't cut anything out
            var share = covered / (W * H);
            if(share < 0.04 || share > 0.97){ finish(false); return; }
            keepMainPerson(px, W, H);
            // The body always continues to the bottom of the frame: fill each
            // column straight down from the first person pixel near the bottom,
            // so shoulders cut off by the frame edge are never lost.
            for(var cx = 0; cx < W; cx++){
              var startY = -1;
              for(var cy = Math.floor(H * 0.8); cy < H; cy++){
                if(px[(cy * W + cx) * 4 + 3] > 140){ startY = cy; break; }
              }
              if(startY < 0) continue;
              for(var fy = startY; fy < H; fy++){ px[(fy * W + cx) * 4 + 3] = 255; }
            }
            rctx.putImageData(d, 0, 0);
            // soften the edge a little so the cutout does not look jagged
            var soft = makeCanvas(W, H);
            var sctx = soft.getContext('2d');
            if('filter' in sctx){ sctx.filter = 'blur(1.6px)'; }
            sctx.drawImage(raw, 0, 0);
            seg.mask = soft;
            seg.head = findNeckFromMask(px, W, H);
            finish(true);
          }catch(e){ finish(false); }
        });
        state.segModel.send({ image: input }).catch(function(){ finish(false); });
      }catch(e){ finish(false); }
    });
  });
}

/** Estimates the chin line from the person cutout: the top of the head
 * plus about 1.45x the head width (measured across the upper head, above
 * the ears). The outfit recolor never goes above it, so the face and beard
 * stay untouched even when the outfit is a similar color. */
function findNeckFromMask(px, W, H){
  var widths = new Array(H);
  for(var y = 0; y < H; y++){
    var c = 0, row = y * W * 4;
    for(var x = 0; x < W; x++){ if(px[row + x*4 + 3] > 128) c++; }
    widths[y] = c;
  }
  var top = -1;
  for(var y1 = 0; y1 < H; y1++){ if(widths[y1] > W * 0.04){ top = y1; break; } }
  if(top < 0) return null;
  var a = Math.min(H - 1, top + Math.round(H * 0.08));
  var b = Math.min(H - 1, top + Math.round(H * 0.18));
  var list = [];
  for(var y2 = a; y2 <= b; y2++) list.push(widths[y2]);
  list.sort(function(p, q){ return p - q; });
  var headW = list[Math.floor(list.length / 2)] || 0;
  if(!headW) return null;
  var chin = top + headW * 1.45;
  // left/right edges of the head across the same band
  var left = W, right = 0;
  for(var y3 = a; y3 <= b; y3++){
    var row = y3 * W * 4;
    for(var x1 = 0; x1 < W; x1++){ if(px[row + x1*4 + 3] > 128){ if(x1 < left) left = x1; break; } }
    for(var x2 = W - 1; x2 >= 0; x2--){ if(px[row + x2*4 + 3] > 128){ if(x2 > right) right = x2; break; } }
  }
  return { chin: clamp(chin / H, 0.25, 0.92), left: left / W, right: right / W };
}

/** Drops small stray blobs from the cutout (bits of background the model
 * mistook for the person): keeps the biggest piece and anything touching
 * the bottom edge (the body). */
function keepMainPerson(px, W, H){
  var N = W * H, lab = new Int32Array(N), sizes = [0], touchBottom = [false], stack = [];
  for(var i = 0; i < N; i++){
    if(lab[i] || px[i*4+3] <= 128) continue;
    var id = sizes.length; sizes.push(0); touchBottom.push(false);
    lab[i] = id; stack.push(i);
    while(stack.length){
      var p = stack.pop(); sizes[id]++;
      var x = p % W, y = (p - x) / W;
      if(y === H - 1) touchBottom[id] = true;
      if(x > 0 && !lab[p-1] && px[(p-1)*4+3] > 128){ lab[p-1] = id; stack.push(p-1); }
      if(x < W-1 && !lab[p+1] && px[(p+1)*4+3] > 128){ lab[p+1] = id; stack.push(p+1); }
      if(y > 0 && !lab[p-W] && px[(p-W)*4+3] > 128){ lab[p-W] = id; stack.push(p-W); }
      if(y < H-1 && !lab[p+W] && px[(p+W)*4+3] > 128){ lab[p+W] = id; stack.push(p+W); }
    }
  }
  var biggest = 0;
  for(var k = 1; k < sizes.length; k++){ if(sizes[k] > biggest) biggest = sizes[k]; }
  for(var q = 0; q < N; q++){
    var l = lab[q];
    if(l && sizes[l] < biggest * 0.15 && !touchBottom[l]) px[q*4+3] = 0;
  }
  // soft (<=128) pixels next to removed blobs fade out on their own via the blur
}

/** True when the photo looks like a round (circle-cropped) picture: all four
 * corners are flat and light, unlike the middle. Backgrounds can only be
 * swapped inside the circle then, so the person is told why. */
function looksRoundCropped(canvas){
  var ctx = canvas.getContext('2d', { willReadFrequently: true });
  var W = canvas.width, H = canvas.height, s = Math.max(4, Math.round(W * 0.05));
  var corners = [[0,0],[W-s,0],[0,H-s],[W-s,H-s]], flat = 0;
  corners.forEach(function(c){
    var d = ctx.getImageData(c[0], c[1], s, s).data, sum = 0, sum2 = 0, n = 0, light = 0;
    for(var i = 0; i < d.length; i += 4){
      var v = (d[i] + d[i+1] + d[i+2]) / 3;
      sum += v; sum2 += v*v; n++;
      if(d[i+3] < 20 || v > 235) light++;
    }
    var mean = sum / n, sd = Math.sqrt(Math.max(0, sum2 / n - mean * mean));
    if(sd < 6 && light > n * 0.9) flat++;
  });
  return flat >= 3;
}

function setStudioBusy(on){
  var el = document.getElementById('studioBusy');
  if(el) el.hidden = !on;
}

/* ---------- backgrounds ---------- */
function drawBackdrop(ctx, W, H, bg){
  if(bg.type === 'color'){
    ctx.fillStyle = bg.hex; ctx.fillRect(0, 0, W, H); return;
  }
  if(bg.type === 'image' && bg.img){
    drawImageCover(ctx, bg.img, 0, 0, W, H); return;
  }
  var g;
  if(bg.key === 'studio'){
    g = ctx.createRadialGradient(W*0.5, H*0.35, W*0.05, W*0.5, H*0.45, W*0.9);
    g.addColorStop(0, '#F5F5F4'); g.addColorStop(1, '#A8A29E');
  } else if(bg.key === 'warm'){
    g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#FDE7CF'); g.addColorStop(1, '#E9A98B');
  } else if(bg.key === 'sky'){
    g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#BFDBFE'); g.addColorStop(1, '#F0F9FF');
  } else {
    var best = state.lastResult ? SEASONS[state.lastResult.season].best : ['#C7D2FE', '#FBCFE8'];
    g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, best[2] || best[0]); g.addColorStop(1, best[5] || best[1] || best[0]);
  }
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}

/* ---------- the render pipeline ---------- */
function currentOutfitColor(){
  return state.drapeColor || (state.lastResult ? SEASONS[state.lastResult.season].best[0] : '#4F46E5');
}

/** Builds the finished picture for one canvas size: original photo, then
 * the outfit recolor (person + below shoulders only), then the background. */
function composeStudio(img, W, H){
  var base = makeCanvas(W, H);
  var bctx = base.getContext('2d');
  drawImageCover(bctx, img, 0, 0, W, H);
  var mask = state.seg && state.seg.status === 'ready' && state.seg.key === (state.lastResult && state.lastResult.photoDataUrl) ? state.seg.mask : null;
  var matched = 1;

  if(state.drapeColor && state.clothingSample){
    // where the outfit color may go: the person (if known) and below the chin
    var area = makeCanvas(W, H);
    var actx = area.getContext('2d', { willReadFrequently: true });
    var personA = null;
    if(mask){
      actx.drawImage(mask, 0, 0, W, H);
      var pd = actx.getImageData(0, 0, W, H).data;
      personA = new Float32Array(W * H);
      for(var pa = 0; pa < personA.length; pa++) personA[pa] = pd[pa*4 + 3] / 255;
    } else { actx.fillStyle = '#fff'; actx.fillRect(0, 0, W, H); }
    var head = (mask && state.seg && state.seg.head) ? state.seg.head : null;
    var neck = head ? head.chin : state.shoulderY;
    var sy = clamp(neck == null ? 0.55 : neck, 0.2, 0.92) * H;
    var hx0 = head ? Math.max(0, (head.left - 0.04) * W) : 0;
    var hx1 = head ? Math.min(W, (head.right + 0.04) * W) : W;
    actx.globalCompositeOperation = 'destination-out';
    if(head){
      // protect the head with a soft oval that ends just under the chin, so
      // the shoulders beside the face can still change color
      var hw = hx1 - hx0, cx = (hx0 + hx1) / 2, rx = hw * 0.6;
      var ry = hw * 0.85, cy = sy + hw * 0.08 - ry;
      actx.save();
      actx.translate(cx, cy);
      actx.scale(1, ry / rx);
      var rg = actx.createRadialGradient(0, 0, rx * 0.86, 0, 0, rx);
      rg.addColorStop(0, 'rgba(0,0,0,1)'); rg.addColorStop(1, 'rgba(0,0,0,0)');
      actx.fillStyle = rg;
      actx.beginPath(); actx.arc(0, 0, rx, 0, Math.PI * 2); actx.fill();
      actx.restore();
      // everything above the middle of the head, and the neck below the chin
      actx.fillStyle = '#000'; actx.fillRect(cx - rx, 0, rx * 2, Math.max(0, cy));
      // the neck: a soft oval under the chin, so no straight seam shows
      var nrx = hw * 0.3, nry = hw * 0.28;
      actx.save();
      actx.translate(cx, sy);
      actx.scale(1, nry / nrx);
      var ng = actx.createRadialGradient(0, 0, nrx * 0.35, 0, 0, nrx);
      ng.addColorStop(0, 'rgba(0,0,0,1)'); ng.addColorStop(1, 'rgba(0,0,0,0)');
      actx.fillStyle = ng;
      actx.beginPath(); actx.arc(0, 0, nrx, 0, Math.PI * 2); actx.fill();
      actx.restore();
    } else {
      var fade = actx.createLinearGradient(0, sy - H*0.03, 0, sy + H*0.03);
      fade.addColorStop(0, 'rgba(0,0,0,1)'); fade.addColorStop(1, 'rgba(0,0,0,0)');
      actx.fillStyle = '#000'; actx.fillRect(0, 0, W, Math.max(0, sy - H*0.03));
      actx.fillStyle = fade; actx.fillRect(0, sy - H*0.03, W, H*0.06);
    }
    var ad = actx.getImageData(0, 0, W, H).data;
    var allowed = new Float32Array(W * H);
    for(var ai = 0; ai < allowed.length; ai++) allowed[ai] = ad[ai*4 + 3] / 255;
    matched = recolorGarment(base, allowed, state.clothingSample, state.drapeColor, head ? { cx: (hx0 + hx1) / 2, hw: hx1 - hx0, sy: sy } : null, personA);
  }

  if(!state.bg) return { canvas: base, matched: matched };

  if(mask){
    var out = makeCanvas(W, H);
    var octx = out.getContext('2d');
    drawBackdrop(octx, W, H, state.bg);
    var person = makeCanvas(W, H);
    var pctx = person.getContext('2d');
    pctx.drawImage(mask, 0, 0, W, H);
    pctx.globalCompositeOperation = 'source-in';
    pctx.drawImage(base, 0, 0);
    octx.drawImage(person, 0, 0);
    return { canvas: out, matched: matched };
  }

  // No cutout available: fall back to recoloring the background by its color.
  if(state.bg.type === 'color' && state.bgSample){
    recolorRegion(base, state.bgSample.rgb, state.bg.hex);
  }
  return { canvas: base, matched: matched };
}

/* ---------- outfit recolor: find the whole garment, then paint it ---------- */
function rgbToLab(r, g, b){
  function lin(c){ c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
  var R = lin(r), G = lin(g), B = lin(b);
  var X = (R*0.4124 + G*0.3576 + B*0.1805) / 0.95047;
  var Y = (R*0.2126 + G*0.7152 + B*0.0722);
  var Z = (R*0.0193 + G*0.1192 + B*0.9505) / 1.08883;
  function f(t){ return t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16/116; }
  var fx = f(X), fy = f(Y), fz = f(Z);
  return [116*fy - 16, 500*(fx - fy), 200*(fy - fz)];
}

/** Finds the garment as one connected region grown from the tapped/auto
 * point (color-similar, inside the allowed area), fills its small holes
 * (folds, shadows, texture), then paints it so its average color is exactly
 * the chosen color while keeping the folds' light and shadow. */
function recolorGarment(canvas, allowed, sample, targetHex, geo, personA){
  var W = canvas.width, H = canvas.height, N = W * H;
  var ctx = canvas.getContext('2d', { willReadFrequently: true });
  var imgData = ctx.getImageData(0, 0, W, H), data = imgData.data;

  // smoothed color channels, so fabric texture does not break the region
  var rC = new Float32Array(N), gC = new Float32Array(N), bC = new Float32Array(N);
  for(var i = 0; i < N; i++){ rC[i] = data[i*4]; gC[i] = data[i*4+1]; bC[i] = data[i*4+2]; }
  var r2 = Math.max(1, Math.round(W / 160));
  rC = boxBlur(rC, W, H, r2); gC = boxBlur(gC, W, H, r2); bC = boxBlur(bC, W, H, r2);

  function idxAt(fx, fy){ return clamp(Math.round(fy * (H - 1)), 0, H - 1) * W + clamp(Math.round(fx * (W - 1)), 0, W - 1); }
  var labs = new Array(N);
  for(var li = 0; li < N; li++){ if(allowed[li] > 0.5) labs[li] = rgbToLab(rC[li], gC[li], bC[li]); }
  var skinLab0 = (state.samples && state.samples.skin) ? rgbToLab(state.samples.skin.rgb[0], state.samples.skin.rgb[1], state.samples.skin.rgb[2]) : null;
  var seeds = [], seedLab = null;
  if(sample.tapped){
    // the person tapped the garment: grow from exactly there
    for(var t = 0; t < 40 && seeds.length === 0; t++){
      var k = idxAt(sample.x, Math.min(0.99, sample.y + t * 0.01));
      if(allowed[k] > 0.5) seeds.push(k);
    }
    if(seeds.length) seedLab = labs[seeds[0]];
  } else {
    // otherwise: the garment is the most common color below the chin,
    // ignoring a white/light shirt and anything skin-colored
    var bins = {}, best = null, bestN = 0;
    for(var bi = 0; bi < N; bi++){
      var L0 = labs[bi];
      if(!L0) continue;
      var chroma = Math.sqrt(L0[1]*L0[1] + L0[2]*L0[2]);
      if(L0[0] > 78 && chroma < 14) continue;
      if(skinLab0){ var dsk = Math.sqrt(Math.pow(L0[0]-skinLab0[0],2)*0.3 + Math.pow(L0[1]-skinLab0[1],2) + Math.pow(L0[2]-skinLab0[2],2)); if(dsk < 12) continue; }
      var key = Math.round(L0[0]/12) + ',' + Math.round(L0[1]/12) + ',' + Math.round(L0[2]/12);
      var e = bins[key] || (bins[key] = { n: 0, list: [] });
      e.n++; if(e.list.length < 4000) e.list.push(bi);
      if(e.n > bestN){ bestN = e.n; best = e; }
    }
    if(best && bestN > N * 0.01){
      seeds = best.list;
      var sl = [0,0,0];
      seeds.forEach(function(ix){ sl[0] += labs[ix][0]; sl[1] += labs[ix][1]; sl[2] += labs[ix][2]; });
      seedLab = [sl[0]/seeds.length, sl[1]/seeds.length, sl[2]/seeds.length];
    }
  }
  if(!seeds.length || !seedLab) return 0;

  var skinLab = skinLab0;
  function dist(L1, L2){
    var dL = L1[0] - L2[0], da = L1[1] - L2[1], db = L1[2] - L2[2];
    return Math.sqrt(da*da + db*db + 0.3*dL*dL);
  }
  // Inside the allowed area (the person below the chin) almost everything is
  // clothing, so a pixel belongs to the garment when its hue/chroma is close
  // to the garment's, whatever its lightness (folds and lit parts differ a
  // lot in lightness). A white shirt and anything skin-like stay out.
  var seedChroma = Math.sqrt(seedLab[1]*seedLab[1] + seedLab[2]*seedLab[2]);
  var neutralSeed = seedChroma < 10;
  // busy patterns (a striped or checked tie, a printed scarf) are not the
  // plain garment: measure how much lightness varies around each pixel
  var lum = new Float32Array(N), lum2 = new Float32Array(N);
  for(var u = 0; u < N; u++){ var lv = 0.299*data[u*4] + 0.587*data[u*4+1] + 0.114*data[u*4+2]; lum[u] = lv; lum2[u] = lv*lv; }
  var rT = Math.max(2, Math.round(W / 110));
  var mL = boxBlur(lum, W, H, rT), mL2 = boxBlur(lum2, W, H, rT);
  var busy = new Uint8Array(N);
  for(var u2 = 0; u2 < N; u2++){ if(Math.sqrt(Math.max(0, mL2[u2] - mL[u2]*mL[u2])) > 18) busy[u2] = 1; }
  var busyArea = boxBlur(Float32Array.from(busy), W, H, rT * 4);
  var region = new Float32Array(N), regionN = 0, allowedN = 0;
  for(var j = 0; j < N; j++){
    if(allowed[j] < 0.5) continue;
    var lab = labs[j];
    var ch = Math.sqrt(lab[1]*lab[1] + lab[2]*lab[2]);
    if(lab[0] > 70 && ch < 22 && seedLab[0] < 62) continue; // white/light shirt under a darker coat
    if(lab[0] - seedLab[0] > 34) continue;                    // much lighter than the fabric can get
    if(skinLab){
      var dS = Math.sqrt((lab[1]-skinLab[1])*(lab[1]-skinLab[1]) + (lab[2]-skinLab[2])*(lab[2]-skinLab[2]) + 0.3*(lab[0]-skinLab[0])*(lab[0]-skinLab[0]));
      if(dS < 9) continue;
    }
    var dC;
    if(neutralSeed){
      dC = ch + Math.abs(lab[0] - seedLab[0]) * 0.5; // grey/black/navy-ish fabric: low chroma, similar depth
      if(dC < 22) region[j] = 1;
    } else {
      var da = lab[1]-seedLab[1], db = lab[2]-seedLab[2];
      dC = Math.sqrt(da*da + db*db);
      if(dC < 20 + Math.min(10, seedChroma * 0.25)) region[j] = 1;
    }
    // the same fabric in shadow or in a highlight loses or gains chroma:
    // keep pixels that are on the garment's hue line or close to neutral
    if(!region[j]){
      var along = neutralSeed ? 0 : (lab[1]*seedLab[1] + lab[2]*seedLab[2]) / (seedChroma || 1);
      var perp = neutralSeed ? ch : Math.sqrt(Math.max(0, ch*ch - along*along));
      var dl = lab[0] - seedLab[0];
      if(perp < 14 && along > -6 && along < seedChroma * 1.8 + 12 && dl < 24) region[j] = 1;
      else if(ch < 16 && dl < 18 && lab[0] < 62) region[j] = 1; // dark, almost neutral cloth
    }
    if(region[j]) regionN++;
    allowedN++;
  }
  // still only a small part of what is below the chin? then the garment is
  // everything there except a light shirt and skin
  if(allowedN && regionN / allowedN < 0.5){
    for(var f2 = 0; f2 < N; f2++){
      if(allowed[f2] < 0.5 || region[f2]) continue;
      var lf = labs[f2], cf = Math.sqrt(lf[1]*lf[1] + lf[2]*lf[2]);
      if(lf[0] > 70 && cf < 26) continue;
      if(lf[0] - seedLab[0] > 34) continue;
      if(skinLab){
        var dS2 = Math.sqrt((lf[1]-skinLab[1])*(lf[1]-skinLab[1]) + (lf[2]-skinLab[2])*(lf[2]-skinLab[2]) + 0.3*(lf[0]-skinLab[0])*(lf[0]-skinLab[0]));
        if(dS2 < 9) continue;
      }
      region[f2] = 1;
    }
  }
  // A tie is a busy (patterned) band hanging down the middle under the chin.
  // Only when such a band is there is it kept out; a plain sweater or a
  // plain shirt front is recolored in full.
  var tieBand = null;
  if(geo){
    var tx0 = Math.max(0, Math.round(geo.cx - geo.hw * 0.27)), tx1 = Math.min(W - 1, Math.round(geo.cx + geo.hw * 0.27));
    var ty0 = Math.max(0, Math.round(geo.sy)), bs = 0, bn = 0;
    for(var ty = ty0; ty < H; ty++) for(var tx = tx0; tx <= tx1; tx++){ var ti = ty * W + tx; if(allowed[ti] > 0.5){ bn++; bs += busyArea[ti]; } }
    if(bn && bs / bn > 0.22){
      // follow the actual tie: busy pixels in the band, widened a little
      var tb = new Float32Array(N);
      for(var ty2 = ty0; ty2 < H; ty2++) for(var tx2 = tx0; tx2 <= tx1; tx2++){ var tj = ty2 * W + tx2; if(busyArea[tj] > 0.5) tb[tj] = 1; }
      // a tie is solid across: fill each row between its outer edges
      for(var ry = ty0; ry < H; ry++){
        var rl = -1, rr = -1;
        for(var rx = tx0; rx <= tx1; rx++){ if(tb[ry * W + rx]){ if(rl < 0) rl = rx; rr = rx; } }
        if(rl >= 0 && rr - rl < (tx1 - tx0) * 0.8) for(var rf = rl; rf <= rr; rf++) tb[ry * W + rf] = 1;
      }
      tieBand = boxBlur(tb, W, H, Math.max(2, Math.round(W / 120)));
      for(var tk = 0; tk < N; tk++) tieBand[tk] = tieBand[tk] > 0.3 ? 1 : 0;
    }
  }
  // close small holes, keep edges soft, stay inside the allowed area
  var closed = boxBlur(region, W, H, Math.max(3, Math.round(W / 55)));
  var m = new Float32Array(N), count = 0, sumL = 0;
  for(var q = 0; q < N; q++){
    var v = Math.max(region[q], clamp((closed[q] - 0.35) / 0.25, 0, 1));
    // filled holes only count when the pixel could be the same fabric in
    // shadow; a white shirt or a patterned tie inside the coat stays as is
    if(tieBand && tieBand[q] > 0.5){
      // inside the tie: only clearly coat-colored, plain pixels change
      if(busyArea[q] > 0.4 || !labs[q] || dist(labs[q], seedLab) > 12) v = 0;
    }
    if(!region[q] && v > 0 && labs[q]){
      var lq = labs[q], cq = Math.sqrt(lq[1]*lq[1] + lq[2]*lq[2]);
      if((lq[0] > 70 && cq < 22 && seedLab[0] < 62) || lq[0] - seedLab[0] > 34) v = 0;
    }
    v *= allowed[q];
    m[q] = v;
    if(v > 0.5){ count++; sumL += rgbToHsl(data[q*4], data[q*4+1], data[q*4+2]).l; }
  }
  if(!count) return 0;
  // Where the coat meets the background, the cutout's soft rim still holds
  // a few pixels of the old background/outline, which would show as a dark
  // line. Grow the garment into that outer rim only (never onto the shirt)
  // and shade it like the coat right next to it.
  var edge = null, edgeL = null;
  if(personA){
    var rG = Math.max(2, Math.round(W / 120));
    var grown = boxBlur(m, W, H, rG);
    edge = new Float32Array(N);
    var lm = new Float32Array(N);
    for(var e0 = 0; e0 < N; e0++) lm[e0] = m[e0] > 0.5 ? rgbToHsl(data[e0*4], data[e0*4+1], data[e0*4+2]).l * m[e0] : 0;
    var lmB = boxBlur(lm, W, H, rG * 2), mB = boxBlur(m.map(function(x){ return x > 0.5 ? x : 0; }), W, H, rG * 2);
    edgeL = new Float32Array(N);
    // inner seams: the dark shadow lines where the coat meets the shirt or
    // the tie are part of the coat too (they are darker than the fabric,
    // never lighter like the shirt)
    var grownWide = boxBlur(m, W, H, rG * 2), grownFar = boxBlur(m, W, H, rG * 5);
    var mLw = boxBlur(lum, W, H, rT * 2), coatLum = 0, coatN = 0;
    for(var cl = 0; cl < N; cl++){ if(m[cl] > 0.5){ coatLum += lum[cl]; coatN++; } }
    coatLum = coatN ? coatLum / coatN : 0;
    for(var gq = 0; gq < N; gq++){
      if(m[gq] >= 0.95) continue;
      var ga = 0;
      if(personA[gq] <= 0.97 && personA[gq] >= 0.01 && grown[gq] >= 0.1){
        // only the outer rim of the person, not into the face/neck or tie
        if(!(allowed[gq] < 0.02 && personA[gq] > 0.5) && !(tieBand && tieBand[gq] > 0.5)) ga = Math.min(1, grown[gq] * 2.5);
      } else if(personA[gq] > 0.5 && allowed[gq] > 0.5 && grownWide[gq] >= 0.08 && labs[gq]){
        var ls = labs[gq], cs = Math.sqrt(ls[1]*ls[1] + ls[2]*ls[2]);
        if(ls[0] < seedLab[0] + 4 && cs < seedChroma + 12) ga = Math.min(1, grownWide[gq] * 3) * allowed[gq];
      } else if(personA[gq] > 0.5 && allowed[gq] > 0.5 && grownFar[gq] >= 0.05 && labs[gq] && mLw[gq] < coatLum + 25){
        // a plain dark patch (the coat in deep shadow beside the shirt/tie)
        var lp = labs[gq];
        if(lp[0] < seedLab[0] + 4 && Math.sqrt(lp[1]*lp[1] + lp[2]*lp[2]) < seedChroma + 12) ga = allowed[gq];
      }
      if(ga > m[gq] && mB[gq] > 0.01){ m[gq] = ga; edge[gq] = 1; edgeL[gq] = lmB[gq] / mB[gq]; }
    }
  }
  var meanL = sumL / count;
  var tRgb = hexToRgb(targetHex), tHsl = rgbToHsl(tRgb[0], tRgb[1], tRgb[2]);
  for(var z = 0; z < N; z++){
    var a = m[z];
    if(a <= 0.01) continue;
    var o = z * 4, rr = data[o], gg = data[o+1], bb = data[o+2];
    var L = rgbToHsl(rr, gg, bb).l;
    // the average comes out exactly at the chosen color; folds keep their shading
    if(edge && edge[z]) L = edgeL[z];
    var nl = clamp(tHsl.l + (L - meanL) * 0.55, 2, 98);
    var nr = hslToRgb(tHsl.h, tHsl.s, nl);
    data[o]   = Math.round(rr + (nr[0] - rr) * a);
    data[o+1] = Math.round(gg + (nr[1] - gg) * a);
    data[o+2] = Math.round(bb + (nr[2] - bb) * a);
  }
  ctx.putImageData(imgData, 0, 0);
  return count / N;
}

function renderStudio(){
  var canvases = STUDIO_CANVAS_IDS.map(function(id){ return document.getElementById(id); }).filter(Boolean);
  if(!canvases.length) return;
  loadOriginalPhoto(function(img){
    if(!img){
      state.cleanRecolorCanvases = null;
      canvases.forEach(function(canvas){
        var ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawGenericBust(ctx, canvas.width, canvas.height, currentOutfitColor());
      });
      updateAppliedColorInfo();
      hideGarmentDetect();
      updateRecolorCopy(false);
      return;
    }
    if(!state.clothingSample) initClothingSample(img, canvases[0].width, canvases[0].height);
    if(!state.bgSample) initBackgroundSample(img, canvases[0].width, canvases[0].height);

    var firstMatched = null;
    state.cleanRecolorCanvases = {};
    canvases.forEach(function(canvas){
      var W = canvas.width, H = canvas.height;
      var res = composeStudio(img, W, H);
      if(firstMatched === null) firstMatched = res.matched;
      state.cleanRecolorCanvases[canvas.id] = res.canvas;
      var ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(res.canvas, 0, 0);
      if(state.recolorMode !== 'background' && state.drapeColor) drawClothingMarker(ctx, W, H);
    });

    syncResultPhotoFromDrape();
    updateAppliedColorInfo();
    if(state.clothingSample) updateGarmentDetect(state.clothingSample.rgb);
    updateRecolorCopy(true);
    if(state.drapeColor && firstMatched !== null && firstMatched < 0.02 && state.recolorMode !== 'background'){
      showToast('That color barely matched your outfit. Tap your shirt or coat in the photo, then try again.');
    }
  });
}

/** Swatch clicks land here. In Background mode the color becomes the
 * background, otherwise it becomes the outfit color. */
function applyColorToPhoto(hex){
  hex = normalizeHex(hex);
  if(!isValidHex(hex)) return;
  if(state.recolorMode === 'background') setStudioBackground({ type: 'color', hex: hex });
  else applyOutfitColor(hex);
}

function applyOutfitColor(hex){
  hex = normalizeHex(hex);
  if(!isValidHex(hex)) return;
  state.drapeColor = hex;
  renderStudio();
  // a cutout makes the outfit recolor cleaner (never touches the background)
  if(state.lastResult && state.lastResult.photoDataUrl) ensurePersonMask(function(ok){ if(ok) renderStudio(); });
}

function setStudioBackground(bg){
  state.bg = bg;
  markActiveBgOption();
  if(!bg){ renderStudio(); setBgStatus(''); return; }
  if(!state.lastResult || !state.lastResult.photoDataUrl){
    showToast('Upload a real photo above to change the background.');
    return;
  }
  renderStudio();
  ensurePersonMask(function(ok){
    if(ok){ renderStudio(); setBgStatus(state.seg && state.seg.round ? 'Your photo is round-cropped, so the corners outside the circle stay empty. For the best result, upload a normal rectangular photo.' : ''); }
    else if(bg.type === 'color'){ setBgStatus('Using a simpler color match for the background with this photo.'); renderStudio(); }
    else { setBgStatus('We could not find a person in this photo, so backdrops and pictures are off. Plain colors still work.'); state.bg = null; markActiveBgOption(); renderStudio(); }
  });
}

function setBgStatus(t){ var el = document.getElementById('bgStatus'); if(el) el.textContent = t; }

function markActiveBgOption(){
  document.querySelectorAll('.bg-option').forEach(function(btn){
    var on = false;
    if(!state.bg) on = btn.dataset.bg === 'none';
    else if(state.bg.type === 'color') on = btn.dataset.hex === state.bg.hex;
    else if(state.bg.type === 'backdrop') on = btn.dataset.backdrop === state.bg.key;
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
}

function buildBgOptions(){
  var colors = document.getElementById('bgColorOptions');
  var drops = document.getElementById('bgBackdropOptions');
  if(!colors || !drops || colors.dataset.built) return;
  colors.dataset.built = '1';
  var none = document.createElement('button');
  none.type = 'button'; none.className = 'bg-option bg-none'; none.dataset.bg = 'none';
  none.innerHTML = '<span class="bg-thumb"></span><span class="bg-name">Original</span>';
  none.addEventListener('click', function(){ setStudioBackground(null); });
  colors.appendChild(none);
  BG_COLOR_PRESETS.forEach(function(p){
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'bg-option'; b.dataset.hex = p.hex;
    b.innerHTML = '<span class="bg-thumb" style="background:' + p.hex + '"></span><span class="bg-name">' + p.label + '</span>';
    b.addEventListener('click', function(){ setStudioBackground({ type: 'color', hex: p.hex }); });
    colors.appendChild(b);
  });
  BG_BACKDROPS.forEach(function(p){
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'bg-option'; b.dataset.backdrop = p.key;
    var thumb = makeCanvas(64, 64);
    drawBackdrop(thumb.getContext('2d'), 64, 64, { type: 'backdrop', key: p.key });
    b.innerHTML = '<span class="bg-thumb" style="background-image:url(' + thumb.toDataURL() + ');background-size:cover"></span><span class="bg-name">' + p.label + '</span>';
    b.addEventListener('click', function(){ setStudioBackground({ type: 'backdrop', key: p.key }); });
    drops.appendChild(b);
  });
  markActiveBgOption();
}

function wireBgControls(){
  buildBgOptions();
  var up = document.getElementById('bgUploadInput');
  if(up && !up.dataset.wired){
    up.dataset.wired = '1';
    up.addEventListener('change', function(){
      var f = up.files && up.files[0];
      up.value = '';
      if(!f) return;
      if(ACCEPTED_TYPES.indexOf(f.type) === -1){ showToast('Please choose a JPG, PNG or WEBP picture.'); return; }
      if(f.size > MAX_BYTES){ showToast('That picture is over 10MB, please choose a smaller one.'); return; }
      var reader = new FileReader();
      reader.onload = function(){
        var im = new Image();
        im.onload = function(){ setStudioBackground({ type: 'image', img: im }); showToast('Background picture applied.'); };
        im.onerror = function(){ showToast('Could not open that picture, try another one.'); };
        im.src = reader.result;
      };
      reader.readAsDataURL(f);
    });
  }
  var picker = document.getElementById('bgColorPicker');
  var hexIn = document.getElementById('bgHexInput');
  var btn = document.getElementById('bgCustomBtn');
  if(btn && !btn.dataset.wired){
    btn.dataset.wired = '1';
    function applyBgCustom(){
      var v = normalizeHex(hexIn.value || picker.value);
      if(isValidHex(v)) setStudioBackground({ type: 'color', hex: v });
      else showToast('Please enter a valid 6-digit hex color, e.g. #E5E7EB');
    }
    btn.addEventListener('click', applyBgCustom);
    hexIn.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); applyBgCustom(); } });
    picker.addEventListener('input', function(){ hexIn.value = picker.value.toUpperCase(); setStudioBackground({ type: 'color', hex: normalizeHex(picker.value) }); });
  }
}

/** Keeps the copy, tabs and panels in sync with the current mode. */
function updateRecolorCopy(hasPhoto){
  var isBg = state.recolorMode === 'background';
  var noPhotoCaption = 'Take the quiz above to try this on your own photo.';
  var hasPhotoCaption = isBg
    ? 'Pick a color, a backdrop or your own picture. The download matches what you see.'
    : 'Tap any color. The download matches what you see.';
  ['drape', 'harmony'].forEach(function(prefix){
    var caption = document.getElementById(prefix + 'Caption');
    var hint = document.getElementById(prefix + 'ClickHint');
    if(caption) caption.textContent = hasPhoto ? hasPhotoCaption : noPhotoCaption;
    if(hint){
      hint.textContent = 'Wrong part changing color? Tap your shirt or coat in the photo.';
      hint.hidden = !hasPhoto || isBg;
    }
  });
  document.querySelectorAll('.drape-canvas-wrap').forEach(function(wrap){
    wrap.classList.toggle('no-photo', !hasPhoto);
    wrap.classList.toggle('bg-mode', isBg);
  });
  document.querySelectorAll('.recolor-mode-toggle .mode-btn').forEach(function(btn){
    var isActive = btn.dataset.mode === state.recolorMode;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  });
  document.querySelectorAll('.studio-panel').forEach(function(p){ p.hidden = p.dataset.panel !== (isBg ? 'background' : 'clothing'); });
  var gd = document.getElementById('garmentDetect');
  if(gd && isBg) gd.hidden = true;
}

/** "Outfit color / Background" switch (studio + Harmony section share it). */
function wireRecolorMode(){
  document.querySelectorAll('.recolor-mode-toggle .mode-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
      var mode = btn.dataset.mode;
      if(mode === state.recolorMode) return;
      state.recolorMode = mode;
      updateRecolorCopy(!!(state.lastResult && state.lastResult.photoDataUrl));
      updateAppliedColorInfo();
      if(mode === 'background' && state.lastResult && state.lastResult.photoDataUrl) ensurePersonMask(function(){});
      renderStudio();
    });
  });
}

/** The small "Showing: ■ #HEX Copy" line under the photo. */
function updateAppliedColorInfo(){
  var isBg = state.recolorMode === 'background';
  var hex = null, label = 'Outfit color';
  if(isBg){
    label = 'Background';
    if(state.bg && state.bg.type === 'color') hex = state.bg.hex;
  } else {
    hex = state.drapeColor;
  }
  var wrap = document.getElementById('studioApplied');
  var chip = document.getElementById('appliedChip');
  var lab = document.getElementById('appliedLabel');
  var elHex = document.getElementById('detHex');
  if(lab) lab.textContent = label;
  if(wrap) wrap.hidden = !hex;
  if(hex){
    if(chip) chip.style.background = hex;
    if(elHex) elHex.textContent = hex;
  }
}

/** Shows which color the outfit tool is replacing, so a wrong pick is obvious. */
function updateGarmentDetect(rgb){
  var wrap = document.getElementById('garmentDetect');
  var chip = document.getElementById('garmentDetectChip');
  var hexEl = document.getElementById('garmentDetectHex');
  if(!wrap || !chip || !hexEl) return;
  var hex = rgbToHex(rgb[0], rgb[1], rgb[2]);
  chip.style.background = hex;
  hexEl.textContent = hex;
  wrap.hidden = state.recolorMode === 'background';
}
function hideGarmentDetect(){
  var wrap = document.getElementById('garmentDetect');
  if(wrap) wrap.hidden = true;
}

/** Re-sample the garment color from a tap on the photo. */
function resampleClothingAt(rx, ry){
  loadOriginalPhoto(function(img){
    if(!img) return;
    var canvas = document.getElementById('drapeCanvas');
    var W = canvas.width, H = canvas.height;
    var off = makeCanvas(W, H);
    drawImageCover(off.getContext('2d'), img, 0, 0, W, H);
    state.clothingSample = { x: rx, y: ry, rgb: samplePixelFromCanvas(off, rx, ry), tapped: true };
    // the tapped spot is clothing, so the neckline must sit above it
    if(state.shoulderY == null || ry < state.shoulderY) state.shoulderY = Math.max(0.2, ry - 0.04);
    if(!state.drapeColor) state.drapeColor = currentOutfitColor();
    renderStudio();
    showToast('Got it, now changing that part of your outfit.');
  });
}

/** Push the finished picture into the header photo. */
function syncResultPhotoFromDrape(){
  var src = state.cleanRecolorCanvases && state.cleanRecolorCanvases.drapeCanvas;
  var photoImg = document.getElementById('resultPhoto');
  if(!src || !photoImg || photoImg.style.display === 'none') return;
  try{
    photoImg.src = src.toDataURL('image/png');
    photoImg.alt = 'Your photo with your outfit and background colors applied';
  }catch(e){ /* ignore */ }
}

/** Clicking a color in the full palette below always tries it as the outfit
 * color and scrolls the studio into view so the change is visible. */
function pickOutfitFromPalette(hex){
  if(state.recolorMode !== 'clothing'){
    state.recolorMode = 'clothing';
    updateRecolorCopy(!!(state.lastResult && state.lastResult.photoDataUrl));
  }
  applyOutfitColor(hex);
  var studio = document.getElementById('photoStudio');
  if(studio && studio.getBoundingClientRect().bottom < 0) studio.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function resetStudio(){
  state.drapeColor = null;
  state.bg = null;
  markActiveBgOption();
  setBgStatus('');
  renderStudio();
  showToast('Back to your original photo.');
}

function wireDrape(){
  var customBtn = document.getElementById('drapeCustomBtn');
  var customInput = document.getElementById('drapeHexInput');
  var picker = document.getElementById('drapeColorPicker');
  if(!customBtn) return;
  function applyCustom(){
    var v = normalizeHex(customInput.value || (picker && picker.value) || '');
    if(isValidHex(v)) applyOutfitColor(v);
    else showToast('Please enter a valid 6-digit hex color, e.g. #4F46E5');
  }
  customBtn.addEventListener('click', applyCustom);
  customInput.addEventListener('keydown', function(e){
    if(e.key === 'Enter'){ e.preventDefault(); applyCustom(); }
  });
  if(picker) picker.addEventListener('input', function(){ customInput.value = picker.value.toUpperCase(); applyOutfitColor(picker.value); });
  var resetBtn = document.getElementById('resetStudioBtn');
  if(resetBtn) resetBtn.addEventListener('click', resetStudio);

  document.querySelectorAll('.drape-canvas-wrap').forEach(function(canvasWrap){
    canvasWrap.addEventListener('click', function(e){
      if(!state.lastResult || !state.lastResult.photoDataUrl){
        showToast('Upload a real photo above to use this.');
        return;
      }
      if(state.recolorMode === 'background'){
        showToast('The background is found automatically. Pick a color or picture on the right.');
        return;
      }
      var rect = canvasWrap.getBoundingClientRect();
      var rx = clamp((e.clientX - rect.left) / rect.width, 0, 1);
      var ry = clamp((e.clientY - rect.top) / rect.height, 0, 1);
      resampleClothingAt(rx, ry);
    });
  });

  wireBgControls();
  wireDownloadButton('downloadDrapeBtn', 'drapeCanvas', 'photo');
  wireDownloadButton('downloadHarmonyBtn', 'harmonyCanvas', 'harmony-fullsize');
}

/** Wires a "download this canvas as PNG" button. Shared by the results-page
 * Recolor tool and the Color Harmony section's full-size photo download,  * both just export whatever canvas they're paired with. */
function wireDownloadButton(btnId, canvasId, suffix){
  var downloadBtn = document.getElementById(btnId);
  if(!downloadBtn) return;
  downloadBtn.addEventListener('click', function(){
    var canvas = document.getElementById(canvasId);
    if(!canvas) return;
    // Export the clean (no purple marker-dot) version when one's been kept
    // for this canvas, the dot is only an on-screen "here's what we're
    // detecting" indicator and should never appear in a downloaded photo.
    var sourceCanvas = (state.cleanRecolorCanvases && state.cleanRecolorCanvases[canvasId]) || canvas;
    var season = state.lastResult ? SEASONS[state.lastResult.season] : null;
    var namePart = season ? season.key : 'photo';
    try{
      var link = document.createElement('a');
      link.download = 'color-analysis-' + namePart + '-' + suffix + '.png';
      link.href = sourceCanvas.toDataURL('image/png');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast('Photo downloaded.');
    }catch(e){
      showToast('Could not download this image, try a different photo.');
    }
  });
}

/* =========================================================
   VIEW FULL SIZE / CROP MODAL
   Lets someone see their recolored photo bigger, optionally drag a crop
   box down to just the part they want, then download either the full
   photo or just that crop. Reuses whichever clean (no marker-dot)
   recolored canvas applyColorToPhoto already produced, the Harmony
   section's 680×800 one when available, since that's already the
   highest-resolution version on the page, so this always matches
   exactly what's shown/downloaded elsewhere, with no re-detection risk.
   ========================================================= */
function getFullSizeCleanCanvas(){
  var m = state.cleanRecolorCanvases;
  if(!m) return null;
  return m.harmonyCanvas || m.drapeCanvas || null;
}

function openCropModal(){
  var canvas = getFullSizeCleanCanvas();
  if(!canvas){
    showToast('Upload a real photo above to use this.');
    return;
  }
  var displayCanvas = document.getElementById('cropCanvas');
  displayCanvas.width = canvas.width;
  displayCanvas.height = canvas.height;
  displayCanvas.getContext('2d').drawImage(canvas, 0, 0);
  document.getElementById('cropModal').hidden = false;
  requestAnimationFrame(resetCropBox);
}

function closeCropModal(){
  document.getElementById('cropModal').hidden = true;
}

/** Snaps the crop box back to cover the entire displayed photo. */
function resetCropBox(){
  var displayCanvas = document.getElementById('cropCanvas');
  var stage = document.getElementById('cropStage');
  var box = document.getElementById('cropBox');
  var cRect = displayCanvas.getBoundingClientRect();
  var stageRect = stage.getBoundingClientRect();
  box.style.left = (cRect.left - stageRect.left) + 'px';
  box.style.top = (cRect.top - stageRect.top) + 'px';
  box.style.width = cRect.width + 'px';
  box.style.height = cRect.height + 'px';
}

/** Crops the displayed canvas to whatever the crop box currently covers
 * (converting from its on-screen CSS pixels to the canvas's own native
 * pixel resolution, so the exported file is always full quality, never
 * just a screenshot of the shrunk-down preview) and downloads it. If the
 * box hasn't been moved from covering the whole photo, this is simply a
 * full-size download. */
/** Reads the crop box's current on-screen position/size, converts it from
 * CSS pixels to the displayed canvas's own native pixel resolution (so a
 * crop is always full quality, never just a screenshot of the shrunk-down
 * preview), and cuts out that region into a brand-new canvas. Shared by
 * the "Download" and "Apply Crop" buttons so they always agree on exactly
 * what "the current crop" means. */
function getCroppedCanvas(){
  var displayCanvas = document.getElementById('cropCanvas');
  var stage = document.getElementById('cropStage');
  var box = document.getElementById('cropBox');
  var cRect = displayCanvas.getBoundingClientRect();
  var stageRect = stage.getBoundingClientRect();
  var canvasOffsetLeft = cRect.left - stageRect.left, canvasOffsetTop = cRect.top - stageRect.top;

  var boxLeft = parseFloat(box.style.left) || 0, boxTop = parseFloat(box.style.top) || 0;
  var boxW = parseFloat(box.style.width) || cRect.width, boxH = parseFloat(box.style.height) || cRect.height;
  var cssX = boxLeft - canvasOffsetLeft, cssY = boxTop - canvasOffsetTop;

  var scaleX = displayCanvas.width / cRect.width, scaleY = displayCanvas.height / cRect.height;
  var sx = clamp(Math.round(cssX * scaleX), 0, displayCanvas.width - 1);
  var sy = clamp(Math.round(cssY * scaleY), 0, displayCanvas.height - 1);
  var sw = clamp(Math.round(boxW * scaleX), 1, displayCanvas.width - sx);
  var sh = clamp(Math.round(boxH * scaleY), 1, displayCanvas.height - sy);

  var out = document.createElement('canvas');
  out.width = sw; out.height = sh;
  out.getContext('2d').drawImage(displayCanvas, sx, sy, sw, sh, 0, 0, sw, sh);
  return { canvas: out, isFullCrop: sw >= displayCanvas.width - 2 && sh >= displayCanvas.height - 2 };
}

function downloadCrop(){
  var result = getCroppedCanvas();
  var season = state.lastResult ? SEASONS[state.lastResult.season] : null;
  var namePart = season ? season.key : 'photo';
  var modePart = state.recolorMode === 'background' ? 'background' : 'clothing';
  try{
    var link = document.createElement('a');
    link.download = 'color-analysis-' + namePart + '-' + modePart + (result.isFullCrop ? '-fullsize' : '-cropped') + '.png';
    link.href = result.canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(result.isFullCrop ? 'Full-size photo downloaded!' : 'Cropped photo downloaded!');
  }catch(e){
    showToast('Could not download this image, try again.');
  }
}

/** Makes the current crop selection the new "working photo": every color
 * swatch, the mode toggle, and both the Recolor-tool and Harmony-section
 * canvases from here on use THIS cropped image, exactly like a freshly
 * uploaded photo would. Clears the old garment/background detection (it
 * belonged to the old, uncropped framing) so the next color click
 * re-detects correctly on the new crop, then re-applies whatever color
 * was already active so the person sees the result immediately and can
 * keep trying other colors before downloading. */
function applyCropAsPhoto(){
  var result = getCroppedCanvas();
  if(result.isFullCrop){
    showToast('That crop is the same as the full photo, drag the corner handles in to crop it first.');
    return;
  }
  var newDataUrl = result.canvas.toDataURL('image/png');
  if(state.lastResult) state.lastResult.photoDataUrl = newDataUrl;
  state.originalPhotoImg = null;       // force loadOriginalPhoto to reload from the new dataURL
  state.clothingSample = null;         // old sample belonged to the old framing
  state.bgSample = null;
  state.shoulderY = null;
  state.bg = null;                     // the crop already contains the chosen background
  state.cleanRecolorCanvases = null;
  markActiveBgOption();

  closeCropModal();
  renderStudio();
  showToast('Crop applied, try other colors any time, then download whenever you’re ready.');
}

/** Drag-to-move and drag-corner-handles-to-resize for the crop box, kept
 * within the bounds of the displayed photo at all times. Uses Pointer
 * Events so the same code handles mouse and touch. */
function wireCropBoxInteractions(){
  var box = document.getElementById('cropBox');
  var stage = document.getElementById('cropStage');
  var dragMode = null;
  var startPointer = {x:0, y:0};
  var startBox = {left:0, top:0, width:0, height:0};
  var MIN_SIZE = 30;

  function clampBox(l, t, w, h){
    var cRect = document.getElementById('cropCanvas').getBoundingClientRect();
    var stageRect = stage.getBoundingClientRect();
    var minX = cRect.left - stageRect.left, minY = cRect.top - stageRect.top;
    var maxX = minX + cRect.width, maxY = minY + cRect.height;
    w = Math.min(w, maxX - minX); h = Math.min(h, maxY - minY);
    l = clamp(l, minX, maxX - Math.max(w, MIN_SIZE));
    t = clamp(t, minY, maxY - Math.max(h, MIN_SIZE));
    w = clamp(w, MIN_SIZE, maxX - l);
    h = clamp(h, MIN_SIZE, maxY - t);
    return {left:l, top:t, width:w, height:h};
  }

  box.addEventListener('pointerdown', function(e){
    dragMode = (e.target.classList && e.target.classList.contains('crop-handle')) ? e.target.dataset.corner : 'move';
    startPointer = {x:e.clientX, y:e.clientY};
    startBox = {
      left: parseFloat(box.style.left) || 0, top: parseFloat(box.style.top) || 0,
      width: parseFloat(box.style.width) || 0, height: parseFloat(box.style.height) || 0
    };
    try{ box.setPointerCapture(e.pointerId); }catch(err){ /* ignore */ }
    e.preventDefault();
  });

  box.addEventListener('pointermove', function(e){
    if(!dragMode) return;
    var dx = e.clientX - startPointer.x, dy = e.clientY - startPointer.y;
    var l = startBox.left, t = startBox.top, w = startBox.width, h = startBox.height;
    if(dragMode === 'move'){ l += dx; t += dy; }
    else if(dragMode === 'nw'){ l += dx; t += dy; w -= dx; h -= dy; }
    else if(dragMode === 'ne'){ t += dy; w += dx; h -= dy; }
    else if(dragMode === 'sw'){ l += dx; w -= dx; h += dy; }
    else if(dragMode === 'se'){ w += dx; h += dy; }
    var next = clampBox(l, t, w, h);
    box.style.left = next.left + 'px'; box.style.top = next.top + 'px';
    box.style.width = next.width + 'px'; box.style.height = next.height + 'px';
  });

  function endDrag(e){
    dragMode = null;
    try{ box.releasePointerCapture(e.pointerId); }catch(err){ /* ignore */ }
  }
  box.addEventListener('pointerup', endDrag);
  box.addEventListener('pointercancel', endDrag);
}

function wireCropModal(){
  var modal = document.getElementById('cropModal');
  if(!modal) return;

  function openIfPhoto(){
    if(!state.lastResult || !state.lastResult.photoDataUrl){
      showToast('Upload a real photo above to use this.');
      return;
    }
    openCropModal();
  }
  var viewDrapeBtn = document.getElementById('viewFullDrapeBtn');
  var viewHarmonyBtn = document.getElementById('viewFullHarmonyBtn');
  if(viewDrapeBtn) viewDrapeBtn.addEventListener('click', openIfPhoto);
  if(viewHarmonyBtn) viewHarmonyBtn.addEventListener('click', openIfPhoto);

  document.getElementById('cropCloseBtn').addEventListener('click', closeCropModal);
  modal.addEventListener('click', function(e){ if(e.target === modal) closeCropModal(); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && !modal.hidden) closeCropModal(); });
  document.getElementById('cropResetBtn').addEventListener('click', resetCropBox);
  document.getElementById('cropApplyBtn').addEventListener('click', applyCropAsPhoto);
  document.getElementById('cropDownloadBtn').addEventListener('click', downloadCrop);

  wireCropBoxInteractions();
}

/** Wires the "+ Add Color" control next to "Your Best Colors": lets someone
 * pick or type any hex, saves it to that season's palette (localStorage,
 * so it survives a reload), re-renders the palette rows so it shows up
 * as a real clickable/copyable swatch, and applies it to the photo right
 * away, consistent with every other swatch's auto-apply behavior. */
function wireAddColor(){
  var picker = document.getElementById('addColorPicker');
  var hexInput = document.getElementById('addColorHexInput');
  var btn = document.getElementById('addColorBtn');
  if(!btn || !picker || !hexInput) return;

  picker.addEventListener('input', function(){
    hexInput.value = picker.value.toUpperCase();
  });
  hexInput.addEventListener('input', function(){
    var v = normalizeHex(hexInput.value);
    if(isValidHex(v)) picker.value = v;
  });

  function doAdd(){
    if(!state.lastResult){
      showToast('Take the quiz first so we know which season to add this to.');
      return;
    }
    var v = normalizeHex(hexInput.value) || normalizeHex(picker.value);
    if(!isValidHex(v)){
      showToast('Please enter a valid 6-digit hex color, e.g. #4F46E5');
      return;
    }
    var added = addCustomColorFor(state.lastResult.season, v);
    refreshPaletteRows();
    applyColorToPhoto(v);
    showToast(added ? ('Added ' + v + ' to Your Best Colors!') : (v + ' is already in Your Best Colors, applied it to your photo.'));
    hexInput.value = '';
  }

  btn.addEventListener('click', doAdd);
  hexInput.addEventListener('keydown', function(e){
    if(e.key === 'Enter'){ e.preventDefault(); doAdd(); }
  });
}

// Exposed globally instead of self-invoking: Next.js's <Script> component
// only fetches/executes this file's *source* once per app lifetime, but the
// homepage (with its fresh dropzone/buttons/etc.) can mount again later, // e.g. the user navigates Blog -> Home via client-side routing. The
// QuizScriptLoader component (components/QuizScriptLoader.jsx) calls this
// via Script's onReady, which fires both on first load AND on every later
// remount, so event listeners always get (re)attached to the DOM that is
// actually on screen.
window.initColorQuizApp = initColorQuizApp;
})();
