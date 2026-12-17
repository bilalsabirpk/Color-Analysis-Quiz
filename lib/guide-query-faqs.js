// Extra FAQ answers built from real Search Console queries (Dec 2026).
// Google already shows these guides for the searches below, but the exact
// wording was missing from the page. Each answer uses the searcher's own
// phrase once, in a natural question, and only repeats facts and hex codes
// that the guide itself shows. They are added to the guide's existing FAQ
// block (and so to its FAQPage schema).

const QUERY_FAQS = {
  'medium-brown-skin-tone': [
    { q: 'What does a warm medium brown skin tone look like?', a: 'A warm medium brown skin tone has a golden or caramel cast, around #A8703F. It glows in rust, mustard, teal and coral, and looks best with gold jewelry.' },
    { q: 'How do I describe a medium brown complexion?', a: 'A medium brown complexion sits in the middle of the brown range, around #A0704C: deeper than tan or caramel, lighter than chestnut or deep brown. Add your undertone to be precise, for example warm, neutral or olive medium brown.' },
  ],
  'skin-tone-chart': [
    { q: 'What are the skin tones names from light to dark?', a: 'Common skin tones names from lightest to darkest are porcelain, fair, light, light medium, medium, tan, olive tan, caramel, brown, deep brown, espresso and ebony. The chart on this page shows each one with its hex code.' },
    { q: 'What are the main skin color types?', a: 'Skin color types are usually grouped by depth (fair, light, medium, tan, deep) and by undertone (warm, cool, neutral or olive). Most skin colors names, such as caramel or espresso, describe the depth.' },
    { q: 'How many skin tone shades are there?', a: 'There is no fixed number. This chart uses 12 skin tone shades from porcelain to ebony, which cover most people. Foundation brands often split skin color shades into 40 or more steps.' },
  ],
  'types-of-brown-skin-tones': [
    { q: 'What are the shades of brown skin tones?', a: 'The main shades of brown skin from light to deep are light brown, tan, olive tan, caramel, golden brown, brown, chestnut, deep brown, mocha, espresso, dark chocolate and ebony.' },
    { q: 'What is the brown skin color hex code?', a: 'There is no single brown skin hex code, because brown skin covers a wide range. A medium brown is about #8D5A3B, light brown about #C9956B and deep brown about #6E4430. Each brown skin color code on this page is a reference, not an exact match.' },
    { q: 'What are brown skin tone names?', a: 'Popular brown skin tone names include caramel, honey, golden brown, chestnut, mocha, espresso, chocolate and ebony. They describe depth; your undertone can be warm, cool, neutral or olive at any depth.' },
  ],
  'neutral-skin-tone-colors': [
    { q: 'What are the best neutral skin tone colors to wear?', a: 'Neutral skin tone colors to wear include off-white, taupe, stone grey, soft navy, denim blue, soft teal, jade, sage, dusty rose, mauve, berry and classic red.' },
    { q: 'What is a neutral undertone color palette?', a: 'A neutral undertone color palette, also called a neutral skin tone color palette, is made of colors that are neither very warm nor very cool: soft teal, jade, dusty rose, mauve, taupe and soft navy. Neutral undertone colors avoid the extremes, such as neon orange or icy blue.' },
  ],
  'brown-skin-color-palette': [
    { q: 'What color goes best with brown skin?', a: 'Rich, saturated colors usually look best: emerald, cobalt, mustard, coral, fuchsia, burgundy and crisp white. Choose warmer shades if your undertone is golden and cooler jewel tones if it is cool.' },
    { q: 'What are the best brown skin tone colors to wear for work?', a: 'For work, brown skin tone colors to wear include navy, camel, burgundy, olive and crisp white, with one brighter color such as cobalt or coral as an accent.' },
  ],
  'warm-skin-tone-colors': [
    { q: 'What are warm tone colors?', a: 'Warm tone colors have a yellow, orange or red base: coral, tomato red, rust, terracotta, mustard, golden yellow, olive, camel and warm teal.' },
    { q: 'What is a warm undertone color palette?', a: 'A warm undertone color palette, or warm skin tone color palette, groups the colors that flatter golden skin: coral, rust, mustard, olive, warm teal, turquoise, camel, chocolate brown and cream. These warm undertone colors also pair well with gold jewelry.' },
    { q: 'What are the best warm skin tone colors to wear every day?', a: 'Easy warm skin tone colors to wear every day are camel, cream, olive, chocolate brown and warm teal, with coral or mustard as a brighter accent.' },
  ],
  'cool-skin-tone-colors': [
    { q: 'What are cool tone colors?', a: 'Cool tone colors have a blue base: navy, cobalt, teal blue, emerald, raspberry, fuchsia, plum, lavender, soft rose, burgundy and cool grey.' },
    { q: 'What is a cool undertone color palette?', a: 'A cool undertone color palette uses blue-based shades that flatter pink or rosy skin, such as navy, cobalt, emerald, raspberry, plum and lavender. Cool undertone colors look best with silver jewelry.' },
  ],
  'summer-makeup-palette': [
    { q: 'What is a Summer palette makeup look?', a: 'A Summer palette makeup look uses soft, cool shades: rosy nude or soft rose lips, cool pink blush, and lavender, mauve or blue-grey eyeshadow instead of warm bronze or orange.' },
  ],
  'soft-summer-makeup-palette': [
    { q: 'What is in a Soft Summer color palette makeup kit?', a: 'A Soft Summer color palette makeup kit uses muted, cool shades: rosewood or dusty rose lips, mauve blush, and taupe, grey-brown or smoky lavender eyeshadow.' },
  ],
  'soft-autumn-makeup-palette': [
    { q: 'What is a Soft Autumn color palette makeup look?', a: 'A Soft Autumn color palette makeup look is warm and muted: warm nude or soft terracotta lips, salmon or soft peach blush, and warm taupe, bronze or olive eyeshadow. In British spelling this is the Soft Autumn colour palette makeup.' },
  ],
  'chocolate-skin-tone': [
    { q: 'What is a milk chocolate skin tone?', a: 'A milk chocolate skin tone is the lightest of the chocolate shades, around #7B4A2D: a warm, medium-deep brown. Milk chocolate skin looks great in cobalt, fuchsia, emerald, mustard and tangerine.' },
  ],
  'beige-skin-tone': [
    { q: 'What is the beige color hex code?', a: 'The beige color used for skin here is about #E8C9A9 (neutral beige). Lighter beige is about #EFD3B5 and golden beige about #DDB48A.' },
    { q: 'What does a warm beige skin tone look like?', a: 'A warm beige skin tone is light to light-medium with a golden or peachy cast, around #E3BC93. It suits coral, soft teal, olive and warm rose more than icy colors.' },
  ],
  'fair-skin-color-palette': [
    { q: 'What are the best colors for pale skin?', a: 'The best colors for pale skin are soft navy, cornflower blue, powder blue, periwinkle, lavender, soft rose, raspberry, coral, peach, light aqua, jade and ivory.' },
    { q: 'What is the pale skin hex code?', a: 'Pale skin is usually around #F6E0D2 (porcelain) to #F1D3BE (fair). The pale skin color palette on this page lists the clothing colors that suit it.' },
  ],
  'dusty-pink-color': [
    { q: 'What is the dusty pink color code?', a: 'The dusty pink color code used here is #D4A5A5. Lighter dusty pink is #E8C4C4 and deeper dusty rose is #C48793.' },
  ],
  'best-hair-color-for-your-skin-tone': [
    { q: 'Is there a best hair color for skin tone chart?', a: 'Yes. The best hair color for skin tone chart on this page groups shades by undertone: golden blonde, copper and caramel for warm skin, ash blonde and ash brown for cool skin, and soft beige or mushroom brown for neutral skin.' },
  ],
  'light-brown-skin-tone': [
    { q: 'What is a warm brown skin tone?', a: 'A warm brown skin tone has a golden, honey or caramel cast. On light brown skin it sits around #C68A5C and suits coral, mustard, olive and warm teal.' },
    { q: 'What is a light medium brown skin tone?', a: 'A light medium brown skin tone sits between light brown and medium brown, around #B07D57. It is slightly deeper than tan and lighter than caramel.' },
  ],
  'honey-skin-tone': [
    { q: 'What is a honey brown skin tone?', a: 'A honey brown skin tone is the deepest of the honey shades, around #A8743F: warm, golden brown. Honey brown skin looks great in turquoise, coral, warm gold and kelly green.' },
  ],
  'mocha-skin-tone': [
    { q: 'What does mocha color skin look like?', a: 'Mocha color skin is a medium-deep brown with a soft, slightly rosy or neutral cast, around #7A5544. It suits plum, teal, emerald, raspberry and sapphire.' },
  ],
  'autumn-color-palette': [
    { q: 'What are the colors of autumn in color analysis?', a: 'The colors of autumn in color analysis are warm and earthy: camel, cream, rust, mustard, olive, teal, chocolate, burgundy and forest green.' },
  ],
  'tan-skin-color-palette': [
    { q: 'What is the tan skin color code?', a: 'A typical tan skin color code is about #C08A60. Light tan skin is closer to #D2A07A, and deeper tan is around #B07A50.' },
  ],
  'chestnut-brown-hair': [
    { q: 'What is the chestnut brown hair color hex code?', a: 'Chestnut brown hair color is about #954535, a warm red-brown. Light chestnut is around #A0522D and dark chestnut around #5E3023.' },
  ],
  'spring-vs-summer-color-palette': [
    { q: 'Summer vs Spring color palette: which is warmer?', a: 'In a Summer vs Spring color palette comparison, Spring is warmer and clearer (coral, golden yellow, turquoise), while Summer is cooler and softer (powder blue, lavender, dusty rose).' },
  ],
};

export function withQueryFaqs(slug, body) {
  const extra = QUERY_FAQS[slug];
  if (!extra || !extra.length) return body;
  const idx = body.findIndex((b) => b.type === 'faq');
  if (idx === -1) return [...body, { type: 'faq', items: extra }];
  const have = new Set(body[idx].items.map((f) => f.q.toLowerCase()));
  const add = extra.filter((f) => !have.has(f.q.toLowerCase()));
  if (!add.length) return body;
  const next = body.slice();
  next[idx] = { ...body[idx], items: [...body[idx].items, ...add] };
  return next;
}

export const GUIDE_QUERY_FAQS = QUERY_FAQS;
