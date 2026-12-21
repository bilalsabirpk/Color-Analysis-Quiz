// Raw HTML extracted from the original index.html (see project notes).
// Rendered via dangerouslySetInnerHTML in app/page.js so the exact original
// markup (ids the quiz-logic.js script depends on) is preserved byte-for-byte.

import { iconSvg } from '@/lib/icons';

export const QUIZ_SECTIONS_HTML = `
<!-- HERO now lives in components/HeroSection.jsx -->

  <!-- QUIZ -->
  <section id="quiz" class="alt-bg" aria-labelledby="quizHeading">
    <div class="container">
      <div class="section-head">
        <h2 id="quizHeading">Take the Seasonal Color Analysis Quiz with a Photo</h2>
      </div>

      <ol class="stepper" id="stepper" aria-label="Quiz progress">
        <li class="step-pill active" data-step-indicator="1"><span class="num" aria-hidden="true">1</span><span class="step-label">Add photo</span></li>
        <li class="step-pill" data-step-indicator="2"><span class="num" aria-hidden="true">2</span><span class="step-label">Check colors</span></li>
        <li class="step-pill" data-step-indicator="3"><span class="num" aria-hidden="true">3</span><span class="step-label">Analyze</span></li>
        <li class="step-pill" data-step-indicator="4"><span class="num" aria-hidden="true">4</span><span class="step-label">Results</span></li>
      </ol>

      <div class="quiz-panel">

        <!-- STAGE 1: UPLOAD OR CAMERA -->
        <div class="quiz-stage active" data-stage="1" aria-labelledby="stage1-heading">
          <h3 id="stage1-heading" class="visually-hidden">Add your photo</h3>
          <p class="quiz-privacy"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5" stroke="currentColor" stroke-width="2"/><path d="M8 10.5V8a4 4 0 118 0v2.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>Your photo never leaves your device.</p>
          <div class="method-grid">
            <div class="method-card dropzone" id="dropzone" tabindex="0" role="button" aria-describedby="dzHint">
              <span class="method-icon" aria-hidden="true"><svg class="icon" viewBox="0 0 24 24" fill="none"><path d="M12 15V4m0 0L7.5 8.5M12 4l4.5 4.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 15v3a2 2 0 002 2h12a2 2 0 002-2v-3" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg></span>
              <p class="method-title">Upload Photo</p>
              <p class="method-desc">Choose a photo or drag it here</p>
              <button type="button" class="btn btn-primary method-btn" id="browseBtn">Choose File</button>
              <input type="file" id="fileInput" accept="image/jpeg,image/png,image/webp" class="visually-hidden" aria-hidden="true" tabindex="-1" aria-label="Upload a photo for color analysis">
              <p class="file-hint" id="dzHint">JPG, PNG or WEBP (max 10MB)</p>
              <p class="field-error" id="uploadError" role="alert"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M12 8v5M12 16h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span></span></p>
            </div>

            <div class="method-card method-camera" data-quiz-camera>
              <span class="method-icon" aria-hidden="true"><svg class="icon" viewBox="0 0 24 24" fill="none"><path d="M4 8.5A2.5 2.5 0 016.5 6h1.6l1.2-1.8A1.5 1.5 0 0110.55 3.5h2.9a1.5 1.5 0 011.25.7L15.9 6h1.6A2.5 2.5 0 0120 8.5v8a2.5 2.5 0 01-2.5 2.5h-11A2.5 2.5 0 014 16.5v-8z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="12.5" r="3.2" stroke="currentColor" stroke-width="1.8"/></svg></span>
              <p class="method-title">Use Camera</p>
              <p class="method-desc">Take a selfie with your camera</p>
              <button type="button" class="btn btn-camera method-btn" id="cameraBtn" data-quiz-camera>Open Camera</button>
              <p class="file-hint">Front or rear camera</p>
            </div>
          </div>

          <ul class="photo-tips" aria-label="Tips for an accurate result">
            <li><span class="pt-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none"><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span>Daylight from a window</li>
            <li><span class="pt-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="2"/><path d="M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span>No filters or heavy makeup</li>
            <li><span class="pt-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="2"/><circle cx="9" cy="10.5" r="1" fill="currentColor"/><circle cx="15" cy="10.5" r="1" fill="currentColor"/><path d="M8.5 14.5c1.8 1.8 5.2 1.8 7 0" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span>Face the camera</li>
          </ul>

          <div class="quiz-or" aria-hidden="true"><span>or</span></div>

          <div class="quiz-alt-grid">
            <div class="sample-row">
              <p class="alt-title">No selfie handy?</p>
              <p class="alt-desc">Tap a sample face to see how it works.</p>
              <div class="sample-photos" id="samplePhotos"></div>
            </div>
            <div class="method-alt">
              <p class="alt-title">Don’t want to use a photo?</p>
              <p class="alt-desc">Answer 6 quick questions instead, about 1 minute.</p>
              <a class="btn btn-outline btn-sm" href="#undertone-test">Take the no-photo quiz</a>
            </div>
          </div>
        </div>

        <!-- STAGE 2: SAMPLE -->
        <div class="quiz-stage" data-stage="2" aria-labelledby="stage2-heading">
          <div class="sampling-grid">
            <div>
              <div class="sample-canvas-wrap" id="sampleCanvasWrap">
                <canvas id="sampleCanvas"></canvas>
                <div class="sample-marker marker-skin current" id="markerSkin" hidden><span>S</span></div>
                <div class="sample-marker marker-eyes" id="markerEyes" hidden><span>E</span></div>
                <div class="sample-marker marker-hair" id="markerHair" hidden><span>H</span></div>
              </div>
            </div>
            <div class="sample-info">
              <h3 id="stage2-heading">Fine-tune your sample points</h3>
              <p>We auto-picked spots for skin, eyes and hair. Pick a tab, then click on the photo to correct that point, sampling all three gives a noticeably more accurate season match.</p>
              <div class="sample-target-tabs" role="tablist" aria-label="Choose what to sample">
                <button type="button" class="target-tab active" data-target="skin" role="tab" aria-selected="true"><span class="dot" aria-hidden="true"></span> Skin <span class="status">(required)</span></button>
                <button type="button" class="target-tab" data-target="eyes" role="tab" aria-selected="false"><span class="dot" aria-hidden="true"></span> Eyes <span class="status">(optional)</span></button>
                <button type="button" class="target-tab" data-target="hair" role="tab" aria-selected="false"><span class="dot" aria-hidden="true"></span> Hair <span class="status">(optional)</span></button>
              </div>
              <div class="swatch-live-group">
                <div class="mini-swatch" id="miniSkin"><span class="chip" style="background:#d9c3ea"></span><b>Skin</b><span class="hex">#D9C3EA</span></div>
                <div class="mini-swatch" id="miniEyes"><span class="chip" style="background:#2b2b2b"></span><b>Eyes</b><span class="hex">, </span></div>
                <div class="mini-swatch" id="miniHair"><span class="chip" style="background:#5b4636"></span><b>Hair</b><span class="hex">, </span></div>
              </div>
              <ul class="sampling-tips">
                <li>Natural daylight gives the most accurate reading</li>
                <li>For skin, avoid heavy makeup, shadows or filters</li>
                <li>Click anywhere on the photo to re-sample the active tab</li>
              </ul>
              <div class="stage-actions">
                <button class="btn btn-outline btn-sm" id="backToUpload">← Change Photo</button>
                <button class="btn btn-primary" id="confirmSample">Analyze My Colors →</button>
              </div>
            </div>
          </div>
        </div>

        <!-- STAGE 3: ANALYZING -->
        <div class="quiz-stage" data-stage="3" aria-labelledby="stage3-heading">
          <div class="analyzing-wrap">
            <div class="spinner" role="status" aria-live="polite"><span class="visually-hidden">Analyzing your photo</span></div>
            <h3 id="stage3-heading">Analyzing your color profile…</h3>
            <p id="analyzingText">Reading undertone…</p>
            <div class="progress-track"><div class="progress-fill" id="progressFill"></div></div>
          </div>
        </div>

        <!-- STAGE 4: RESULTS -->
        <div class="quiz-stage" data-stage="4" aria-labelledby="stage4-heading">
          <h3 id="stage4-heading" class="visually-hidden">Your color analysis results</h3>

          <div class="result-header">
            <div class="who">
              <img id="resultPhoto" class="result-photo" alt="Sampled area from your uploaded photo">
              <div>
                <h3>Your Season Is</h3>
                <p id="resultSeasonName" class="result-season" aria-live="polite">Spring</p>
                <p class="tagline" id="resultTagline">Warm &amp; Fresh</p>
                <p class="result-chips"><span class="r-chip">Undertone: <b id="detUndertone">Warm</b></span><span class="r-chip r-chip-contrast" id="detContrast"></span></p>
              </div>
            </div>
            <div class="result-actions">
              <button class="btn btn-outline btn-sm" id="favoriteBtn">${iconSvg('heart-outline')} Add to Favorites</button>
              <button class="btn btn-outline btn-sm" id="downloadBtn">⭳ Download Result Card</button>
              <button class="btn btn-outline btn-sm" id="shareResultBtn" aria-expanded="false" aria-controls="shareResultPanel">↗ Share My Season</button>
              <button class="btn btn-primary btn-sm" id="retakeBtn">↻ Retake Quiz</button>
            </div>
          </div>
          <ul class="share-panel share-panel-quiz" id="shareResultPanel" aria-label="Share your season on" hidden>
            <li><a class="share-chip share-whatsapp" data-share="whatsapp" href="https://wa.me/?text=https%3A%2F%2Fcoloranalyzerquiz.com" target="_blank" rel="noopener noreferrer">WhatsApp<span class="visually-hidden"> (opens in a new tab)</span></a></li>
            <li><a class="share-chip share-facebook" data-share="facebook" href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fcoloranalyzerquiz.com" target="_blank" rel="noopener noreferrer">Facebook<span class="visually-hidden"> (opens in a new tab)</span></a></li>
            <li><a class="share-chip share-x" data-share="x" href="https://twitter.com/intent/tweet?url=https%3A%2F%2Fcoloranalyzerquiz.com" target="_blank" rel="noopener noreferrer">X<span class="visually-hidden"> (opens in a new tab)</span></a></li>
            <li><a class="share-chip share-pinterest" data-share="pinterest" href="https://www.pinterest.com/pin/create/button/?url=https%3A%2F%2Fcoloranalyzerquiz.com" target="_blank" rel="noopener noreferrer">Pinterest<span class="visually-hidden"> (opens in a new tab)</span></a></li>
            <li><button type="button" class="share-chip share-copy" data-share="copy">Copy link</button></li>
          </ul>

          <div class="studio" id="photoStudio">
            <div class="studio-head">
              <h3 id="recolorHeading">${iconSvg('palette', 22)} Try Colors on Your Photo</h3>
              <p id="recolorDesc">Tap a color to see it on your outfit, or switch to Background to change what is behind you. It all happens on your device.</p>
            </div>
            <div class="studio-grid">
              <div class="studio-photo">
                <div class="drape-canvas-wrap">
                  <canvas id="drapeCanvas" width="476" height="560" aria-label="Your photo with the selected color applied" role="img"></canvas>
                  <div class="studio-busy" id="studioBusy" hidden><span class="studio-spinner" aria-hidden="true"></span><span>Finding the background…</span></div>
                </div>
                <p class="studio-applied" id="studioApplied"><span class="applied-chip" id="appliedChip" aria-hidden="true"></span><span id="appliedLabel">Outfit color</span> <b id="detHex">#000000</b> <button type="button" class="link-btn copy-btn" data-copy-target="detHex">Copy</button></p>
                <p class="drape-caption" id="drapeCaption">Upload a real photo to personalize this preview.</p>
                <div class="drape-btn-row">
                  <button type="button" class="btn btn-ghost btn-sm" id="resetStudioBtn">↺ Original</button>
                  <button type="button" class="btn btn-outline btn-sm" id="viewFullDrapeBtn" aria-label="View full size or crop">${iconSvg('fullscreen')} Full size</button>
                  <button type="button" class="btn btn-primary btn-sm" id="downloadDrapeBtn">⭳ Download</button>
                </div>
              </div>
              <div class="studio-controls">
                <div class="recolor-mode-toggle studio-tabs" role="group" aria-label="What do you want to change?">
                  <button type="button" class="mode-btn active" data-mode="clothing" aria-pressed="true">${iconSvg('tshirt')} Outfit color</button>
                  <button type="button" class="mode-btn" data-mode="background" aria-pressed="false">${iconSvg('image')} Background</button>
                </div>

                <div class="studio-panel" data-panel="clothing">
                  <p class="studio-label">Your best colors <span>these flatter you</span></p>
                  <div class="palette-row" id="drapeBestSwatches"></div>
                  <p class="studio-label">Colors to avoid <span>tap one to see the difference</span></p>
                  <div class="palette-row avoid-row" id="drapeAvoidSwatches"></div>
                  <p class="studio-label">Any other color</p>
                  <div class="drape-custom-row">
                    <label for="drapeColorPicker" class="visually-hidden">Pick an outfit color</label>
                    <input type="color" id="drapeColorPicker" value="#4f46e5">
                    <label for="drapeHexInput" class="visually-hidden">Outfit color hex code</label>
                    <input type="text" id="drapeHexInput" placeholder="#RRGGBB" maxlength="7">
                    <button type="button" class="btn btn-outline btn-sm" id="drapeCustomBtn">Apply</button>
                  </div>
                  <p class="drape-hint" id="drapeClickHint">Wrong part changing color? Tap your shirt or coat in the photo.</p>
                  <div class="garment-detect" id="garmentDetect" hidden>
                    <span class="chip" id="garmentDetectChip"></span>
                    <span>Changing this color in your photo: <b id="garmentDetectHex"></b></span>
                  </div>
                </div>

                <div class="studio-panel" data-panel="background" hidden>
                  <p class="studio-label">Plain colors</p>
                  <div class="bg-options" id="bgColorOptions"></div>
                  <p class="studio-label">Backdrops</p>
                  <div class="bg-options" id="bgBackdropOptions"></div>
                  <p class="studio-label">Your own background picture</p>
                  <div class="bg-upload-row">
                    <label class="btn btn-outline btn-sm" for="bgUploadInput">${iconSvg('image')} Upload a picture</label>
                    <input type="file" id="bgUploadInput" class="visually-hidden" accept="image/jpeg,image/png,image/webp">
                    <span class="bg-upload-note">JPG, PNG or WEBP, stays on your device</span>
                  </div>
                  <p class="studio-label">Any other color</p>
                  <div class="drape-custom-row">
                    <label for="bgColorPicker" class="visually-hidden">Pick a background color</label>
                    <input type="color" id="bgColorPicker" value="#e5e7eb">
                    <label for="bgHexInput" class="visually-hidden">Background color hex code</label>
                    <input type="text" id="bgHexInput" placeholder="#RRGGBB" maxlength="7">
                    <button type="button" class="btn btn-outline btn-sm" id="bgCustomBtn">Apply</button>
                  </div>
                  <p class="studio-status" id="bgStatus" aria-live="polite"></p>
                </div>
              </div>
            </div>
          </div>
          <div class="palette-block">
            <div class="palette-head-row">
              <h3>${iconSvg('palette', 20)} Your Full Palette</h3>
              <div class="add-color-row">
                <label for="addColorPicker" class="visually-hidden">Pick a custom color</label>
                <input type="color" id="addColorPicker" value="#4f46e5">
                <label for="addColorHexInput" class="visually-hidden">Custom color hex code</label>
                <input type="text" id="addColorHexInput" placeholder="#RRGGBB" maxlength="7">
                <button type="button" class="btn btn-outline btn-sm" id="addColorBtn">+ Add Color</button>
              </div>
            </div>
            <p class="add-color-hint">Made your own shade? Add it here and it'll join your best colors below, ready to click, copy or apply.</p>
            <div class="palette-row" id="bestPalette"></div>

            <h3>${iconSvg('cancel', 20)} Colors To Avoid</h3>
            <div class="palette-row avoid-row" id="avoidPalette"></div>

            <div class="tips-grid">
              <div class="tip-card"><p class="tip-title">${iconSvg('ring')} Best Metals</p><p id="tipMetals"></p></div>
              <div class="tip-card"><p class="tip-title">${iconSvg('lipstick')} Makeup Tone</p><p id="tipMakeup"></p></div>
              <div class="tip-card"><p class="tip-title">${iconSvg('dress')} Styling Tip</p><p id="tipStyling"></p></div>
              <div class="tip-card"><p class="tip-title">${iconSvg('neutral')} Best Neutrals</p><p id="tipNeutrals"></p></div>
            </div>

          </div>
        </div>
      </div>
    </div>
  </section>

`;

