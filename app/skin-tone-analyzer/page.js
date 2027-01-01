import Link from '@/components/Link';
import { OG_DEFAULTS } from '@/lib/site-config';
import ToolPage from '@/components/ToolPage';
import SkinToneAnalyzer from '@/components/SkinToneAnalyzer';

// Tool page for "skin tone analyzer" / "what is my skin tone".
// Photo analysis runs in the browser; nothing is uploaded.

const PATH = '/skin-tone-analyzer';
const TITLE = 'Skin Tone Analyzer: Find Your Undertone from a Photo';
const DESCRIPTION =
  'Free skin tone analyzer: upload a selfie or pick your skin color to find your skin depth, undertone and best colors. Your photo never leaves your device.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ['skin tone and undertone analysis', 'skin tone detector', 'skin tone check', 'skin tone identifier', 'free skin tone analysis', 'skin tone analyzer free', 'find my skin tone', 'find my skin tone online', 'find my skin tone online free', 'find my skin tone with picture', 'find my skin tone and undertone', 'find my skin tone and undertone online', 'what is my skin tone quiz', 'what is my skin tone upload photo', 'what is my skin tone photo test', 'what is my skin tone free', 'what is my skin tone and undertone', 'what is my skin tone color', 'skin tone analyzer', 'what is my skin tone', 'skin tone finder', 'skin tone test', 'skin undertone analyzer', 'skin color analyzer', 'skin tone from photo', 'skin tone analysis', 'skin tone scanner online', 'skin tone scanner', 'skin color scanner', "what's my skin tone", 'whats my skin tone', 'skin tone detector', 'skin tone checker', 'skin tone identifier', 'skin tone matcher', 'skin color detector', 'skin color finder online', 'skin tone finder online', 'skin tone checker online', 'online skin tone analyzer', 'online skin tone detector', 'free skin tone analyzer', 'skin tone analyzer online free', 'skin tone analyzer from photo', 'skin tone detector from photo', 'skin tone detector from image', 'skin undertone detector', 'skin undertone detector online', 'skin tone quiz', 'skin tone color picker', 'skin tone color palette generator', 'what skin tone am i'],
  alternates: { canonical: PATH },
  openGraph: { ...OG_DEFAULTS, url: PATH, title: TITLE, description: DESCRIPTION },
};

const CARDS = {
  heading: 'Skin Tone vs Undertone',
  sub: 'The analyzer reads both from the color of your skin.',
  items: [
    { name: 'Skin tone (depth)', swatches: ['#F3D3B5', '#E8BF98', '#C99467', '#A8703F', '#6E4423'], text: 'How light or dark your skin is: fair, light, medium, tan or deep. It can change with a tan.' },
    { name: 'Undertone', swatches: ['#E8BF98', '#E6BCAE', '#E5BFA4', '#DCC098'], text: 'The color underneath: warm, cool, neutral or olive. It stays the same all your life.' },
    { name: 'Why both matter', swatches: ['#F27E63', '#D47A95', '#3E8E8A', '#2E6B6B'], text: 'Depth decides how light or deep your colors should be; undertone decides warm or cool.' },
  ],
};

// Hero illustration: a portrait with the cheek sample point, next to a
// small result panel (depth swatches and a cool-to-warm meter). Decorative.
function HeroArt() {
  const depths = ['#F3D4C3', '#E8BFA4', '#C99877', '#A8714F', '#6F4430'];
  return (
    <svg className="sta-hero-svg" viewBox="0 0 440 300" role="img" aria-label="Illustration: a face with a sample point on the cheek, next to skin tone swatches and an undertone meter">
      <rect x="1" y="1" width="438" height="298" rx="22" className="sta-art-card" />
      <rect x="22" y="24" width="188" height="252" rx="18" className="sta-art-photo" />
      <path d="M48 276c6-44 32-66 68-66s62 22 68 66" className="sta-art-shirt" />
      <path d="M102 196v18M130 196v18" className="sta-art-line" />
      <ellipse cx="116" cy="140" rx="48" ry="60" className="sta-art-skin" />
      <path d="M64 140c-6-46 20-74 52-74s60 26 52 74c-4-15-12-26-23-32-15 13-42 17-65 11-8 4-14 11-16 21z" className="sta-art-hair" />
      <circle cx="98" cy="142" r="3.8" className="sta-art-ink" />
      <circle cx="134" cy="142" r="3.8" className="sta-art-ink" />
      <path d="M114 148c-2 8-4 14 2 15" className="sta-art-line" />
      <path d="M104 176c7 5 17 5 24 0" className="sta-art-line" />
      <circle cx="90" cy="162" r="12" className="sta-art-target" />
      <circle cx="90" cy="162" r="3" className="sta-art-dot" />
      <rect x="230" y="24" width="188" height="252" rx="18" className="sta-art-panel" />
      <rect x="248" y="44" width="92" height="10" rx="5" className="sta-art-bar" />
      <rect x="248" y="62" width="140" height="8" rx="4" className="sta-art-bar sta-art-bar-soft" />
      {depths.map((c, i) => (
        <rect key={c} x={248 + i * 31} y="88" width="25" height="25" rx="8" fill={c} className={i === 2 ? 'sta-art-pick' : undefined} />
      ))}
      <rect x="248" y="134" width="152" height="10" rx="5" className="sta-art-meter" />
      <circle cx="356" cy="139" r="8" className="sta-art-knob" />
      <rect x="248" y="166" width="70" height="8" rx="4" className="sta-art-bar sta-art-bar-soft" />
      {['#F27E63', '#D4A017', '#2E8B7A', '#B5532A', '#6B7A2E'].map((c, i) => (
        <circle key={c} cx={262 + i * 31} cy="200" r="12" fill={c} />
      ))}
      <rect x="248" y="232" width="152" height="26" rx="13" className="sta-art-btn" />
    </svg>
  );
}

