// Long-form guides shown under the three tools added in December 2026:
// the 12 season color quiz, the makeup cheat sheet and the glasses frame
// color finder. Same block shapes as lib/tool-guides.js.

const TWELVE = {
  heading: '12 Season Color Analysis: How to Find Your Sub-Season',
  blocks: [
    {
      type: 'p',
      text: 'The 12 season system splits each of the four color seasons into three sub-seasons. Each sub-season is named after its strongest trait: light, deep, warm, cool, bright or soft. Knowing your sub-season narrows your palette from about 50 colors to the ones that suit you best.',
    },
    { type: 'h3', text: 'The three traits behind every season' },
    {
      type: 'table',
      caption: 'The three traits of the 12 season system',
      head: ['Trait', 'Ends of the scale', 'What it looks at'],
      rows: [
        ['Warmth (hue)', 'Warm ↔ cool', 'Undertone: golden or pink, gold or silver, veins'],
        ['Depth (value)', 'Light ↔ deep', 'How light or dark your skin, hair and eyes are together'],
        ['Clarity (chroma)', 'Bright ↔ soft', 'How clear and high-contrast your features look'],
      ],
    },
    { type: 'h3', text: 'Which sub-season goes with which trait' },
    {
      type: 'table',
      caption: 'The 12 sub-seasons by their strongest trait',
      head: ['Strongest trait', 'Leans warm', 'Leans cool'],
      rows: [
        ['Light', 'Light Spring', 'Light Summer'],
        ['Deep', 'Deep Autumn', 'Deep Winter'],
        ['Bright', 'Bright Spring', 'Bright Winter'],
        ['Soft', 'Soft Autumn', 'Soft Summer'],
        ['Warm', 'Warm Spring or Warm Autumn', '–'],
        ['Cool', '–', 'Cool Summer or Cool Winter'],
      ],
    },
    { type: 'h3', text: 'How to check your result' },
    {
      type: 'ol',
      items: [
        'Open your sub-season palette and the "close second" palette from your result.',
        'Stand by a window in daylight with a bare face.',
        'Hold a top, scarf or screen full of each palette under your chin.',
        'Keep the palette that makes your skin look smoother and your eyes clearer.',
      ],
    },
    {
      type: 'p',
      text: 'Still between two? Read [what to do if you are between two seasons](/guides/between-two-color-seasons), or compare all 12 in the [seasonal color palettes](/seasonal-color-palettes).',
    },
  ],
  faqs: [
    {
      q: 'Is 12 season color analysis better than 4 seasons?',
      a: 'It is more precise. The four seasons are a good start, but two people in the same season can need quite different colors. The 12 season system splits each season by its strongest trait, so the palette fits more closely.',
    },
    {
      q: 'What is the most common of the 12 seasons?',
      a: 'It depends on where people live. Soft Summer, Soft Autumn and Deep Autumn come up often, but there is no reliable worldwide count.',
    },
  ],
};

const CHEAT_SHEET = {
  heading: 'Makeup by Color Season: What Changes and Why',
  blocks: [
    {
      type: 'p',
      text: 'Makeup sits right on your skin, so color matters even more than with clothes. Shades that share your undertone, depth and clarity look like a natural flush; shades that clash look painted on, or make your skin look grey or yellow.',
    },
    { type: 'h3', text: 'Makeup at a glance for the four seasons' },
    {
      type: 'table',
      caption: 'Makeup color families by season',
      head: ['Season', 'Lips', 'Blush', 'Eyes'],
      rows: [
        ['Spring', 'Peach, coral, warm pink', 'Peach, apricot, coral', 'Golden browns, aqua, warm green'],
        ['Summer', 'Rose, mauve, soft berry', 'Soft pink, rose, mauve', 'Taupe, lavender, slate blue'],
        ['Autumn', 'Terracotta, brick, warm nude', 'Terracotta, burnt peach', 'Bronze, olive, warm brown'],
        ['Winter', 'Blue-red, fuchsia, berry', 'Cool pink, raspberry, plum', 'Charcoal, plum, sapphire'],
      ],
    },
    { type: 'h3', text: 'How to shop with your cheat sheet' },
    {
      type: 'ul',
      items: [
        'Swatch on your jaw or the back of your hand and look in daylight.',
        'Compare the product to the swatch, not to its name. "Nude" can be warm or cool.',
        'Match the finish too: soft seasons suit matte and satin, bright seasons can wear gloss and shimmer.',
        'Build a small kit first: three lipsticks, one blush, two eyeshadow neutrals and one accent.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can I wear makeup from another season?',
      a: 'Yes, in small doses. Choose the version closest to your season (a dusty coral instead of a bright one for Soft Autumn, for example), or keep it away from the face, as nail polish.',
    },
    {
      q: 'Does my makeup cheat sheet change in summer?',
      a: 'Your season stays the same, but a tan can make you look a little deeper. Many people move to the deeper end of their own lipstick and blush range in summer.',
    },
  ],
};

const GLASSES = {
  heading: 'How to Choose Glasses Frame Colors',
  blocks: [
    {
      type: 'p',
      text: 'The best frame color repeats something already in your face: your undertone, your hair color or your eye color. Then it is adjusted for contrast, so the frame looks like part of you rather than a mask.',
    },
    { type: 'h3', text: 'Frame colors by undertone and contrast' },
    {
      type: 'table',
      caption: 'Glasses frame colors by undertone and contrast',
      head: ['Undertone', 'High contrast', 'Low contrast'],
      rows: [
        ['Warm', 'Dark tortoiseshell, deep brown, olive', 'Honey, light tortoise, thin gold'],
        ['Cool', 'Black, navy, burgundy', 'Grey crystal, silver, soft navy'],
        ['Neutral', 'Soft black, dark taupe, plum', 'Clear crystal, rose gold, light taupe'],
      ],
    },
    { type: 'h3', text: 'Match frames to your hair and eyes' },
    {
      type: 'ul',
      items: [
        '**Red or copper hair:** tortoiseshell, olive, gold and warm brown.',
        '**Blonde hair:** honey, light tortoise, gold or rose gold. Very black frames can look heavy.',
        '**Dark brown or black hair:** black, dark tortoise, navy or burgundy.',
        '**Grey or silver hair:** silver, gunmetal, grey crystal, navy or burgundy.',
        '**Blue or grey eyes:** navy, grey and silver bring them out. **Green or hazel eyes:** tortoiseshell, olive and plum. **Brown eyes:** almost anything works; try deep teal or burgundy.',
      ],
    },
    {
      type: 'p',
      text: 'More detail, including sunglasses, is in the [glasses frame color guide](/guides/best-glasses-frame-colors-for-skin-tone).',
    },
  ],
  faqs: [
    {
      q: 'What frame color is the most universal?',
      a: 'A soft, medium tortoiseshell or a clear-to-grey crystal frame suits the most people, because both mix warm and cool tones and are not very dark.',
    },
    {
      q: 'Should my glasses match my jewelry?',
      a: 'It helps. If gold jewelry suits you, gold or warm metal frames usually do too; if silver suits you, choose silver, gunmetal or cool-toned frames.',
    },
  ],
};

export const EXTRA_TOOL_GUIDES = {
  '/12-season-color-quiz': TWELVE,
  '/makeup-cheat-sheet': CHEAT_SHEET,
  '/glasses-frame-color-finder': GLASSES,
};
