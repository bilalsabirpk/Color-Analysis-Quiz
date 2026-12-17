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


const DRAPE = {
  heading: 'How to Get the Most From Virtual Draping',
  blocks: [
    { type: 'p', text: 'A virtual drape test works best when your photo is close to what a color analyst would see: natural light, bare face and nothing colored near your skin.' },
    { type: 'h3', text: 'Photo checklist' },
    { type: 'ul', items: [
      '**Daylight** from a window in front of you, no direct sun and no yellow lamps.',
      '**No filter or beauty mode,** and white balance left on auto.',
      '**Little or no makeup,** and hair pulled back from the face.',
      '**A plain top**, ideally white or grey. The drape covers the bottom of the photo, so a straight-on head-and-shoulders photo works best.',
    ] },
    { type: 'h3', text: 'What each round tests' },
    { type: 'table', caption: 'Virtual color drape test rounds', head: ['Round', 'Compares', 'Tells you'], rows: [
      ['1', 'Peach vs cool pink', 'Warm or cool'],
      ['2', 'Gold vs silver', 'Warm or cool'],
      ['3', 'Cream vs pure white', 'Warm or cool'],
      ['4', 'Light beige vs deep brown', 'Light or deep'],
      ['5', 'Clear red vs dusty rose', 'Bright or soft'],
      ['6', 'Black vs soft grey', 'High or low contrast'],
    ] },
    { type: 'p', text: 'If the result feels close, try a second photo in different daylight, or do the [drape test at home](/guides/drape-test-at-home) with real fabric.' },
  ],
  faqs: [
    { q: 'Why does "About the same" exist?', a: 'Some people look equally good in both drapes of a round. That is useful too: it means that trait is not your strongest one, so the result leans on the others.' },
    { q: 'Can I do the drape test with makeup on?', a: 'Light makeup is fine, but foundation and blush change your skin color and can push the result. A bare face is best.' },
  ],
};

const LIPSTICK_TRY = {
  heading: 'How to Get a Realistic Lipstick Preview',
  blocks: [
    { type: 'ol', items: [
      'Use a sharp, front-facing selfie in daylight with your lips relaxed or closed.',
      'Tap the middle of your top lip, then your bottom lip. Each tap adds to the colored area.',
      'If color spills onto skin, switch to **Erase** and brush it away. Use **Add** for missed corners.',
      'Lower **Area size** if the color spreads too far; raise it if only part of the lip is colored.',
      'Hold **Before** to compare with your bare lips, then **Download** the look you like.',
    ] },
    { type: 'h3', text: 'Lipstick shades by season' },
    { type: 'ul', items: [
      '**Spring:** coral, peach, warm pink and clear tomato red.',
      '**Summer:** rose, soft berry, mauve and raspberry.',
      '**Autumn:** terracotta, brick, warm brown nude and rust.',
      '**Winter:** blue-red, fuchsia, deep berry and plum.',
    ] },
    { type: 'p', text: 'Get shades with names and hex codes for your exact season in the [lipstick shade finder](/lipstick-color-finder).' },
  ],
  faqs: [
    { q: 'Can I try a lipstick by its hex code?', a: 'Yes. Use the custom color box to pick any color or match a hex code from a brand website.' },
    { q: 'Why does the color look lighter or darker than the bullet?', a: 'The try-on keeps the light and shadow of your own lips, so darker lips make sheer shades look deeper. That is close to how a sheer lipstick behaves in real life.' },
  ],
};

