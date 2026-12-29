// Extra sections built from the 28-day Search Console report (28 Dec 2026).
// Each guide below already shows up on Google for these searches, mostly at
// positions 2-9, but the page did not answer the exact question. A section is
// added just before the guide's "quick answers" heading, and the guide's
// dateModified moves to `updated`. Facts and hex codes repeat only what the
// guide already shows. No title or description changes (title freeze).

export const EXTRA_SECTIONS = {
  'how-to-find-your-foundation-shade': {
    updated: '2026-12-28',
    blocks: [
      { type: 'h2', text: 'What foundation shade am I? Quick chart' },
      { type: 'p', text: 'Put the two answers from Steps 1 and 2 together. The table shows where most people land and which words to look for on the bottle.' },
      { type: 'table', caption: 'Foundation shade by depth and undertone', head: ['Your skin', 'Cool (C, P, R)', 'Neutral (N)', 'Warm (W, Y, G)'], rows: [
        ['Fair', 'Porcelain, cool ivory', 'Fair, neutral ivory', 'Warm ivory, light golden'],
        ['Light', 'Light rose, cool beige', 'Light, natural beige', 'Light golden, sand'],
        ['Medium', 'Cool beige, rose beige', 'Medium, natural', 'Honey, golden beige'],
        ['Tan', 'Cool tan', 'Tan, natural tan', 'Caramel, golden tan'],
        ['Deep', 'Cool espresso, deep rose', 'Deep, chestnut', 'Deep golden, mahogany'],
      ] },
      { type: 'p', text: 'Olive skin usually needs an O or neutral-warm shade from the same row. For a full list of names, see [foundation shade names](/guides/foundation-shade-names).' },
      { type: 'h2', text: 'Finding your foundation shade: quick answers' },
      { type: 'faq', items: [
        { q: 'How do I know my foundation shade?', a: 'Find your undertone (cool, warm, neutral or olive), then your depth (fair to deep), and use the chart above to pick the shade names to try. Swatch three neighbouring shades on your jaw in daylight and keep the one that disappears.' },
        { q: 'How do I find my shade of foundation online?', a: 'Start with a shade you already wear and look it up in the brand\u2019s shade finder, or match by undertone letter and depth. Online foundation color match tools are a good start, but always check the swatch in daylight when it arrives.' },
        { q: 'How do I compare foundation shades between brands?', a: 'A foundation shade comparison only works if you compare depth and undertone, not the name. "Ivory" in one brand can be "Light Beige" in another, so match the undertone letter first, then the depth number.' },
        { q: 'Why does my foundation look orange or grey?', a: 'Orange usually means the undertone is too warm or the shade is too deep; grey or ashy means it is too light or too cool for you. Step 5 above shows how to fix each one.' },
      ] },
    ],
  },
  'best-hair-color-for-your-skin-tone': {
    updated: '2026-12-28',
    blocks: [
      { type: 'h2', text: 'Best hair color for your skin tone: quick answers' },
      { type: 'faq', items: [
        { q: 'What hair colour suits my skin tone?', a: 'Match the hair tone to your undertone: golden, copper and caramel for warm skin; ash, espresso and cool blonde for cool skin; chocolate and soft brown for neutral skin. Stay within about two shades of your natural color.' },
        { q: 'How do I test a hair color before dyeing?', a: 'Hold a piece of fabric or a printed swatch in that color next to your face in daylight, or try it on a selfie with the free [hair color try-on](/hair-color-try-on).' },
        { q: 'Is ash or golden hair better for me?', a: 'If gold jewelry looks better on you, golden tones usually suit you; if silver looks better, ash tones usually do. Neutral undertones can wear both.' },
      ] },
    ],
  },
  'ivory-skin-tone': {
    updated: '2026-12-28',
    blocks: [
      { type: 'h2', text: 'Ivory foundation for which skin tone?' },
      { type: 'p', text: 'An ivory foundation is made for light skin: deeper than porcelain, lighter than beige. The word on its own does not tell you the undertone, so read the small letter or word next to it. Use this table to match the shade name on the bottle to your skin.' },
      { type: 'table', caption: 'Ivory foundation shades and the skin they suit', head: ['Shade name', 'Suits', 'Undertone letter', 'Reference'], rows: [
        ['Cool ivory (pink or rose ivory)', 'Light skin with pink or rosy cheeks that burns easily', 'C or P', '#F2D6CB'],
        ['Natural or neutral ivory', 'Light skin that looks neither pink nor golden', 'N', '#F1D8C2'],
        ['Ivory', 'Light skin, usually neutral to slightly warm', 'N or W', '#F3DCC4'],
        ['Warm ivory (golden ivory)', 'Light skin with a peach or golden cast that tans a little', 'W or Y', '#F0D3B2'],
      ] },
      { type: 'p', text: 'A fair ivory skin tone usually needs the cool or neutral version; a light skin that tans easily usually needs warm ivory. Always swatch three shades on your jaw in daylight and keep the one that disappears. Not sure of your undertone? Take the free [undertone test](/undertone-test) first, or see the full list of [foundation shade names](/guides/foundation-shade-names).' },
    ],
  },
  'honey-skin-tone': {
    updated: '2026-12-28',
    blocks: [
      { type: 'h2', text: 'Light honey, golden honey and honey beige skin' },
      { type: 'p', text: 'Honey covers a range of warm light-medium to medium skin. These are the names people use most, matched to the shades on this page.' },
      { type: 'table', caption: 'Honey skin tone names', head: ['Name', 'What it looks like', 'Reference'], rows: [
        ['Honey beige skin tone', 'Light-medium, between beige and honey, with a soft golden glow', '#DDB48A to #D7A773'],
        ['Light honey skin tone', 'The lightest honey: warm, sunny, tans easily', '#D7A773'],
        ['Golden honey skin tone', 'Medium honey with a clear yellow-gold cast', '#CC9966'],
        ['Honey', 'Classic medium honey colored skin', '#C68E5A'],
        ['Cool honey skin tone', 'Honey depth, but the cheeks look rosy rather than golden', '#C68E5A'],
        ['Deep or honey brown', 'The deepest honey, close to caramel', '#A8743F'],
      ] },
      { type: 'p', text: 'Most honey complexions are warm, so they suit gold jewelry, coral, turquoise and warm gold. A cool honey skin tone is less common: it looks better in periwinkle, teal and warm navy than in orange. Check yours with the free [skin tone analyzer](/skin-tone-analyzer).' },
    ],
  },
  'chocolate-skin-tone': {
    updated: '2026-12-28',
    blocks: [
      { type: 'h2', text: 'Light chocolate, milk chocolate and dark chocolate skin' },
      { type: 'table', caption: 'Chocolate skin tone names', head: ['Name', 'What it looks like', 'Reference'], rows: [
        ['Light chocolate skin tone', 'Milk chocolate depth, often warm; also called milk chocolate skin color', '#7B4A2D'],
        ['Warm chocolate', 'Medium-deep brown with a red or golden glow', '#6E4423'],
        ['Chocolate', 'Classic deep brown chocolate complexion', '#5C3A21'],
        ['Cool chocolate', 'Deep brown with a blue or plum cast', '#57382E'],
        ['Dark chocolate skin tone', 'Very deep, rich brown', '#4A2E20'],
      ] },
      { type: 'p', text: 'Every chocolate shade can wear strong color. Lighter, warmer chocolate shines in mustard, tangerine and gold; darker or cooler chocolate looks striking in cobalt, fuchsia, emerald and crisp white.' },
    ],
  },
  'types-of-brown-skin-tones': {
    updated: '2026-12-28',
    blocks: [
      { type: 'h2', text: 'Dark skin tone names, from deep brown to ebony' },
      { type: 'p', text: 'These names are mostly borrowed from coffee, chocolate and wood. They describe depth, not undertone, so two people with the same name can need different colors.' },
      { type: 'ul', items: [
        '**Chestnut** (#7A4A2E): deep brown with a red-brown glow.',
        '**Deep brown** (#6E4430): rich medium-deep brown.',
        '**Mocha** (#6B4A3A): soft deep brown, like coffee with milk.',
        '**Espresso** (#5C3A28): deep, dark brown.',
        '**Dark chocolate** (#4A2E20): very deep and rich.',
        '**Ebony** (#3F271C): the deepest skin tone on most charts.',
      ] },
      { type: 'p', text: 'Different brown skin tones from light to deep are all on the chart above, and the full skin tone range is on the [skin tone chart](/guides/skin-tone-chart). To see which of these brown skintones is closest to yours, try the free [skin tone analyzer](/skin-tone-analyzer).' },
    ],
  },
  'tan-skin-vs-brown-skin': {
    updated: '2026-12-28',
    blocks: [
      { type: 'h2', text: 'Tan vs light brown: what is the difference?' },
      { type: 'p', text: 'Tan and light brown sit right next to each other, which is why they are easy to mix up. The difference between tan and brown colour is mostly depth and how your skin changes in winter.' },
      { type: 'table', caption: 'Brown vs tan skin', head: ['', 'Tan', 'Light brown'], rows: [
        ['Depth', 'Light-medium, golden', 'Medium, a step deeper'],
        ['In winter', 'Often fades lighter', 'Stays about the same'],
        ['Reference', '#C08A60', '#C9956B to #B9824F'],
        ['Usual undertone', 'Warm or olive', 'Warm, neutral or olive'],
      ] },
      { type: 'p', text: 'Tan is also a colour name: brown vs tan color in clothing works the same way, with tan being the lighter, more golden of the two. Still unsure where you fall? Check with the free [skin tone analyzer](/skin-tone-analyzer).' },
    ],
  },
  'peach-vs-pink-skin-tone': {
    updated: '2026-12-28',
    blocks: [
      { type: 'h2', text: 'What is a peach skin tone?' },
      { type: 'p', text: 'A peach skin tone is light to light-medium skin with a warm, soft orange-pink glow, like the inside of a peach. It is a warm undertone, while pink skin is cool. Typical references are light peach #F6D5BC, peach #F2C9A8 and deep peach #E3B08D.' },
      { type: 'p', text: 'Peach skin color usually suits coral, apricot, warm turquoise, camel and cream, and looks fresh with gold jewelry. If your cheeks look more rosy than peachy, read the pink skin section above or take the free [undertone test](/undertone-test).' },
    ],
  },
  'how-to-find-your-concealer-shade': {
    updated: '2026-12-28',
    blocks: [
      { type: 'h2', text: 'What shade of concealer should I use? Quick chart' },
      { type: 'p', text: 'Start from your foundation shade, then pick by job: under the eyes you want slightly lighter, on spots you want an exact match.' },
      { type: 'table', caption: 'Concealer shade by use', head: ['Where', 'Shade', 'Undertone'], rows: [
        ['Under the eyes', '1 to 2 shades lighter than foundation', 'Peach or yellow to cancel dark circles'],
        ['Spots and redness', 'Exactly your foundation shade', 'Same as foundation; green corrector first for strong redness'],
        ['Highlighting', '2 shades lighter', 'Same undertone as your skin'],
        ['Deep skin, dark circles', 'Match or 1 shade lighter', 'Orange or red corrector underneath'],
      ] },
      { type: 'p', text: 'For warm undertones choose a concealer shade labeled golden, warm, W or Y; for cool undertones choose pink, rose, C or P. The free [concealer shade finder](/concealer-shade-finder) does this in four questions.' },
    ],
  },
  'best-blush-color-for-skin-tone': {
    updated: '2026-12-28',
    blocks: [
      { type: 'h2', text: 'Which blush colour suits me? A 30-second check' },
      { type: 'ol', items: [
        'Pinch your cheek and look at the flush it leaves in daylight.',
        'If the flush looks rosy pink, pick a soft pink, rose or berry blush.',
        'If it looks peachy or coral, pick soft peach, coral or terracotta.',
        'If it looks somewhere in between, pick dusty rose or muted apricot.',
        'On deep skin, go one step brighter: raspberry, brick or deep berry.',
      ] },
      { type: 'p', text: 'The colour your skin flushes on its own is the most natural blush for you. For a shade picked by your exact tone, use the free [blush color finder](/blush-color-finder).' },
    ],
  },
  'cool-skin-tone-colors': {
    updated: '2026-12-28',
    blocks: [
      { type: 'h2', text: 'What colors are cool tones?' },
      { type: 'p', text: 'Cool tones are colors with a blue base: blues, most greens with blue in them, purples, berry pinks and blue-reds, plus cool grey, charcoal and pure white. In a color palette for cool skin tone, that means navy, cobalt, emerald, raspberry, plum, lavender and soft rose, the same shades listed above. For the color-theory side, see the full [cool colors list](/guides/cool-colors).' },
    ],
  },
  'skin-tone-chart': {
    updated: '2026-12-28',
    blocks: [
      { type: 'h2', text: 'Skin tone names chart by group' },
      { type: 'table', caption: 'Skin tone names grouped by depth', head: ['Group', 'Common names'], rows: [
        ['Fair and light', 'Porcelain, ivory, fair, light, light beige'],
        ['Light-medium and medium', 'Beige, sand, honey, golden, olive, medium'],
        ['Tan and medium-deep', 'Tan, caramel, amber, golden brown, light brown'],
        ['Deep', 'Brown, chestnut, mocha, espresso, chocolate, ebony'],
      ] },
      { type: 'p', text: 'These skin tone colors names describe depth only. Add warm, cool, neutral or olive to describe your undertone, for example warm honey or cool ivory. See [types of brown skin tones](/guides/types-of-brown-skin-tones) for the deeper names in detail.' },
    ],
  },
  'fair-skin-color-palette': {
    updated: '2026-12-28',
    blocks: [
      { type: 'h2', text: 'What colors look good on pale skin?' },
      { type: 'p', text: 'Pale skin looks best in colors that are clear but not too heavy: soft navy, cornflower and powder blue, periwinkle, lavender, soft rose, raspberry, jade and light aqua. Warm pale skin also suits peach and coral. The colors that look best on pale skin are usually medium in depth; very dark or very light colors on their own can wash you out, so add a mid-tone near the face.' },
    ],
  },
  'brown-skin-color-palette': {
    updated: '2026-12-28',
    blocks: [
      { type: 'h2', text: 'Which color suits brown skin the most?' },
      { type: 'p', text: 'Jewel tones are the safest win: emerald, cobalt, teal, fuchsia and ruby red suit almost every brown skin complexion. After that, follow your undertone: golden brown skin glows in mustard, saffron and rust; cooler brown skin looks best in plum, burgundy and cobalt. Not sure which you are? Take the free [undertone test](/undertone-test).' },
    ],
  },
};

export function withExtraSections(slug, body) {
  const extra = EXTRA_SECTIONS[slug];
  if (!extra) return body;
  const faqIdx = body.findIndex((b) => b.type === 'faq');
  // Insert before the "quick answers" heading that introduces the FAQ block,
  // or at the end when the guide has no FAQ.
  let at = body.length;
  if (faqIdx !== -1) at = faqIdx > 0 && body[faqIdx - 1].type === 'h2' ? faqIdx - 1 : faqIdx;
  return [...body.slice(0, at), ...extra.blocks, ...body.slice(at)];
}

export function extraUpdated(slug) {
  return EXTRA_SECTIONS[slug]?.updated;
}
