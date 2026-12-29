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


// Second round (21 Dec 2026): top missing phrases from the 28-day Search
// Console export. Same rule: each phrase once, in a natural question, with
// facts and hex codes taken from the guide itself.
const QUERY_FAQS_2 = {
  'skin-undertone-chart': [
    { q: 'How do I read a skin undertones chart?', a: 'A skin undertones chart sorts skin into warm (golden, peachy), cool (pink, rosy), neutral (a mix) and olive (green or grey cast). Compare your inner wrist and jaw with each column in daylight, then confirm with the vein and jewelry tests on this page.' },
  ],
  'spring-color-palette': [
    { q: 'What is in a Spring colour palette?', a: 'A Spring colour palette, the British spelling of Spring color palette, is warm and clear: coral, peach, golden yellow, warm turquoise, light aqua, camel and ivory. It suits light, golden skin with bright eyes.' },
  ],
  'color-analysis-for-clothes': [
    { q: 'How does color analysis clothing advice work?', a: 'Color analysis clothing advice uses your season to pick the colors for tops, dresses and scarves near your face, and safe neutrals for trousers, coats and shoes. Start with three neutrals and three accent colors from your palette.' },
  ],
  'seasonal-palette-vs-personal-palette': [
    { q: 'What is a personal colour palette?', a: 'A personal colour palette is a set of colours chosen for one person, often a little narrower than their full seasonal palette. Colour is the British spelling; it means the same as a personal color palette.' },
  ],
  'skin-tone-chart': [
    { q: 'What are skintone names?', a: 'Skintone names (also written skin colour names or skin tone color names) describe how light or deep skin is: porcelain, fair, ivory, light, beige, medium, tan, honey, caramel, brown, mocha, espresso and ebony. The chart on this page puts these skin tones and names in order with hex codes.' },
    { q: 'Is there a skin shade chart with names?', a: 'Yes. This page is a skin color chart with names and hex codes, from the lightest shades of skin (porcelain, fair) to the deepest (espresso, ebony). Skin complexion names in foundation ranges follow the same order, so you can use it as a skin shades names guide and to compare skin complexion colors when shopping.' },
  ],
  'neutral-skin-tone-colors': [
    { q: 'What are the best colors for neutral skin tone?', a: 'The best colors for neutral skin tone, and the best color for neutral undertone skin in general, are balanced shades: soft teal, jade, dusty rose, mauve, berry, soft navy, taupe and off-white. These colors for neutral skin tone make an easy color palette for neutral skin tone, for clothes and makeup; one color for neutral undertone wardrobes that always works is soft navy.' },
    { q: 'Which neutral undertone colors to wear suit women every day?', a: 'Easy colors for neutral undertone wardrobes are dusty rose or mauve tops, soft navy or taupe trousers, jade or teal dresses and a berry or classic red lipstick. These neutral skin tone colors to wear work for women and men alike.' },
  ],
  'fair-skin-color-palette': [
    { q: 'What is the pale skin color hex code?', a: 'There is no single pale skin color code. On this page, porcelain is #F6E3D4, pale pink #F2D6CB, ivory #F3DCC4 and light beige #EFD3B5, so a pale white skin tone hex code usually sits between #F6E3D4 and #EFD3B5. A warmer fair skin tone hex code is closer to #EBCBA8.' },
    { q: 'What are the best colors on pale skin?', a: 'The best colors on pale skin are clear or soft medium shades such as soft navy, powder blue, periwinkle, lavender, soft rose, raspberry, coral, peach and jade. Very pale pastels and stark black right next to the face can wash fair skin out.' },
  ],
  'tan-skin-color-palette': [
    { q: 'What is the tan skin hex code?', a: 'A typical tan skin color hex code is about #C08A60, and light tan is closer to #D2A07A. Use the tan skin hex code as a reference only; compare it with your jaw in daylight.' },
    { q: 'What colors look good on tan skin?', a: 'Colors that look good on tan skin include coral, terracotta, mustard, olive, camel, turquoise, teal, emerald, cobalt, fuchsia, burgundy and crisp white. The best color for tan skin depends on your undertone: warmer tan skin suits coral and mustard, cooler tan skin suits cobalt and fuchsia.' },
  ],
  'tan-skin-vs-brown-skin': [
    { q: 'Tan vs brown: what is the difference?', a: 'In tan vs brown skin, tan is lighter and golden (around #C08A60), while brown is deeper (around #8D5A3B). Tanned skin vs brown skin also differs in that a sun tan fades over a few weeks, but natural brown skin stays the same depth all year.' },
  ],
  'honey-skin-tone': [
    { q: 'What is a warm honey skin tone?', a: 'A warm honey skin tone is golden, light-to-medium skin with a yellow-orange glow, like honey in sunlight. On this page light honey is #D7A773, golden honey #CC9966 and honey #C68E5A. Honey toned skin with a lighter, sandier cast is often called a honey beige or honey tan skin tone.' },
  ],
  'medium-brown-skin-tone': [
    { q: 'What is a mid brown skin tone?', a: 'A mid brown skin tone, also written medium-brown or moderate brown skin, sits between light brown and deep brown. A medium warm brown skin tone, or warm medium-brown skin, has a golden or caramel cast; a rich medium brown skin tone looks deeper and more saturated. Both suit rust, mustard, teal and coral.' },
  ],
  'medium-deep-brown-skin-tone': [
    { q: 'What is a medium to deep brown skin tone?', a: 'A medium to deep brown skin tone sits just darker than medium brown, around #7E5236 on this page. A warm medium deep brown skin tone is closer to #8A5A36, a cool one closer to #734C40. Medium dark brown skin looks great in cobalt, emerald, rust, fuchsia and mustard.' },
  ],
  'chocolate-skin-tone': [
    { q: 'What are the chocolate skin colour shades?', a: 'Chocolate skin colour ranges from milk chocolate (#7B4A2D) and light chocolate to chocolate (#5C3A21), dark chocolate (#4A2E20) and deep cocoa (#3D2619). A cocoa skin tone is the deepest of these. Chocolate brown skin tone looks rich in cobalt, fuchsia, emerald, royal purple and ruby.' },
  ],
  'caramel-skin-tone': [
    { q: 'What is a light caramel skin tone?', a: 'A light caramel skin tone is a warm, medium-light brown around #C08A5C, a little lighter than caramel (#B07A50). A toffee skin tone is similar but slightly deeper and more golden. Both suit teal, emerald, rust, mustard and coral.' },
  ],
  'golden-brown-skin-tone': [
    { q: 'What does a warm golden brown skin tone look like?', a: 'A warm golden brown skin tone has a clear gold or bronze glow, around #A0642F; light golden brown skin is closer to #B5804F. A golden-brown complexion looks especially good in emerald, burnt orange, mustard, teal and olive.' },
  ],
  'ivory-skin-tone': [
    { q: 'Ivory shade for which skin tone?', a: 'An ivory shade, in foundation or concealer, is for fair to light skin, usually around #F3DCC4. Natural ivory is for fair skin with a neutral undertone, cool ivory for fair skin with a pink cast, and warm ivory for fair skin with a soft yellow cast. Swatch it on your jaw in daylight to be sure.' },
  ],
  'warm-ivory-skin-tone': [
    { q: 'Warm ivory foundation is for which skin tone?', a: 'Warm ivory foundation is for fair to light skin with a soft yellow or peach undertone. If gold jewelry suits you and pure white looks harsh, warm ivory is likely your shade; if your skin looks pink, try a cool or neutral ivory instead.' },
  ],
  'asian-skin-tone-colors': [
    { q: 'What color looks better on Asian skin tone, dusty purple or indigo?', a: 'For most Asian skin tones, indigo looks better near the face than dusty purple. Indigo is clear and deep, so it brightens golden, olive and neutral skin, while dusty purple can look grey on warm or olive skin. Soft, cool Asian skin can wear both; check with the free color checker.' },
    { q: 'What is the Asian skin tone hex code?', a: 'There is no single Asian skin color hex code. Reference shades on this page are porcelain #F5DECB, light ivory #F0D5B8, warm beige #DDB48A, golden tan #C89A6C, olive tan #B8936A and medium brown #A9734D. Each Asian skin tone color name in the chart has its own color code.' },
  ],
  'types-of-brown-skin-tones': [
    { q: 'What are the different shades of brown skin?', a: 'The different shades of brown skin from light to deep are light brown, tan, olive tan, caramel, golden brown, brown, chestnut, deep brown, mocha, espresso, dark chocolate and ebony. These brown skin shades and brown skin color names come with a brown skin tone color code each in the chart above.' },
  ],
  'light-brown-skin-tone': [
    { q: 'What is the light brown skin tone hex code?', a: 'A typical light brown skin tone hex code is #C9956B, which is a medium light brown skin colour. Warmer light brown skin is about #C68A5C, and pale brown skin, the lightest light brown skintone, is closer to light golden brown #D2A07A. Light to medium brown skin tone moves toward cinnamon #A8703F.' },
  ],
  'brown-skin-color-palette': [
    { q: 'What is the best color for brown skin?', a: 'The best colors for brown skin are rich, clear shades: emerald, cobalt, mustard, coral, fuchsia, burgundy and crisp white. Choose warmer colors for brown skin tone with a golden cast and cooler jewel tones if your undertone is cool.' },
  ],
  'best-colors-for-redheads': [
    { q: 'What is the best color for red hair?', a: 'The best colors for red hair are greens (emerald, olive, forest), blues and teals, and warm neutrals like camel and cream. These red head colors complement copper hair instead of competing with it.' },
  ],
  'red-undertones-warm-or-cool': [
    { q: 'Is red a warm or cool color?', a: 'Red is a warm color on the color wheel, but individual reds can lean warm or cool: tomato and brick red are warm, while raspberry and blue-red are cool. Red undertones in skin can also be cool or warm; this guide shows how to tell.' },
  ],
  'yellow-undertone-skin-colors': [
    { q: 'What is the best color for yellow undertone skin?', a: 'The best colors for a yellow skin undertone are warm and earthy: coral, rust, mustard, olive, teal, camel and cream. Icy pastels and grey can make yellow undertone skin look sallow.' },
  ],
  'cool-skin-tone-colors': [
    { q: 'What is a cool tone color palette?', a: 'A cool tone color palette uses cool toned colors with a blue base: navy, cobalt, emerald, raspberry, plum, lavender and soft rose. These shades flatter cool tone skin, which looks pink or rosy and suits silver jewelry.' },
  ],
  'warm-skin-tone-colors': [
    { q: 'What is the best color palette for warm skin tone?', a: 'The best color palette for warm skin tone, sometimes spelled warm skin tone colour palette, uses golden-based shades: coral, rust, mustard, olive, warm teal, turquoise, camel and cream. The single best color for warm skin tone is often coral or warm teal near the face.' },
  ],
  'mocha-skin-tone': [
    { q: 'What does a mocha complexion look like?', a: 'A mocha complexion is a deep, soft brown like coffee with milk, around #7A5544 on this page; light mocha is closer to #8E6550 and mocha brown skin tone deeper at #6A4A3C. Mocha colored skin looks great in plum, teal, dusty rose, emerald and sapphire.' },
  ],
  'beige-skin-tone': [
    { q: 'What is the beige skin color?', a: 'Beige skin color is light to light-medium skin with a neutral or soft warm cast, from light beige #EFD3B5 to golden beige #DDB48A. Skin beige color suits soft teal, rose, navy, coral and jade.' },
  ],
  'amber-skin-tone': [
    { q: 'What is the amber skin color?', a: 'Amber skin color is a warm golden-brown with an orange glow, around #B8763E on this page, from light amber #C98E54 to amber brown #80492A. It suits emerald, warm red, teal, mustard and burnt orange.' },
  ],
  'medium-skin-tone-colors': [
    { q: 'What are the best medium skin tone colors to wear?', a: 'Medium skin tone colors to wear include teal, emerald, berry, camel, navy and soft white. A medium warm skin tone suits coral and mustard; a light medium skin tone looks best in slightly softer versions of the same colors. Any medium complexion can wear olive and denim blue.' },
  ],
  'soft-summer-makeup-palette': [
    { q: 'What is in a Soft Summer makeup colour palette?', a: 'A Soft Summer makeup colour palette uses muted, cool-neutral shades: rose and mauve lipstick, soft rose blush, and taupe, grey-blue and soft plum eyeshadow. The colours on this page are the same as a Soft Summer colour palette for makeup, with hex codes.' },
  ],
  'soft-autumn-makeup-palette': [
    { q: 'What is in a Soft Autumn makeup colour palette?', a: 'A Soft Autumn makeup colour palette uses muted, warm shades: warm nude, salmon and soft terracotta lipstick, peachy blush, and warm taupe, soft bronze and olive eyeshadow. All shades on this page are listed with hex codes.' },
  ],
  'chestnut-brown-hair': [
    { q: 'What is the chestnut brown color code?', a: 'The chestnut brown color code on this page is #954535; light chestnut is #A0522D and dark chestnut #5E3023. Chestnut is often misspelled chesnut brown; chestnut hair color is a warm red-brown.' },
  ],
};