const HAIR_TRY = {
  heading: 'How to Get a Realistic Hair Color Preview',
  blocks: [
    { type: 'ol', items: [
      'Use a photo with your hair clearly visible against a plain background.',
      'Tap two or three spots of your hair: the top, one side and the ends.',
      'Use **Add** for missed strands and **Erase** for skin or background.',
      'Lower **Strength** for a natural, semi-permanent look; raise it for a bold change.',
      'Hold **Before** to compare, then **Download** to show your colorist.',
    ] },
    { type: 'h3', text: 'Hair colors by season' },
    { type: 'ul', items: [
      '**Spring:** golden blonde, strawberry blonde, honey and light copper.',
      '**Summer:** ash blonde, beige blonde, mushroom and ash brown.',
      '**Autumn:** copper, auburn, chestnut and caramel.',
      '**Winter:** blue-black, espresso, cool dark brown and burgundy.',
    ] },
    { type: 'p', text: 'Get shades and shades to avoid for your exact season in the [hair color finder](/hair-color-finder).' },
  ],
  faqs: [
    { q: 'Can I preview going lighter, like brown to blonde?', a: 'Yes, but big jumps look less real on a photo because the tool keeps your own dark shadows. Use it to compare color families, then ask a colorist how many steps of lightening you need.' },
    { q: 'Does the try-on work on grey hair?', a: 'Yes. Light or grey hair takes the color very well in the preview, which is close to how dye behaves on grey hair.' },
  ],
};

const EYE = {
  heading: 'Eye Color Chart and Tips',
  blocks: [
    { type: 'table', caption: 'Eye colors with hex codes', head: ['Eye color', 'Hex code', 'Colors that make it pop'], rows: [
      ['Blue', '#5B7FA8', 'Copper, bronze, coral, navy'],
      ['Grey', '#8A9499', 'Plum, charcoal, silver, deep blue'],
      ['Green', '#6B8E5A', 'Plum, burgundy, mauve, copper'],
      ['Hazel', '#8E7A4A', 'Purple, bronze, olive, gold'],
      ['Amber', '#B07A2E', 'Cobalt, purple, teal, navy'],
      ['Light brown', '#8B5E3C', 'Teal, purple, gold, green'],
      ['Brown', '#5C3A21', 'Cobalt, emerald, purple, gold'],
      ['Dark brown', '#2E1C12', 'Jewel tones, gold, bright blue'],
    ] },
    { type: 'h3', text: 'Tips for an accurate reading' },
    { type: 'ul', items: [
      'Use daylight and a close-up photo. Zoom in before you take it, not after.',
      'Tap the colored part halfway between the pupil and the outer edge.',
      'Avoid the white glint of light; the tool skips very bright and very dark pixels.',
      'If the result says "unclear", try the other eye or pick your color by hand.',
    ] },
    { type: 'p', text: 'See all the shades side by side in the [eye color chart](/guides/eye-color-chart).' },
  ],
  faqs: [
    { q: 'Why did the analyzer say brown when my eyes look hazel?', a: 'Hazel eyes are often brown near the pupil. Tap a little further out, where the green shows, or pick Hazel by hand.' },
    { q: 'Can it tell my color season from my eyes?', a: 'No. Eye color alone is not enough. Use the photo color analysis or the 12 season color quiz for your season.' },
  ],
};

const WHAT_COLORS = {
  heading: 'Colors That Look Good on You: A Quick Guide',
  blocks: [
    { type: 'table', caption: 'Colors that look good on you by undertone', head: ['Your coloring', 'Colors that suit you', 'Colors to keep away from your face'], rows: [
      ['Warm, light', 'Peach, coral, light aqua, ivory, camel', 'Black, icy pastels, dusty mauve'],
      ['Warm, deep', 'Rust, olive, mustard, teal, chocolate', 'Icy pink, cool grey, pure white'],
      ['Cool, light', 'Powder blue, rose, lavender, soft white, dove grey', 'Orange, mustard, black'],
      ['Cool, deep', 'Black, pure white, emerald, royal blue, true red', 'Camel, orange, muted earth tones'],
      ['Soft, muted', 'Dusty rose, sage, taupe, soft teal, mauve', 'Neon, bright white, black'],
      ['Clear, bright', 'Fuchsia, cobalt, emerald, true red, turquoise', 'Dusty, greyed shades'],
    ] },
    { type: 'h3', text: 'The mirror test' },
    { type: 'ol', items: [
      'Stand by a window in daylight with no makeup and your hair pulled back.',
      'Hold two tops or scarves under your chin, one at a time.',
      'Look at your face, not the fabric: the better color makes your skin look even and your eyes bright.',
      'Keep the winners and repeat with the next pair.',
    ] },
    { type: 'p', text: 'You can do the same test on a photo with the [virtual color drape test](/color-drape-test).' },
  ],
  faqs: [
    { q: 'Can I wear colors that do not suit me?', a: 'Yes. Wear them away from your face, as trousers, skirts, shoes or bags, and put one of your colors near your face.' },
    { q: 'Do my colors change with a tan or dyed hair?', a: 'A tan or new hair color can shift which shades look best, mainly in depth. Your undertone stays the same, so your main color family stays the same too.' },
  ],
};

