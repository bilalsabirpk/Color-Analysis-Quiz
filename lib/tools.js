// One list of the site's free tools. Used by the header "Tools" menu,
// the homepage tools section and the "Related Tools" block on tool pages,
// so adding a tool here adds it everywhere. `group` sorts the header menu
// and decides which tools are shown as "related" first.

export const TOOL_GROUPS = [
  { key: 'season', label: 'Find your season' },
  { key: 'skin', label: 'Undertone & skin' },
  { key: 'makeup', label: 'Makeup shades' },
  { key: 'style', label: 'Colors, hair & style' },
];

export const TOOLS = [
  { group: 'season', href: '/#quiz', icon: 'camera', title: 'Photo Color Analysis', short: 'Upload a selfie and get your color season.', accent: 'purple', tagline: 'Find your season from a selfie', desc: 'Upload a daylight selfie. We read your skin, hair and eye colors and match them to one of the four color seasons, with your full palette.' },
  { group: 'season', href: '/what-season-am-i', icon: 'flower', title: 'What Season Am I? Quiz', short: 'Six questions, no photo: find your color season.', accent: 'pink', tagline: 'No photo needed', desc: 'Answer six quick questions about your skin, hair, eyes and veins to find your color season and its best colors.' },
  { group: 'season', href: '/12-season-color-quiz', added: '2026-12', icon: 'palettes', title: '12 Season Color Quiz', short: 'Eight questions: find your exact sub-season.', accent: 'teal', tagline: 'Which of the 12 seasons are you', desc: 'Answer eight quick questions to find which of the 12 sub-seasons you are, from Light Spring to Bright Winter, with your colors.' },
  { group: 'season', href: '/contrast-test', icon: 'contrast', title: 'Contrast Level Test', short: 'Low, medium or high contrast? How to dress it.', accent: 'indigo', tagline: 'Low, medium or high contrast', desc: 'Find out how much contrast there is between your hair, eyes and skin, and how to dress for it.' },
  { group: 'season', href: '/seasonal-color-palettes', icon: 'palettes', title: 'All 12 Seasonal Palettes', short: 'Every season palette with hex codes.', accent: 'amber', tagline: 'Hex codes for all 12 seasons', desc: 'Browse every seasonal palette with its best colors, neutrals and colors to avoid, ready to copy.' },
  { group: 'skin', href: '/skin-tone-analyzer', icon: 'face', title: 'Skin Tone Analyzer', short: 'Your skin tone and undertone from a photo.', accent: 'rose', tagline: 'Tone and undertone from a photo', desc: 'Tap your cheek on a selfie, or answer two questions, to see your skin depth, undertone and matching colors.' },
  { group: 'skin', href: '/undertone-test', icon: 'target', title: 'Undertone Test', short: 'Warm, cool or neutral? Plus your best colors.', accent: 'teal', tagline: 'Warm, cool or neutral', desc: 'Six quick questions reveal your skin undertone, plus the colors and jewelry metal that suit it.' },
  { group: 'skin', href: '/foundation-undertone-finder', icon: 'foundation', title: 'Foundation Shade Finder', short: 'Match your foundation undertone and depth', accent: 'amber', tagline: 'Match depth and undertone', desc: 'Find the foundation undertone and depth that blends into your skin, with shade names to look for.' },
  { group: 'skin', href: '/concealer-shade-finder', icon: 'eyedropper', title: 'Concealer Shade Finder', short: 'Concealer shade and color corrector for you.', accent: 'pink', tagline: 'Shade and color corrector', desc: 'Get the concealer shade for under your eyes and the color corrector that cancels dark circles or redness.' },
  { group: 'skin', href: '/gold-or-silver-jewelry-test', icon: 'ring', title: 'Gold or Silver Test', short: 'Find the jewelry metal that flatters you.', accent: 'amber', tagline: 'Find your jewelry metal', desc: 'A short quiz that tells you whether gold, silver or rose gold flatters your skin most.' },
  { group: 'makeup', href: '/makeup-cheat-sheet', added: '2026-12', icon: 'sheet', title: 'Makeup Cheat Sheet', short: 'Printable makeup guide for your season.', accent: 'purple', tagline: 'Your season on one printable page', desc: 'Lipstick, blush, eyeshadow, eyeliner and hair colors for your season on one page you can print or save as a PDF.' },
  { group: 'makeup', href: '/lipstick-color-finder', icon: 'lipstick', title: 'Lipstick Shade Finder', short: 'Nude, everyday and bold shades for your season.', accent: 'rose', tagline: 'Nude, everyday and bold', desc: 'Get lipstick shades for your season, from a soft nude to a bold statement color, with hex codes.' },
  { group: 'makeup', href: '/blush-color-finder', icon: 'blush', title: 'Blush Color Finder', short: 'The blush shades that suit your season.', accent: 'pink', tagline: 'Blush shades for your season', desc: 'Find the blush colors that give your skin a natural flush, and the ones to skip.' },
  { group: 'makeup', href: '/eyeshadow-color-finder', icon: 'eye', title: 'Eyeshadow Color Finder', short: 'Neutrals, accent colors and eyeliner for you.', accent: 'indigo', tagline: 'Neutrals, accents and liner', desc: 'Eyeshadow neutrals, accent shades and eyeliner colors that bring out your eyes.' },
  { group: 'style', href: '/does-this-color-suit-me', icon: 'check-circle', title: 'Does This Color Suit Me?', short: 'Check any color against your season palette.', accent: 'teal', tagline: 'Check any color or hex code', desc: 'Pick any color and see how well it suits each season, with closer alternatives if it does not.' },
  { group: 'style', href: '/glasses-frame-color-finder', added: '2026-12', icon: 'glasses', title: 'Glasses Frame Color Finder', short: 'Frame colors that suit your skin tone.', accent: 'indigo', tagline: 'Frame colors for your skin tone', desc: 'Find the glasses frame colors that brighten your face, from tortoiseshell to black, based on your undertone and contrast.' },
  { group: 'season', href: '/printable-color-palette', added: '2026-12', icon: 'printer', title: 'Printable Color Palette', short: 'Free palette card and PDF for your season.', accent: 'teal', tagline: 'Print your season', desc: 'Print or download your seasonal color palette as a full page or a wallet swatch card, with hex codes, neutrals and metals.' },
  { group: 'season', href: '/compare-color-seasons', added: '2026-12', icon: 'palettes', title: 'Compare Color Seasons', short: 'Two season palettes side by side.', accent: 'indigo', tagline: 'Any two of the 12 seasons', desc: 'Compare any two color seasons: palettes, traits, metals, shared colors and both palettes draped on your photo.' },
  { group: 'style', href: '/outfit-color-matcher', added: '2026-12', icon: 'tshirt', title: 'Outfit Color Matcher', short: 'What colors go with your clothes.', accent: 'rose', tagline: 'What colors go with what', desc: 'Pick a clothing color to see four outfits, the colors that go with it and which seasons wear it best.' },
  { group: 'season', href: '/color-depth-test', added: '2026-12', icon: 'contrast', title: 'Color Depth Test', short: 'Light, medium or deep coloring?', accent: 'amber', tagline: 'Light or deep coloring', desc: 'Six questions tell you if your coloring is light, medium or deep, and which colors suit that depth.' },
  { group: 'season', href: '/what-colors-look-good-on-me', added: '2026-12', icon: 'palette', title: 'What Colors Look Good on Me?', short: 'Seven questions: the colors that suit you.', accent: 'purple', tagline: 'Your colors in one minute', desc: 'Answer seven quick questions to see the colors that look good on you: near your face, neutrals, statement colors and what to avoid.' },
  { group: 'style', href: '/color-palette-from-image', added: '2026-12', icon: 'eyedropper', title: 'Color Palette From Image', short: 'Get hex codes from any photo.', accent: 'teal', tagline: 'Picture to palette', desc: 'Upload any image to get its main colors as hex codes, pick single colors and see which color season the palette matches.' },
  { group: 'season', href: '/color-drape-test', added: '2026-12', icon: 'dress', title: 'Virtual Color Drape Test', short: 'Compare colored drapes on your own photo.', accent: 'rose', tagline: 'Digital draping on your photo', desc: 'Compare colored drapes under your face on your own photo in six rounds to find your color season.' },
  { group: 'makeup', href: '/lipstick-try-on', added: '2026-12', icon: 'lipstick', title: 'Lipstick Try-On', short: 'Test lipstick shades on your own photo.', accent: 'rose', tagline: 'Try shades on your photo', desc: 'Tap your lips on a selfie and try nude, pink, red and berry lipsticks for your color season.' },
  { group: 'style', href: '/hair-color-try-on', added: '2026-12', icon: 'hair', title: 'Hair Color Try-On', short: 'Preview new hair colors on your photo.', accent: 'amber', tagline: 'Preview hair colors on your photo', desc: 'Tap your hair on a photo and preview blonde, copper, brown, red and black shades for your season.' },
  { group: 'skin', href: '/eye-color-analyzer', added: '2026-12', icon: 'eye', title: 'Eye Color Analyzer', short: 'Find your eye color and the colors that make it pop.', accent: 'teal', tagline: 'What is my eye color?', desc: 'Tap your iris on a photo or pick your eye color to see its name, hex code and the colors that make it stand out.' },
  { group: 'style', href: '/hijab-color-finder', icon: 'person', title: 'Hijab Color Finder', short: 'Everyday and statement hijab colors for you.', accent: 'purple', tagline: 'Everyday and statement colors', desc: 'Find hijab colors that brighten your face, for everyday wear and special occasions.' },
  { group: 'style', href: '/hair-color-finder', icon: 'hair', title: 'Hair Color Finder', short: 'Hair colors that suit your skin tone.', accent: 'amber', tagline: 'Shades for your skin tone', desc: 'Hair colors and highlights that suit your skin tone and undertone, with shades to avoid.' },
  { group: 'style', featured: true, href: '/color-palette-generator', icon: 'brush', title: 'Color Palette Generator', short: 'Random, one-color or seasonal palettes with hex codes.', accent: 'indigo', tagline: 'Random, single-color or seasonal', desc: 'Create color palettes, lock the colors you like, and copy hex codes or download a PNG.' },
  { group: 'style', href: '/color-harmony-generator', icon: 'palette', title: 'Color Harmony Generator', short: 'See which colors go together, with hex codes.', accent: 'teal', tagline: 'Colors that go together', desc: 'See complementary, analogous and other color harmonies for any color, with hex codes.' },
  { group: 'style', href: '/embed-widget', icon: 'code', title: 'Embed the Quiz', short: 'Add a free color season quiz to your website.', accent: 'purple', tagline: 'For website owners', desc: 'Add a free color season quiz to your own website with one line of code.' },
];

// Up to `max` other tools for a page: same group first, then the rest in
// list order. The webmaster-only embed page is left out.
export function relatedTools(current, max = 9) {
  const self = TOOLS.find((t) => t.href === current);
  const pool = TOOLS.filter((t) => t.href !== current && t.href !== '/embed-widget');
  const same = self ? pool.filter((t) => t.group === self.group) : [];
  const rest = pool.filter((t) => !same.includes(t));
  return [...same, ...rest].slice(0, max);
}

// Tool pages that have a Pinterest pin image at /public/pins/<slug>.jpg
// (1000 × 1500). ToolPage shows it with a "Save to Pinterest" button.
export const PIN_IMAGES = new Set([
  '/lipstick-color-finder',
  '/foundation-undertone-finder',
  '/hair-color-finder',
  '/gold-or-silver-jewelry-test',
  '/blush-color-finder',
  '/eyeshadow-color-finder',
  '/concealer-shade-finder',
  '/does-this-color-suit-me',
  '/contrast-test',
  '/skin-tone-analyzer',
  '/hijab-color-finder',
]);