// Season palette explorer. Split from the quiz block so the homepage content
// sections can sit between them (see app/page.js for the order).
export const QUIZ_SEASONS_HTML = `
  <!-- SEASON EXPLORER -->
  <section id="seasons" class="alt-bg hs-seasons-explorer" aria-labelledby="seasonsHeading">
    <div class="container">
      <h2 id="seasonsHeading" class="visually-hidden">Season palette explorer</h2>
      <div class="season-tabs" id="seasonTabs" role="tablist" aria-label="Choose a season to preview"></div>
      <div id="seasonCardMount"></div>
    </div>
  </section>

`;

// Color harmony generator, one of the "More free color tools".
export const QUIZ_HARMONY_HTML = `
  <!-- COLOR HARMONY GENERATOR -->
  <section id="harmony" aria-labelledby="harmonyHeading">
    <div class="container">
      <div class="section-head">
        <p class="tc-kicker">Color wheel</p>
        <h2 id="harmonyHeading">Color Harmony Generator &amp; <span class="grad-text">Color Wheel</span></h2>
        <p>Pick any shade with the color picker and see which colors go together on the color wheel. Then try them on your photo as a new shirt or background color.</p>
      </div>
      <div class="harmony-panel hx">
        <div class="harmony-grid hx-grid">
          <div class="harmony-controls hx-controls">
            <div class="hx-picker">
              <div class="hx-wheel" id="harmonyWheel" aria-hidden="true">
                <span class="hx-wheel-hole"><span class="hx-wheel-base" id="harmonyWheelBase"></span></span>
              </div>
              <div class="hx-picker-side">
                <p class="hx-label">1. Pick a base color</p>
                <div class="harmony-input-row hx-input-row">
                  <label for="harmonyColorPicker" class="visually-hidden">Pick a base color</label>
                  <input type="color" id="harmonyColorPicker" value="#4f46e5">
                  <label for="harmonyHexInput" class="visually-hidden">Hex value</label>
                  <input type="text" id="harmonyHexInput" value="#4F46E5" maxlength="7" aria-label="Hex color code" placeholder="#4F46E5">
                  <button type="button" class="btn btn-primary btn-sm" id="harmonyGenerateBtn">Generate →</button>
                </div>
                <p class="harmony-hint">Enter a hex code, use the picker, or start from a quick pick.</p>
                <div class="harmony-quickpicks hx-quick">
                  <span>Quick picks</span>
                  <div class="harmony-quick-row" id="harmonyQuickRow"></div>
                </div>
              </div>
            </div>
            <p class="hx-label hx-label-results">2. Tap any color to try it on the photo and copy its hex code</p>
            <div id="harmonyResults" class="hx-results"></div>
          </div>
          <div class="harmony-photo-col hx-photo">
            <p class="hx-label">3. Preview</p>
            <div class="recolor-mode-toggle" role="group" aria-label="What should we recolor?">
              <button type="button" class="mode-btn active" data-mode="clothing" aria-pressed="true">${iconSvg('tshirt')} Clothing</button>
              <button type="button" class="mode-btn" data-mode="background" aria-pressed="false">${iconSvg('image')} Background</button>
            </div>
            <div class="drape-canvas-wrap">
              <canvas id="harmonyCanvas" width="680" height="800"></canvas>
            </div>
            <p class="drape-caption" id="harmonyCaption">Take the quiz above to personalize this preview with your own photo.</p>
            <p class="drape-hint" id="harmonyClickHint" hidden>Click your coat/shirt in the photo above to tell us exactly what to recolor.</p>
            <div class="drape-btn-row">
              <button type="button" class="btn btn-outline btn-sm" id="viewFullHarmonyBtn">${iconSvg('fullscreen')} Full size</button>
              <button type="button" class="btn btn-primary btn-sm" id="downloadHarmonyBtn">⭳ Download</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

`;