const IMAGE_PALETTE = {
  heading: 'Tips for Extracting Colors From an Image',
  blocks: [
    { type: 'ul', items: [
      '**Crop first.** A big background pulls the palette toward sky, wall or floor colors.',
      '**Use a well-lit photo.** Dark or yellow-lit photos give muddy colors.',
      '**Start with 5 or 6 colors.** Go up to 10 to catch small accents, or down to 3 for a simple scheme.',
      '**Tap to pick details.** Small areas, such as a button or a lipstick, may not get their own color in the main palette; tap them to pick them.',
    ] },
    { type: 'h3', text: 'Hex, RGB and what the percentage means' },
    { type: 'p', text: 'Each color shows a hex code (such as #C19A6B) for design tools and websites, an RGB value for apps that ask for red, green and blue, and a percentage that tells how much of the image is close to that color.' },
    { type: 'p', text: 'To build an outfit from the palette, use the [60-30-10 color rule](/guides/60-30-10-color-rule): about 60% main color, 30% second color and 10% accent.' },
  ],
  faqs: [
    { q: 'Why do my colors look slightly different from the photo?', a: 'Each palette color is the average of many similar pixels, so it can be a little softer than the brightest spot. Tap the image to pick an exact spot instead.' },
    { q: 'Can I use this palette commercially?', a: 'Colors and hex codes themselves are not protected, so you can use them anywhere. The image you upload is still subject to its own copyright.' },
  ],
};

const COMPARE = {
  heading: 'The 12 Seasons and Their Neighbors',
  blocks: [
    { type: 'table', caption: 'Most-confused color season pairs', head: ['Pair', 'What they share', 'How to tell them apart'], rows: [
      ['Soft Autumn vs Soft Summer', 'Soft, medium depth', 'Gold vs silver; camel vs grey'],
      ['Light Spring vs Light Summer', 'Light', 'Peach vs pink; ivory vs soft white'],
      ['Deep Autumn vs Deep Winter', 'Deep', 'Rust and olive vs black and emerald'],
      ['Bright Spring vs Bright Winter', 'Bright, clear', 'Coral and turquoise vs fuchsia and royal blue'],
      ['Cool Summer vs Cool Winter', 'Cool', 'Soft rose vs pure white and black'],
      ['Warm Spring vs Warm Autumn', 'Warm', 'Clear coral vs muted rust'],
    ] },
    { type: 'p', text: 'Each season shares one trait with its neighbors. When you are stuck between two, test only the trait that differs: warmth with the [undertone test](/undertone-test), depth with the [color depth test](/color-depth-test), or clarity with the [virtual color drape test](/color-drape-test).' },
  ],
  faqs: [
    { q: 'Which two color seasons are most often confused?', a: 'Soft Autumn and Soft Summer, because both are muted and medium in depth. Only the undertone separates them.' },
    { q: 'Can I wear colors from both seasons?', a: 'Yes. The colors both can wear, shown in the tool, are a safe middle ground and suit you whichever season you turn out to be.' },
  ],
};

const OUTFIT = {
  heading: 'What Colors Go With What: Quick Chart',
  blocks: [
    { type: 'table', caption: 'What colors go with common clothing colors', head: ['Clothing color', 'Goes with', 'Bold pairing'], rows: [
      ['Navy', 'Cream, camel, grey, light blue', 'Orange, rust or mustard'],
      ['Black', 'White, grey, camel, red', 'Hot pink or cobalt'],
      ['Beige', 'White, brown, navy, olive', 'Rust or sage'],
      ['Olive', 'Cream, tan, brown, denim', 'Burgundy or mustard'],
      ['Burgundy', 'Navy, camel, cream, grey', 'Blush pink or forest green'],
      ['Grey', 'White, navy, black, pink', 'Yellow or emerald'],
      ['Mustard', 'Navy, grey, denim, brown', 'Purple or teal'],
      ['Pink', 'Grey, white, navy, camel', 'Red or olive'],
    ] },
    { type: 'p', text: 'Keep to two or three colors per outfit, and put the color from your own palette closest to your face.' },
  ],
  faqs: [
    { q: 'Which colors should never be worn together?', a: 'No pair is banned, but two very bright colors of the same strength, such as neon green and hot red, compete. Calm one down or add a neutral between them.' },
    { q: 'How many colors should an outfit have?', a: 'Two or three, not counting denim and metal accessories. More can work when one color is clearly the main one.' },
  ],
};