// Third batch (28 Dec 2026 report, last 28 days).
const QUERY_FAQS_3 = {
  'chestnut-brown-hair': [
    { q: 'What is the chestnut brown hair color number?', a: 'There is no single number, because each brand has its own system. Chestnut is usually a level 4 to 6 with a gold (.3), copper (.4) or mahogany (.5) tone, so look for numbers like 4.3, 4.35, 5.35 or 5.4 and check the brand\u2019s swatch.' },
  ],
  'winter-color-palette': [
    { q: 'What is on a Winter color chart?', a: 'A Winter color chart shows cool, clear and deep colors: true red, emerald, sapphire, fuchsia, icy pastels, pure white and black. The hex code chart above lists them for all three Winter seasons.' },
  ],
  'spring-color-palette': [
    { q: 'What is the difference between spring and summer color analysis?', a: 'Spring is warm and clear, so it suits bright coral, golden yellow and warm turquoise. Summer is cool and soft, so it suits dusty rose, powder blue and soft lavender. The full comparison is in [spring vs summer](/guides/spring-vs-summer-color-palette).' },
  ],
  'summer-makeup-palette': [
    { q: 'What makeup suits a cool summer?', a: 'Makeup for cool summer uses blue-based pinks and berries: rose and raspberry lipstick, cool pink blush, taupe, grey-blue and plum eyeshadow, and soft brown or grey liner instead of black.' },
  ],
  'medium-skin-tone-colors': [
    { q: 'What colors suit a cool medium skin tone?', a: 'A cool medium skin tone looks best in navy, cobalt, emerald, raspberry, plum and cool grey, with silver jewelry. Avoid orange and mustard near the face.' },
  ],
  'honey-skin-tone': [
    { q: 'Honey foundation is for which skin tone?', a: 'A honey foundation is for warm medium skin, the depth around #C68E5A on this page. Light honey shades suit light-medium warm skin; deep honey suits warm tan skin.' },
  ],
  'medium-deep-brown-skin-tone': [
    { q: 'What does a medium deep warm brown skin tone look like?', a: 'A medium deep warm brown skin tone is a rich brown with a golden or red glow, around #8A5A36 on this page (golden medium deep is #86562F). It looks best in cobalt, emerald, mustard and rust, with gold jewelry.' },
  ],
  'medium-brown-skin-tone': [
    { q: 'What is the difference between medium brown and a medium dark brown skin tone?', a: 'Medium brown sits around #A0704C. A medium dark brown skin tone is one step deeper, close to the medium deep brown range (about #7E5236), between medium brown and chestnut.' },
  ],
  'golden-brown-skin-tone': [
    { q: 'What does a golden brown complexion look like?', a: 'A golden brown complexion is warm brown skin with a visible yellow-gold glow. On this page it runs from light golden brown #B5804F through golden brown #A86B3C to rich golden brown #7A4A22.' },
  ],
  'golden-skin-tone': [
    { q: 'What is the golden skin color?', a: 'Golden skin color is warm skin with a yellow-gold cast at any depth, from light golden #EBC49A to deep golden #8A5528. It suits turquoise, coral, warm gold and olive.' },
  ],
  'neutral-skin-tone-colors': [
    { q: 'What is the best color for neutral skin tone?', a: 'Soft teal and jade are the safest picks, followed by dusty rose, soft navy and taupe. These neutral tone colors are balanced between warm and cool, so they never clash with a neutral undertone.' },
  ],
  'olive-skin-tone': [
    { q: 'What does an olive brown skin tone look like?', a: 'An olive brown skin tone is medium-deep skin with a green or khaki cast, around #957548 on this page. A golden olive skin tone is lighter and warmer, around #AE8A55. Both suit teal, emerald, burgundy and gold.' },
  ],
  'asian-skin-tone-colors': [
    { q: 'What is the Asian skin tone color code?', a: 'There is no single Asian skin tone color code. Reference shades on the chart above run from porcelain #F5DECB and light golden beige #EBC9A0 to warm beige #DDB48A, golden tan #C89A6C and medium brown #A9734D.' },
  ],
  'indian-skin-tones': [
    { q: 'What is the Indian skin tone color code?', a: 'Indian skin tones cover a wide range, so there is no single code. Common references are light wheatish #E3B98F, wheatish #D2A07A, golden wheatish #C99467, dusky #A8703F and deep brown #6E4430.' },
  ],
  'light-brown-skin-tone': [
    { q: 'What is the light brown skin hex code?', a: 'A common light brown skin hex code is #C9956B. A pale brown skin tone sits a little lighter, near light golden brown #D2A07A, while light chestnut #9E6A45 is the deepest end of light brown.' },
  ],
  'caramel-skin-tone': [
    { q: 'What is the caramel skin color hex code?', a: 'The main caramel skin color hex code on this page is #B07A50. Light caramel is #C08A5C, golden caramel #B9824F and deep caramel #946240.' },
  ],
  'fair-skin-color-palette': [
    { q: 'What is the fair skin color hex code?', a: 'Fair skin is usually around #F1D3BE, with very pale or porcelain skin closer to #F6E0D2. These are references; your own shade depends on your undertone.' },
  ],
  'warm-ivory-skin-tone': [
    { q: 'Which skin tone is a warm ivory foundation for?', a: 'Warm ivory foundation is for light skin with a peach or golden cast, the kind that tans a little and suits gold jewelry. If your light skin looks pink, choose a cool or neutral ivory instead.' },
  ],
};

export function withQueryFaqs(slug, body) {
  const extra = [...(QUERY_FAQS[slug] || []), ...(QUERY_FAQS_2[slug] || []), ...(QUERY_FAQS_3[slug] || [])];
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
export const GUIDE_QUERY_FAQS_2 = QUERY_FAQS_2;
export const GUIDE_QUERY_FAQS_3 = QUERY_FAQS_3;