const HERO_CHECKS = ['Free, no sign-up', 'Photo never leaves your device', 'Skin depth and undertone', 'Colors and jewelry metal', 'Works without a photo too'];

const DISCOVER = [
  { href: '/undertone-test', label: 'Undertone test: six quick questions' },
  { href: '/guides/how-to-find-your-skin-tone', label: 'How to find your skin tone' },
  { href: '/guides/skin-tone-chart', label: 'Skin tone chart with hex codes' },
  { href: '/guides/skin-undertone-chart', label: 'Skin undertone chart' },
  { href: '/foundation-undertone-finder', label: 'Foundation undertone finder' },
];

const TOC = [
  { id: 'sta-cards', label: 'Skin tone vs undertone' },
  { id: 'sta-how', label: 'Photo tips' },
  { id: 'guide-skintoneanalyzer', label: 'How the analyzer works' },
  { id: 'tg-from-color-to-skin-tone', label: 'From color to skin tone' },
  { id: 'tg-why-photos-can-mislead', label: 'Why photos can mislead' },
  { id: 'sta-faq', label: 'FAQ' },
];

const FAQS = [
  { q: 'How do I find my skin tone?', a: 'Look at your skin in daylight without makeup, ideally on your cheek or inner wrist. Its lightness is your skin tone (fair to deep) and its underlying color is your undertone. The analyzer above reads both from a photo or a color you pick.' },
  { q: 'Is my photo uploaded anywhere?', a: 'No. The photo is opened and analyzed inside your browser and is never sent to a server or stored.' },
  { q: 'How accurate is a skin tone analyzer?', a: 'Depth is usually reliable. Undertone from a photo is an estimate, because camera white balance, filters and indoor light can shift colors. Use a daylight photo with no filter, and confirm your undertone with the six-question undertone test.' },
  { q: 'Is this a skin tone detector or checker?', a: 'Yes. It works as a free online skin tone detector, checker, identifier and finder: upload a photo or pick a color, and it detects your skin depth and undertone and shows colors that suit you. It runs in your browser, so the image is not uploaded.' },
  { q: 'Can it detect my skin undertone from a photo?', a: 'It estimates your undertone (warm, cool, neutral or olive) from the skin color in the photo. For the most reliable result, use a daylight selfie with no filter and confirm with the undertone test.' },
  { q: 'What is the difference between skin tone and complexion?', a: 'Skin tone usually means how light or dark your skin is. Complexion often also includes texture and condition, like oily, dry or even. For choosing colors, skin tone and undertone are what matter.' },
  { q: 'Can I use it as a skin color finder?', a: 'Yes. It works as a skin color finder: it samples your skin color from a photo, tells you your depth (fair, light, medium, tan or deep) and undertone, and shows colors to try for that undertone.' },
  { q: 'Is this a skin undertone analysis too?', a: 'Yes. Along with depth it gives a quick skin undertone analysis (warm, cool, neutral or olive). Confirm it with the free undertone test, because indoor light can shift the result.' },
  { q: 'Can I get a skin tone analysis from a selfie?', a: 'Yes. Upload or take a selfie in daylight and the tool works as a skin tone identifier: it reads your depth and undertone from your cheek in a few seconds. Your photo never leaves your device.' },
];

export default function SkinToneAnalyzerPage() {
  return (
    <ToolPage
      path={PATH}
      crumb="Skin Tone Analyzer"
      appName="Skin Tone Analyzer"
      description={DESCRIPTION}
      eyebrowIcon="face"
      eyebrow="Free skin tone analyzer"
      h1="Skin Tone Analyzer:"
      h1Accent="Find Your Skin Tone and Undertone"
      lead="Upload a selfie and tap your cheek, or answer two quick questions, to see your skin depth, your likely undertone and the colors that suit you. Everything runs on your device."
      alt={<>No photo? Take the <Link href="/undertone-test">six-question undertone test</Link> instead, or read <Link href="/guides/how-to-find-your-skin-tone">how to find your skin tone</Link>.</>}
      heroChecks={HERO_CHECKS}
      heroArt={<HeroArt />}
      heroMeta={<>Free tool by Color Analysis Quiz · Updated December 2026 · <a href="#guide-skintoneanalyzer">How it works</a></>}
      discover={DISCOVER}
      toc={TOC}
      tool={<SkinToneAnalyzer />}
      cards={CARDS}
      prose={{
        heading: 'How to Take a Good Photo for Analysis',
        body: (
          <p>
            Face a window in daylight, turn off beauty filters and HDR, remove makeup and keep
            colored light (a red wall, a green top) out of the frame. Tap the flattest part of
            your cheek, not a shadow, shiny spot or blush. Then use your result with the{' '}
            <Link href="/foundation-undertone-finder">foundation undertone finder</Link> and the{' '}
            <Link href="/what-season-am-i">what season am I quiz</Link>.
          </p>
        ),
      }}
      faqs={FAQS}
      faqHeading="Skin Tone Analyzer FAQ"
      idPrefix="sta"
    />
  );
}