const DEPTH = {
  heading: 'Depth, Contrast and Your Season',
  blocks: [
    { type: 'table', caption: 'Color depth and the 12 seasons', head: ['Depth', 'Seasons', 'Darkest color to wear near the face'], rows: [
      ['Light', 'Light Spring, Light Summer', 'Soft navy, taupe, medium grey'],
      ['Medium', 'Soft Autumn, Soft Summer, Bright Spring, Bright Winter, Warm Spring, Cool Summer', 'Charcoal, chocolate, navy'],
      ['Deep', 'Deep Autumn, Deep Winter, Warm Autumn, Cool Winter', 'Black or espresso'],
    ] },
    { type: 'h3', text: 'Squint test' },
    { type: 'p', text: 'Take a black-and-white selfie in daylight and squint at it. If your face looks mostly pale grey, you are light; mid-grey, medium; dark grey with very dark hair and eyes, deep.' },
  ],
  faqs: [
    { q: 'Is depth the same as skin tone?', a: 'No. Skin tone is only one part. Depth combines skin, hair and eyes, so someone with fair skin and black hair can be medium-deep.' },
    { q: 'What is my season if I am medium depth?', a: 'Medium depth is common in the Soft and Bright seasons. Your undertone and clarity then decide which one.' },
  ],
};

const PRINTABLE = {
  heading: 'Printing Tips for Accurate Colors',
  blocks: [
    { type: 'ol', items: [
      'In the print window, turn on **Background graphics** (Chrome, Edge) or **Print backgrounds** (Safari, Firefox), or the swatches print white.',
      'Set the scale to **100%** (or "Actual size") for the wallet card, so it fits a wallet.',
      'Use matte photo paper or thick card for richer colors and a card that lasts.',
      'Choose **Save as PDF** as the printer to keep a file on your phone.',
    ] },
    { type: 'table', caption: 'Printable palette formats', head: ['Format', 'Size', 'Best for'], rows: [
      ['Full page', 'A4 or US Letter', 'Fridge, wardrobe door, planning outfits'],
      ['Wallet card', '85.6 x 54 mm, front and back', 'Shopping in store'],
      ['PNG download', '1240 x 1754 px or card size', 'Phone photos and online shopping'],
    ] },
    { type: 'p', text: 'Printers cannot make every screen color, so bright shades may look a little duller on paper. Read [what is a color gamut](/guides/what-is-a-color-gamut) to see why.' },
  ],
  faqs: [
    { q: 'Can I print all 12 palettes?', a: 'Yes. Pick each season in turn and print it. Handy for stylists, teachers or friends doing color analysis together.' },
    { q: 'Can I share the PNG?', a: 'Yes. Save it, share it with friends or pin it. The small site address on the card shows where it came from.' },
  ],
};

export const EXTRA_TOOL_GUIDES = {
  '/printable-color-palette': PRINTABLE,
  '/compare-color-seasons': COMPARE,
  '/outfit-color-matcher': OUTFIT,
  '/color-depth-test': DEPTH,
  '/what-colors-look-good-on-me': WHAT_COLORS,
  '/color-palette-from-image': IMAGE_PALETTE,
  '/color-drape-test': DRAPE,
  '/lipstick-try-on': LIPSTICK_TRY,
  '/hair-color-try-on': HAIR_TRY,
  '/eye-color-analyzer': EYE,
  '/12-season-color-quiz': TWELVE,
  '/makeup-cheat-sheet': CHEAT_SHEET,
  '/glasses-frame-color-finder': GLASSES,
};