// Rendered right after the Undertone Check (see app/page.js).
export const QUIZ_FAVORITES_HTML = `
  <!-- FAVORITES, hidden until the visitor has saved at least one result
       (quiz-logic.js renderFavorites() toggles the hidden attribute). -->
  <section id="favorites" class="fav-section" hidden aria-labelledby="favoritesHeading">
    <div class="container">
      <div class="section-head">
        <h2 id="favoritesHeading">Your Favorite Palettes</h2>
        <p>Results you've saved stay right here in your browser.</p>
      </div>
      <div id="favoritesMount"></div>
    </div>
  </section>
`;

export const QUIZ_TAIL_HTML = `
<div class="toast-region" id="toastRegion" aria-live="polite"></div>

<!-- VIEW FULL SIZE / CROP MODAL -->
<div class="crop-modal" id="cropModal" hidden role="dialog" aria-modal="true" aria-labelledby="cropModalTitle">
  <div class="crop-modal-inner">
    <button type="button" class="crop-close" id="cropCloseBtn" aria-label="Close">${iconSvg('close', 20)}</button>
    <h3 id="cropModalTitle">View Full-Size Photo</h3>
    <p class="crop-hint" id="cropModalHint">Drag the corner handles to crop. "Apply Crop" keeps it as your working photo so you can still try other colors before downloading, or just download this crop right away.</p>
    <div class="crop-stage" id="cropStage">
      <canvas id="cropCanvas"></canvas>
      <div class="crop-box" id="cropBox">
        <div class="crop-handle" data-corner="nw"></div>
        <div class="crop-handle" data-corner="ne"></div>
        <div class="crop-handle" data-corner="sw"></div>
        <div class="crop-handle" data-corner="se"></div>
      </div>
    </div>
    <div class="crop-actions">
      <button type="button" class="btn btn-outline btn-sm" id="cropResetBtn">Reset Crop</button>
      <button type="button" class="btn btn-outline btn-sm" id="cropApplyBtn">${iconSvg('check')} Apply Crop</button>
      <button type="button" class="btn btn-primary btn-sm" id="cropDownloadBtn">⭳ Download</button>
    </div>
  </div>
</div>
`;
