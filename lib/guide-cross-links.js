// Contextual guide-to-guide links. Many newer guides had no links from
// other guides, so readers (and search engines) could only reach them
// through the blog list. Each entry adds a short sentence to a source
// guide, just before its FAQ section, linking to a closely related guide.
// A sentence is skipped when the source already links to that guide, and
// no guide gets more than MAX_PER_GUIDE of these sentences.

const MAX_PER_GUIDE = 3;

// [source slug, target slug, sentence]
const LINKS = [
  // Links to guides that rank on page 2 but had only 4-12 links from other
  // guides (1 Jan 2027): medium, caramel, beige, rich brown, warm colors and
  // cool summer makeup.
  ['light-brown-skin-tone', 'medium-skin-tone-colors', 'A shade lighter than light brown? See [medium skin tone colors](/guides/medium-skin-tone-colors) with hex codes by undertone.'],
  ['asian-skin-tone-colors', 'medium-skin-tone-colors', 'Many Asian complexions are medium; see the full [medium skin tone](/guides/medium-skin-tone-colors) color guide.'],
  ['olive-skin-tone', 'medium-skin-tone-colors', 'Olive and medium often overlap; compare them in [medium skin tone colors](/guides/medium-skin-tone-colors).'],
  ['cool-undertone-brown-skin', 'caramel-skin-tone', 'Lighter and warmer than this? See the [caramel skin tone](/guides/caramel-skin-tone) guide.'],
  ['tan-skin-vs-brown-skin', 'caramel-skin-tone', 'Right between tan and brown sits the [caramel skin tone](/guides/caramel-skin-tone).'],
  ['amber-skin-tone', 'caramel-skin-tone', 'See all the best colors for [caramel skin tone](/guides/caramel-skin-tone), too.'],
  ['neutral-vs-olive-undertone', 'beige-skin-tone', 'Light neutral skin is often called a [beige skin tone](/guides/beige-skin-tone).'],
  ['pale-skin-warm-vs-cool-undertone', 'beige-skin-tone', 'A shade deeper than pale? See [warm and cool beige skin](/guides/beige-skin-tone).'],
  ['best-colors-for-dark-skin-men', 'medium-deep-brown-skin-tone', 'Hex codes for a [rich brown skin tone](/guides/medium-deep-brown-skin-tone) are in the medium deep brown guide.'],
  ['dark-skin-warm-vs-cool-undertone', 'medium-deep-brown-skin-tone', 'See colors for [medium deep brown skin](/guides/medium-deep-brown-skin-tone) by undertone.'],
  ['soft-autumn-vs-warm-autumn', 'warm-colors', 'New to warm palettes? Start with the [warm colors list](/guides/warm-colors).'],
  ['yellow-vs-olive-undertone', 'warm-colors', 'Yellow undertones usually suit [warm colors](/guides/warm-colors) best.'],
  ['soft-summer-makeup-palette', 'cool-summer-makeup-palette', 'Want clearer, brighter cool shades? See the [cool summer makeup palette](/guides/cool-summer-makeup-palette).'],
  ['soft-summer-vs-cool-summer', 'cool-summer-makeup-palette', 'For lipstick and blush, see [cool summer makeup](/guides/cool-summer-makeup-palette) with hex codes.'],
  ['light-summer-makeup-palette', 'cool-summer-makeup-palette', 'A little deeper and cooler? Try the [cool summer makeup palette](/guides/cool-summer-makeup-palette).'],
  ['summer-makeup-palette', 'cool-summer-makeup-palette', 'True Summer in detail: see the [cool summer makeup palette](/guides/cool-summer-makeup-palette).'],
  // Links to the new hair-color-hex-codes guide (28 Dec 2026).
  ['hair-color-analysis', 'hair-color-hex-codes', 'Need exact shades for digital art or a mood board? See the [hair color hex codes chart](/guides/hair-color-hex-codes).'],
  ['chestnut-brown-hair', 'hair-color-hex-codes', 'Compare chestnut with every other shade in the [hair color hex codes chart](/guides/hair-color-hex-codes).'],
  ['best-hair-color-for-your-skin-tone', 'hair-color-hex-codes', 'Want the exact color values? See [hair color hex codes](/guides/hair-color-hex-codes) for brown, blonde, black, red and gray.'],
  // Links to color-analysis-mistakes ("Discovered - currently not indexed", 21 Dec 2026).
  ['lighting-and-color-analysis', 'color-analysis-mistakes', 'Bad light is only one trap; see the [9 common color analysis mistakes](/guides/color-analysis-mistakes).'],
  ['how-to-do-color-analysis-on-yourself', 'color-analysis-mistakes', 'Before you decide, check these [common color analysis mistakes](/guides/color-analysis-mistakes).'],
  ['drape-test-at-home', 'color-analysis-mistakes', 'Getting mixed results? Read the [color analysis mistakes](/guides/color-analysis-mistakes) most people make at home.'],
  ['between-two-color-seasons', 'color-analysis-mistakes', 'Stuck between two seasons is often caused by one of these [color analysis mistakes](/guides/color-analysis-mistakes).'],
  ['most-common-color-season', 'color-analysis-mistakes', 'Think you got the wrong season? Check the [9 common color analysis mistakes](/guides/color-analysis-mistakes).'],
  ['color-analysis-seasons-chart', 'color-analysis-mistakes', 'Avoid the [common color analysis mistakes](/guides/color-analysis-mistakes) when you read this chart.'],
  // Color analysis near me guide (21 Dec 2026).
  ['drape-test-at-home', 'color-analysis-near-me', 'Prefer a professional? See [how to find color analysis near you](/guides/color-analysis-near-me).'],
  // Swatch book guide (17 Dec 2026).
  ['capsule-wardrobe-color-season', 'how-to-make-a-color-swatch-book', 'Shopping for your capsule? Bring a [DIY color swatch book](/guides/how-to-make-a-color-swatch-book).'],
  // Color gamut guide (17 Dec 2026).
  ['how-to-use-your-color-analysis-palette', 'what-is-a-color-gamut', 'Palette looks different on your phone and laptop? See [what is a color gamut](/guides/what-is-a-color-gamut).'],
  ['how-to-create-a-color-palette', 'what-is-a-color-gamut', 'Designing for screen and print? Read [what is a color gamut](/guides/what-is-a-color-gamut) first.'],
  // Celebrity color seasons hub (17 Dec 2026).
  ['soft-autumn-celebrities', 'celebrity-color-seasons', 'See celebrities for every season in the [celebrity color seasons](/guides/celebrity-color-seasons) chart.'],
  ['cool-summer-celebrities', 'celebrity-color-seasons', 'Other seasons? See the [celebrity color seasons](/guides/celebrity-color-seasons) chart for all 12.'],
  ['winter-celebrities', 'celebrity-color-seasons', 'Spring, Summer and Autumn examples are in the [celebrity color seasons](/guides/celebrity-color-seasons) chart.'],
  ['color-analysis-seasons-chart', 'celebrity-color-seasons', 'Want famous examples? See [celebrities for all 12 color seasons](/guides/celebrity-color-seasons).'],
  // Eye color chart guide (17 Dec 2026).
  ['best-colors-for-eye-color', 'eye-color-chart', 'Not sure what to call your shade? See the [eye color chart with hex codes](/guides/eye-color-chart).'],
  ['colors-that-make-hazel-eyes-pop', 'eye-color-chart', 'Hazel or amber? Compare them in the [eye color chart](/guides/eye-color-chart).'],
  ['colors-that-make-brown-eyes-pop', 'eye-color-chart', 'See every brown, from light brown to near-black, in the [eye color chart](/guides/eye-color-chart).'],
  // Glasses frame color guide (17 Dec 2026).
  ['gold-vs-silver-jewelry-undertone', 'best-glasses-frame-colors-for-skin-tone', 'Same rule for frames: see [the best glasses frame colors for your skin tone](/guides/best-glasses-frame-colors-for-skin-tone).'],
  ['best-colors-for-eye-color', 'best-glasses-frame-colors-for-skin-tone', 'Choosing glasses? See [glasses frame colors by skin tone and eye color](/guides/best-glasses-frame-colors-for-skin-tone).'],
  ['color-analysis-for-men', 'best-glasses-frame-colors-for-skin-tone', 'For frames, read [the best glasses frame colors for your skin tone](/guides/best-glasses-frame-colors-for-skin-tone).'],
  // New guides (17 Dec 2026): Autumn clothing and how to use a color analysis palette.
  ['seasonal-palette-vs-personal-palette', 'how-to-use-your-color-analysis-palette', 'Ready to put it to work? Read [how to use your color analysis palette](/guides/how-to-use-your-color-analysis-palette).'],
  ['capsule-wardrobe-color-season', 'how-to-use-your-color-analysis-palette', 'Shopping tips for your swatches: [how to use your color analysis palette](/guides/how-to-use-your-color-analysis-palette).'],
  ['60-30-10-color-rule', 'how-to-use-your-color-analysis-palette', 'Need the colors first? See [how to use your color analysis palette](/guides/how-to-use-your-color-analysis-palette).'],
  ['warm-autumn-color-palette', 'autumn-color-palette-for-clothing', 'For outfits, see the [Autumn colours palette for clothing](/guides/autumn-color-palette-for-clothing).'],
  ['soft-autumn-color-palette', 'autumn-color-palette-for-clothing', 'Dressing as a Soft Autumn? See the [Autumn color palette for clothing](/guides/autumn-color-palette-for-clothing).'],
  ['deep-autumn-color-palette', 'autumn-color-palette-for-clothing', 'Outfit ideas for every Autumn: [Autumn clothing colors](/guides/autumn-color-palette-for-clothing).'],
  // Rank-push targets (16 Dec 2026): guides stuck at positions 20–70 get
  // descriptive links from the guides that already rank on page 1.
  ['skin-undertone-chart', 'how-to-find-your-foundation-shade', 'Know your undertone? Now [find your foundation shade](/guides/how-to-find-your-foundation-shade) in five steps.'],
  ['skin-undertone-chart', 'how-to-find-your-concealer-shade', 'Matching concealer too? See [how to find your concealer shade](/guides/how-to-find-your-concealer-shade).'],
  ['yellow-undertone-skin-colors', 'how-to-find-your-foundation-shade', 'Yellow undertones usually match golden foundations. Here is [how to find your foundation shade](/guides/how-to-find-your-foundation-shade).'],
  ['neutral-skin-tone-colors', 'how-to-find-your-foundation-shade', 'Neutral skin often fits "N" shades. Learn [how to find your foundation shade](/guides/how-to-find-your-foundation-shade).'],
  ['neutral-skin-tone-colors', 'soft-autumn-makeup-palette', 'Many neutral-warm faces are Soft Autumn: see the [Soft Autumn makeup palette](/guides/soft-autumn-makeup-palette).'],
  ['medium-brown-skin-tone', 'how-to-find-your-foundation-shade', 'Shopping for a base? Read [how to find your foundation shade](/guides/how-to-find-your-foundation-shade).'],
  ['warm-ivory-skin-tone', 'how-to-find-your-foundation-shade', 'Not sure which ivory foundation is yours? Follow [how to find your foundation shade](/guides/how-to-find-your-foundation-shade).'],
  ['warm-ivory-skin-tone', 'how-to-find-your-concealer-shade', 'For under-eyes, see [how to find your concealer shade](/guides/how-to-find-your-concealer-shade).'],
  ['warm-ivory-skin-tone', 'spring-color-palette', 'Warm ivory skin is often a Spring: see the [Spring color palette](/guides/spring-color-palette).'],
  ['foundation-shade-names', 'how-to-find-your-foundation-shade', 'Ready to choose one? Read [how to find your foundation shade](/guides/how-to-find-your-foundation-shade).'],
  ['foundation-shade-names', 'how-to-find-your-concealer-shade', 'Concealer shade names work the same way: [how to find your concealer shade](/guides/how-to-find-your-concealer-shade).'],
  ['beige-skin-tone', 'how-to-find-your-foundation-shade', 'Beige skin and beige foundations: [how to find your foundation shade](/guides/how-to-find-your-foundation-shade).'],
  ['golden-brown-skin-tone', 'how-to-find-your-concealer-shade', 'Dark circles on golden skin? See [how to find your concealer shade](/guides/how-to-find-your-concealer-shade).'],
  ['golden-brown-skin-tone', 'autumn-color-palette', 'Golden brown skin often suits the [Autumn color palette](/guides/autumn-color-palette).'],
  ['red-undertones-warm-or-cool', 'how-to-find-your-concealer-shade', 'Covering redness? Read [how to find your concealer shade](/guides/how-to-find-your-concealer-shade).'],
  ['red-undertones-warm-or-cool', 'how-seasonal-color-analysis-works', 'Undertone is one of three factors. See [how seasonal color analysis works](/guides/how-seasonal-color-analysis-works).'],
  ['red-undertones-warm-or-cool', 'personal-color-analysis', 'Want the full picture? Read about [personal color analysis](/guides/personal-color-analysis).'],
  ['asian-skin-tone-colors', 'how-to-find-your-concealer-shade', 'Matching concealer to Asian skin: [how to find your concealer shade](/guides/how-to-find-your-concealer-shade).'],
  ['medium-deep-brown-skin-tone', 'how-to-find-your-concealer-shade', 'For deeper skin under the eyes, see [how to find your concealer shade](/guides/how-to-find-your-concealer-shade).'],
  ['brown-skin-color-palette', 'how-seasonal-color-analysis-works', 'Why some colors work better: [how seasonal color analysis works](/guides/how-seasonal-color-analysis-works).'],
  ['brown-skin-color-palette', 'personal-color-analysis', 'Go one step further with [personal color analysis](/guides/personal-color-analysis).'],
  ['types-of-brown-skin-tones', 'how-seasonal-color-analysis-works', 'Each brown shade fits a season. See [how seasonal color analysis works](/guides/how-seasonal-color-analysis-works).'],
  ['light-brown-skin-tone', 'autumn-color-palette', 'Warm light brown skin often looks great in the [Autumn color palette](/guides/autumn-color-palette).'],
  ['light-brown-skin-tone', 'spring-color-palette', 'Light and golden? Compare it with the [Spring color palette](/guides/spring-color-palette).'],
  ['tan-skin-color-palette', 'autumn-color-palette', 'Many warm tans are Autumns: see the [Autumn color palette](/guides/autumn-color-palette).'],
  ['tan-skin-color-palette', 'spring-makeup-palette', 'Bright, warm tan? Try the [Spring makeup palette](/guides/spring-makeup-palette).'],
  ['mocha-skin-tone', 'autumn-color-palette', 'Warm mocha skin often fits the [Autumn color palette](/guides/autumn-color-palette).'],
  ['amber-skin-tone', 'autumn-color-palette', 'Amber skin is usually warm: see the [Autumn color palette](/guides/autumn-color-palette).'],
  ['amber-skin-tone', 'spring-makeup-palette', 'For brighter warm makeup, see the [Spring makeup palette](/guides/spring-makeup-palette).'],
  ['caramel-skin-tone', 'soft-autumn-makeup-palette', 'Soft, warm caramel? See the [Soft Autumn makeup palette](/guides/soft-autumn-makeup-palette).'],
  ['warm-skin-tone-colors', 'spring-makeup-palette', 'Warm and bright? Get the [Spring makeup colors](/guides/spring-makeup-palette).'],
  // Rank-push targets (Dec 2026): descriptive anchors for olive skin tone,
  // skin color chart, fair skin and personal color analysis.
  ['olive-skin-color-palette', 'olive-skin-tone', 'Not sure you have it? Read [what an olive skin tone looks like](/guides/olive-skin-tone).'],
  ['foundation-for-olive-skin', 'olive-skin-tone', 'Check the signs first: [olive skin tone explained](/guides/olive-skin-tone).'],
  ['asian-skin-tone-colors', 'olive-skin-tone', 'Many Asian skin tones lean olive. See [olive skin tone](/guides/olive-skin-tone).'],
  ['indian-skin-tones', 'olive-skin-tone', 'Greenish or grey cast? You may have an [olive skin tone](/guides/olive-skin-tone).'],
  ['tan-skin-vs-brown-skin', 'olive-skin-tone', 'Tan with a green cast is usually an [olive skin tone](/guides/olive-skin-tone).'],
  ['how-to-find-your-skin-tone', 'skin-tone-chart', 'Compare yourself with the [skin color chart](/guides/skin-tone-chart).'],
  ['medium-skin-tone-colors', 'skin-tone-chart', 'See where medium skin sits on the [skin complexion chart](/guides/skin-tone-chart).'],
  ['beige-skin-tone', 'skin-tone-chart', 'All skin colors in one place: the [skin color chart](/guides/skin-tone-chart).'],
  ['fair-olive-skin', 'skin-tone-chart', 'Compare every complexion on the [skin color chart](/guides/skin-tone-chart).'],
  ['ivory-skin-tone', 'fair-skin-color-palette', 'Ivory is one kind of fair skin. See [what fair skin is and the colors that suit it](/guides/fair-skin-color-palette).'],
  ['peach-vs-pink-skin-tone', 'fair-skin-color-palette', 'For outfit ideas, see [fair skin colors](/guides/fair-skin-color-palette).'],
  ['best-hair-color-for-pale-skin', 'fair-skin-color-palette', 'For clothes, see [the best colors for fair skin](/guides/fair-skin-color-palette).'],
  ['how-seasonal-color-analysis-works', 'personal-color-analysis', 'For the full process, read [personal color analysis](/guides/personal-color-analysis).'],
  ['color-analysis-for-clothes', 'personal-color-analysis', 'New to this? Start with [personal color analysis](/guides/personal-color-analysis).'],
  ['12-season-vs-4-season-color-analysis', 'personal-color-analysis', 'How a full session works: [personal color analysis](/guides/personal-color-analysis).'],
  // December 2026 guides
  ['makeup-colors-for-your-color-season', 'how-to-remove-makeup-properly', 'At the end of the day: [how to remove makeup properly](/guides/how-to-remove-makeup-properly).'],
  ['foundation-shade-names', 'how-to-remove-makeup-properly', 'Wearing long-wear foundation? Here is [how to remove makeup properly](/guides/how-to-remove-makeup-properly).'],
  ['best-eyeshadow-colors-for-your-season', 'how-to-remove-makeup-properly', 'To take eye makeup off gently, see [how to remove makeup properly](/guides/how-to-remove-makeup-properly).'],
  ['how-to-find-your-foundation-shade', 'foundation-shade-names', 'Confused by names like ivory, honey or caramel? See [foundation shade names](/guides/foundation-shade-names).'],
  ['ivory-skin-tone', 'foundation-shade-names', 'Compare ivory with other shades in [foundation shade names](/guides/foundation-shade-names).'],
  ['honey-skin-tone', 'foundation-shade-names', 'Buying foundation? See which skin tone each shade suits in [foundation shade names](/guides/foundation-shade-names).'],
  ['foundation-for-yellow-undertones', 'foundation-shade-names', 'Decode the labels: [foundation shade names explained](/guides/foundation-shade-names).'],
  ['cool-summer-color-palette', 'cool-colors', 'Want more cool shades? See the [cool colors list](/guides/cool-colors).'],
  ['winter-color-palette', 'cool-colors', 'Winter colors are all cool: see the full [cool colors list](/guides/cool-colors).'],
  ['winter-color-palette', 'soft-winter-color-palette', 'Softer coloring? See the [Soft Winter color palette](/guides/soft-winter-color-palette).'],
  ['deep-winter-color-palette', 'soft-winter-color-palette', 'If black feels too harsh, compare the [Soft Winter palette](/guides/soft-winter-color-palette).'],
  ['makeup-colors-for-your-color-season', 'colors-that-make-hazel-eyes-pop', 'Hazel eyes? See [colors that make hazel eyes pop](/guides/colors-that-make-hazel-eyes-pop).'],
  ['best-colors-for-blonde-hair-blue-eyes-pale-skin', 'best-hair-color-for-pale-skin', 'Thinking of a new shade? Read [best hair color for pale skin](/guides/best-hair-color-for-pale-skin).'],
  ['best-colors-for-brunettes-with-fair-skin', 'best-hair-color-for-pale-skin', 'Changing your hair? See [best hair color for pale skin](/guides/best-hair-color-for-pale-skin).'],
  ['colors-that-make-hazel-eyes-pop', 'best-hair-color-for-pale-skin', 'Fair skin too? See [best hair color for pale skin](/guides/best-hair-color-for-pale-skin).'],
  ['best-hair-color-for-pale-skin', 'colors-that-make-hazel-eyes-pop', 'Green or hazel eyes? See [colors that make hazel eyes pop](/guides/colors-that-make-hazel-eyes-pop).'],
  ['cool-colors', 'soft-winter-color-palette', 'A muted take on cool colors: the [Soft Winter palette](/guides/soft-winter-color-palette).'],
  ['soft-winter-color-palette', 'cool-colors', 'More cool shades: the [cool colors list](/guides/cool-colors).'],
  ['soft-winter-color-palette', 'dominant-characteristic-color-analysis', 'Why soft vs clear matters: [dominant characteristic in color analysis](/guides/dominant-characteristic-color-analysis).'],
  ['best-colors-for-eye-color', 'colors-that-make-hazel-eyes-pop', 'Hazel eyes in detail: [colors that make hazel eyes pop](/guides/colors-that-make-hazel-eyes-pop).'],
  ['colors-that-make-brown-eyes-pop', 'colors-that-make-hazel-eyes-pop', 'Green or gold flecks in brown eyes? See [colors that make hazel eyes pop](/guides/colors-that-make-hazel-eyes-pop).'],
  ['best-eyeshadow-colors-for-your-season', 'colors-that-make-hazel-eyes-pop', 'Hazel eyes? See [colors that make hazel eyes pop](/guides/colors-that-make-hazel-eyes-pop).'],
  ['warm-colors', 'cool-colors', 'The other side of the color wheel: [cool colors list with hex codes](/guides/cool-colors).'],
  ['cool-skin-tone-colors', 'cool-colors', 'For a full list of cool shades with hex codes, see [cool colors](/guides/cool-colors).'],
  ['warm-vs-cool-undertones', 'cool-colors', 'Is blue warm or cool? See [cool colors](/guides/cool-colors).'],
  ['16-season-color-analysis', 'soft-winter-color-palette', 'See the full [Soft Winter color palette](/guides/soft-winter-color-palette) with hex codes.'],
  ['cool-winter-color-palette', 'soft-winter-color-palette', 'If the clearest Winter colors feel too strong, read about the [Soft Winter palette](/guides/soft-winter-color-palette).'],
  ['soft-summer-color-palette', 'soft-winter-color-palette', 'Deeper coloring than most Soft Summers? Compare the [Soft Winter color palette](/guides/soft-winter-color-palette).'],
  ['best-hair-color-for-your-skin-tone', 'best-hair-color-for-pale-skin', 'Very fair? See [best hair color for pale skin](/guides/best-hair-color-for-pale-skin).'],
  ['pale-skin-warm-vs-cool-undertone', 'best-hair-color-for-pale-skin', 'Then pick your shade: [best hair color for pale skin](/guides/best-hair-color-for-pale-skin).'],
  ['best-hair-colors-for-each-season', 'best-hair-color-for-pale-skin', 'Fair skin? Read [best hair color for pale skin](/guides/best-hair-color-for-pale-skin).'],
  // Season comparisons
  ['spring-color-palette', 'spring-vs-summer-color-palette', 'Torn between Spring and Summer? Compare them side by side in [Spring vs Summer color palette](/guides/spring-vs-summer-color-palette).'],
  ['summer-color-palette', 'spring-vs-summer-color-palette', 'If warm peach and coral also look good on you, read [Spring vs Summer color palette](/guides/spring-vs-summer-color-palette).'],
  ['light-spring-vs-light-summer', 'spring-vs-summer-color-palette', 'For the wider picture across all three sub-seasons, see [Spring vs Summer](/guides/spring-vs-summer-color-palette).'],
  ['summer-color-palette', 'summer-vs-autumn-color-palette', 'Soft, muted colors suit both Summer and Autumn. Learn how to tell them apart in [Summer vs Autumn color palette](/guides/summer-vs-autumn-color-palette).'],
  ['autumn-color-palette', 'summer-vs-autumn-color-palette', 'Not sure if you are Autumn or Summer? The deciding factor is warmth. See [Summer vs Autumn color palette](/guides/summer-vs-autumn-color-palette).'],
  ['soft-summer-vs-soft-autumn', 'summer-vs-autumn-color-palette', 'Comparing the full seasons, not just the soft ones? Read [Summer vs Autumn](/guides/summer-vs-autumn-color-palette).'],
  ['cool-winter-color-palette', 'cool-winter-vs-deep-winter', 'Black and very dark colors also flatter you? Check [Cool Winter vs Deep Winter](/guides/cool-winter-vs-deep-winter).'],
  ['deep-winter-color-palette', 'cool-winter-vs-deep-winter', 'If icy colors look as good as dark ones, compare [Cool Winter vs Deep Winter](/guides/cool-winter-vs-deep-winter).'],
  ['winter-color-palette', 'cool-winter-vs-deep-winter', 'Two Winter types are easy to confuse: see [Cool Winter vs Deep Winter](/guides/cool-winter-vs-deep-winter).'],
  ['spring-color-palette', 'cool-spring-color-palette', 'Spring with cool-leaning skin? Read about the [Cool Spring color palette](/guides/cool-spring-color-palette).'],
  ['light-spring-color-palette', 'cool-spring-color-palette', 'If pure warm colors feel a little too yellow, the [Cool Spring palette](/guides/cool-spring-color-palette) explains the cooler edge of Spring.'],
  ['light-spring-vs-light-summer', 'cool-spring-color-palette', 'People who sit between Spring and Summer often describe themselves as a [Cool Spring](/guides/cool-spring-color-palette).'],
  ['spring-color-palette', 'soft-spring-color-palette', 'If bright Spring colors feel too loud, read about the [Soft Spring color palette](/guides/soft-spring-color-palette).'],
  ['warm-spring-color-palette', 'soft-spring-color-palette', 'Prefer gentler warm colors? Compare with the [Soft Spring palette](/guides/soft-spring-color-palette).'],
  ['soft-autumn-color-palette', 'soft-spring-color-palette', 'If you look good in lighter warm colors too, see the [Soft Spring color palette](/guides/soft-spring-color-palette).'],
  ['soft-autumn-color-palette', 'soft-autumn-celebrities', 'For real-life examples of this coloring, see [Soft Autumn celebrities](/guides/soft-autumn-celebrities).'],
  ['soft-autumn-vs-warm-autumn', 'soft-autumn-celebrities', 'Seeing examples helps: browse [Soft Autumn celebrities](/guides/soft-autumn-celebrities).'],
  ['warm-colors', 'what-season-am-i-if-i-look-good-in-orange', 'Orange is a strong clue: read [what season am I if I look good in orange](/guides/what-season-am-i-if-i-look-good-in-orange).'],
  ['warm-autumn-color-palette', 'what-season-am-i-if-i-look-good-in-orange', 'Orange is one of the best tests for warm seasons. See [what season am I if I look good in orange](/guides/what-season-am-i-if-i-look-good-in-orange).'],
  ['warm-spring-color-palette', 'what-season-am-i-if-i-look-good-in-orange', 'Bright orange and soft orange point to different seasons: [look good in orange? Here is your season](/guides/what-season-am-i-if-i-look-good-in-orange).'],
  ['warm-skin-tone-colors', 'warm-colors', 'For a full list of warm colors with hex codes, see [warm colors](/guides/warm-colors).'],
  ['warm-vs-cool-undertones', 'warm-colors', 'Want examples of what counts as warm? See the [warm colors list](/guides/warm-colors).'],
  ['warm-autumn-color-palette', 'warm-colors', 'More warm shades for every season are in [warm colors](/guides/warm-colors).'],

  // How color analysis works
  ['color-analysis-seasons-chart', 'most-common-color-season', 'Curious which season most people are? Read [the most common color season](/guides/most-common-color-season).'],
  ['how-seasonal-color-analysis-works', 'most-common-color-season', 'Some seasons are much more common than others. See [the most common color season](/guides/most-common-color-season).'],
  ['12-season-vs-4-season-color-analysis', 'most-common-color-season', 'Find out [which color season is most common](/guides/most-common-color-season).'],
  ['how-seasonal-color-analysis-works', 'dominant-characteristic-color-analysis', 'Each sub-season is named after its strongest trait. Learn more in [dominant characteristic in color analysis](/guides/dominant-characteristic-color-analysis).'],
  ['between-two-color-seasons', 'dominant-characteristic-color-analysis', 'Finding your strongest trait usually settles it. See [dominant characteristic color analysis](/guides/dominant-characteristic-color-analysis).'],
  ['high-vs-low-contrast-coloring', 'dominant-characteristic-color-analysis', 'Contrast works together with warmth, depth and clarity. Read about your [dominant characteristic](/guides/dominant-characteristic-color-analysis).'],
  ['dominant-characteristic-color-analysis', 'high-vs-low-contrast-coloring', 'Contrast also matters: see [high vs low contrast coloring](/guides/high-vs-low-contrast-coloring).'],
  ['how-seasonal-color-analysis-works', 'high-vs-low-contrast-coloring', 'Your contrast level changes how bold your outfits can be. See [high vs low contrast coloring](/guides/high-vs-low-contrast-coloring).'],
  ['outfit-color-combinations', 'high-vs-low-contrast-coloring', 'How much contrast to put in one outfit depends on your own coloring: [high vs low contrast](/guides/high-vs-low-contrast-coloring).'],
  ['personal-color-analysis', 'seasonal-palette-vs-personal-palette', 'Your season palette is the start, not the end. See [seasonal palette vs personal palette](/guides/seasonal-palette-vs-personal-palette).'],
  ['how-to-create-a-color-palette', 'seasonal-palette-vs-personal-palette', 'To build a palette just for you, read [seasonal palette vs personal palette](/guides/seasonal-palette-vs-personal-palette).'],
  ['capsule-wardrobe-color-season', 'seasonal-palette-vs-personal-palette', 'Narrow your season to a short list of favorites first: [seasonal vs personal palette](/guides/seasonal-palette-vs-personal-palette).'],
  ['is-color-analysis-worth-it', 'personal-color-analysis', 'New to the idea? Start with [what personal color analysis is](/guides/personal-color-analysis).'],
  ['how-to-do-color-analysis-on-yourself', 'personal-color-analysis', 'For the basics behind the method, read [personal color analysis explained](/guides/personal-color-analysis).'],
  ['seasonal-palette-vs-personal-palette', 'personal-color-analysis', 'More on the process itself: [personal color analysis](/guides/personal-color-analysis).'],
  ['is-color-analysis-worth-it', 'digital-vs-in-person-color-analysis', 'Comparing options? See [digital vs in-person color analysis](/guides/digital-vs-in-person-color-analysis).'],
  ['personal-color-analysis', 'digital-vs-in-person-color-analysis', 'Online or with a consultant? Read [digital vs in-person color analysis](/guides/digital-vs-in-person-color-analysis).'],
  ['color-analysis-app', 'digital-vs-in-person-color-analysis', 'How accurate is a photo compared with a draping session? See [digital vs in-person color analysis](/guides/digital-vs-in-person-color-analysis).'],
  ['how-to-do-color-analysis-on-yourself', 'color-analysis-app', 'Prefer to use your phone? Read [what to look for in a color analysis app](/guides/color-analysis-app).'],
  ['digital-vs-in-person-color-analysis', 'color-analysis-app', 'Choosing a tool? See [color analysis apps](/guides/color-analysis-app).'],
  ['is-color-analysis-worth-it', 'color-analysis-app', 'A free option to try first: [color analysis apps](/guides/color-analysis-app).'],
  ['digital-vs-in-person-color-analysis', 'is-color-analysis-worth-it', 'Still deciding? Read [is color analysis worth it](/guides/is-color-analysis-worth-it).'],

  // Skin tones and undertones
  ['ivory-skin-tone', 'beige-skin-tone', 'A shade deeper than ivory? See [beige skin tone](/guides/beige-skin-tone).'],
  ['skin-tone-chart', 'beige-skin-tone', 'Between fair and medium? Read about the [beige skin tone](/guides/beige-skin-tone).'],
  ['neutral-skin-tone-colors', 'beige-skin-tone', 'Many neutral undertones sit in the [beige skin tone](/guides/beige-skin-tone) range.'],
  ['honey-skin-tone', 'amber-skin-tone', 'A little deeper and more golden? See [amber skin tone](/guides/amber-skin-tone).'],
  ['golden-brown-skin-tone', 'amber-skin-tone', 'Compare with the [amber skin tone](/guides/amber-skin-tone), which has a more orange-gold glow.'],
  ['caramel-skin-tone', 'amber-skin-tone', 'Another warm golden shade: [amber skin tone](/guides/amber-skin-tone).'],
  ['warm-skin-tone-colors', 'golden-skin-tone', 'If your skin has a clear golden glow, read [golden skin tone](/guides/golden-skin-tone).'],
  ['honey-skin-tone', 'golden-skin-tone', 'See also the [golden skin tone](/guides/golden-skin-tone) guide.'],
  ['yellow-undertone-skin-colors', 'golden-skin-tone', 'Yellow vs golden can be hard to tell apart. Read [golden skin tone](/guides/golden-skin-tone).'],
  ['skin-tone-chart', 'how-to-find-your-skin-tone', 'Not sure where you fit on the chart? Follow [how to find your skin tone](/guides/how-to-find-your-skin-tone).'],
  ['types-of-brown-skin-tones', 'how-to-find-your-skin-tone', 'To place yourself step by step, read [how to find your skin tone](/guides/how-to-find-your-skin-tone).'],
  ['medium-brown-skin-tone', 'medium-deep-brown-skin-tone', 'One shade deeper? See [medium-deep brown skin tone](/guides/medium-deep-brown-skin-tone).'],
  ['chocolate-skin-tone', 'medium-deep-brown-skin-tone', 'A little lighter than chocolate? Read [medium-deep brown skin tone](/guides/medium-deep-brown-skin-tone).'],
  ['types-of-brown-skin-tones', 'medium-deep-brown-skin-tone', 'Colors for the in-between range are in [medium-deep brown skin tone](/guides/medium-deep-brown-skin-tone).'],
  ['chocolate-skin-tone', 'mocha-skin-tone', 'Compare with the [mocha skin tone](/guides/mocha-skin-tone), which is slightly lighter and often neutral.'],
  ['caramel-skin-tone', 'mocha-skin-tone', 'A deeper, cooler-leaning shade: [mocha skin tone](/guides/mocha-skin-tone).'],
  ['brown-skin-color-palette', 'mocha-skin-tone', 'Find your exact shade, for example the [mocha skin tone](/guides/mocha-skin-tone).'],
  ['tan-skin-color-palette', 'medium-skin-tone-colors', 'For more ideas see [colors for medium skin tones](/guides/medium-skin-tone-colors).'],
  ['medium-brown-skin-tone', 'medium-skin-tone-colors', 'See also the full list of [medium skin tone colors](/guides/medium-skin-tone-colors).'],
  ['skin-tone-chart', 'medium-skin-tone-colors', 'In the middle of the chart? Read [best colors for medium skin tones](/guides/medium-skin-tone-colors).'],
  ['vein-test-undertone', 'skin-undertone-chart', 'Compare your result with the [skin undertone chart](/guides/skin-undertone-chart).'],
  ['white-paper-undertone-test', 'skin-undertone-chart', 'Check your answer against the [skin undertone chart](/guides/skin-undertone-chart).'],
  ['warm-vs-cool-undertones', 'skin-undertone-chart', 'All undertones at a glance: the [skin undertone chart](/guides/skin-undertone-chart).'],
  ['warm-vs-cool-undertones', 'red-undertones-warm-or-cool', 'Redness or pink in your skin can be misleading: read [are red undertones warm or cool](/guides/red-undertones-warm-or-cool).'],
  ['cool-skin-tone-colors', 'red-undertones-warm-or-cool', 'Pink or red skin is not always cool. See [red undertones: warm or cool?](/guides/red-undertones-warm-or-cool).'],
  ['skin-undertone-chart', 'red-undertones-warm-or-cool', 'Read more on [red undertones](/guides/red-undertones-warm-or-cool).'],
  ['fair-skin-color-palette', 'peach-vs-pink-skin-tone', 'Peachy or pink? See [peach vs pink skin tone](/guides/peach-vs-pink-skin-tone).'],
  ['ivory-skin-tone', 'peach-vs-pink-skin-tone', 'Many fair skins lean peach or pink. Read [peach vs pink skin tone](/guides/peach-vs-pink-skin-tone).'],
  ['warm-vs-cool-undertones', 'peach-vs-pink-skin-tone', 'On fair skin this often shows as [peach vs pink](/guides/peach-vs-pink-skin-tone).'],
  ['fair-skin-color-palette', 'pale-skin-warm-vs-cool-undertone', 'Find your undertone with [pale skin: warm vs cool undertone](/guides/pale-skin-warm-vs-cool-undertone).'],
  ['ivory-skin-tone', 'pale-skin-warm-vs-cool-undertone', 'Not sure if your ivory skin is warm or cool? See [pale skin warm vs cool undertone](/guides/pale-skin-warm-vs-cool-undertone).'],
  ['vein-test-undertone', 'pale-skin-warm-vs-cool-undertone', 'Veins can be hard to read on very fair skin. Try [these pale skin checks](/guides/pale-skin-warm-vs-cool-undertone).'],
  ['dark-skin-color-palette', 'dark-skin-warm-vs-cool-undertone', 'Find out if your dark skin is warm or cool: [dark skin warm vs cool undertone](/guides/dark-skin-warm-vs-cool-undertone).'],
  ['brown-skin-undertones', 'dark-skin-warm-vs-cool-undertone', 'For deeper skin, read [dark skin: warm vs cool undertone](/guides/dark-skin-warm-vs-cool-undertone).'],
  ['cool-undertone-brown-skin', 'dark-skin-warm-vs-cool-undertone', 'See also [warm vs cool undertone on dark skin](/guides/dark-skin-warm-vs-cool-undertone).'],
  ['olive-skin-tone', 'warm-vs-cool-olive-skin', 'Olive skin can be warm or cool: see [warm vs cool olive skin](/guides/warm-vs-cool-olive-skin).'],
  ['olive-skin-color-palette', 'warm-vs-cool-olive-skin', 'Your best olive palette depends on warmth: read [warm vs cool olive skin](/guides/warm-vs-cool-olive-skin).'],
  ['neutral-vs-olive-undertone', 'warm-vs-cool-olive-skin', 'Next step: [warm vs cool olive skin](/guides/warm-vs-cool-olive-skin).'],
  ['olive-skin-tone', 'fair-olive-skin', 'Light olive skin has its own palette: [fair olive skin](/guides/fair-olive-skin).'],
  ['fair-skin-color-palette', 'fair-olive-skin', 'Fair with a greenish cast? Read [fair olive skin](/guides/fair-olive-skin).'],
  ['foundation-for-olive-skin', 'fair-olive-skin', 'Very light olive? See [fair olive skin](/guides/fair-olive-skin).'],

  // Hair
  ['best-hair-color-for-your-skin-tone', 'hair-color-analysis', 'For a season-based approach, read [hair color analysis](/guides/hair-color-analysis).'],
  ['best-hair-colors-for-each-season', 'hair-color-analysis', 'How the method works: [hair color analysis](/guides/hair-color-analysis).'],
  ['hair-colors-for-warm-skin-tones', 'hair-color-for-cool-skin-tones', 'Cool or pink undertone instead? See [hair color for cool skin tones](/guides/hair-color-for-cool-skin-tones).'],
  ['best-hair-color-for-your-skin-tone', 'hair-color-for-cool-skin-tones', 'Cool undertone? Read [hair color for cool skin tones](/guides/hair-color-for-cool-skin-tones).'],
  ['cool-skin-tone-colors', 'hair-color-for-cool-skin-tones', 'For hair, see [hair color for cool skin tones](/guides/hair-color-for-cool-skin-tones).'],
  ['hair-color-for-cool-skin-tones', 'hair-color-analysis', 'Want a step-by-step method? See [hair color analysis](/guides/hair-color-analysis).'],
  ['hair-colors-for-warm-skin-tones', 'hair-color-analysis', 'Want a step-by-step method? See [hair color analysis](/guides/hair-color-analysis).'],
  ['best-hair-color-for-your-skin-tone', 'chestnut-brown-hair', 'A flattering middle ground for many people: [chestnut brown hair](/guides/chestnut-brown-hair).'],
  ['hair-colors-for-warm-skin-tones', 'chestnut-brown-hair', 'A warm brown that suits many skin tones: [chestnut brown hair](/guides/chestnut-brown-hair).'],
  ['autumn-color-palette', 'chestnut-brown-hair', 'Autumns often look great with [chestnut brown hair](/guides/chestnut-brown-hair).'],
  ['hair-colors-for-warm-skin-tones', 'best-colors-for-redheads', 'Already red-haired? See [best colors for redheads](/guides/best-colors-for-redheads).'],
  ['warm-autumn-color-palette', 'best-colors-for-redheads', 'Many redheads are Autumns. Read [best colors for redheads](/guides/best-colors-for-redheads).'],
  ['best-hair-colors-for-each-season', 'best-colors-for-gray-hair', 'Going gray? See [best colors for gray hair](/guides/best-colors-for-gray-hair).'],
  ['cool-summer-color-palette', 'best-colors-for-gray-hair', 'Silver and gray hair often pair well with cool colors. Read [best colors for gray hair](/guides/best-colors-for-gray-hair).'],
  ['best-colors-for-gray-hair', 'best-hair-colors-for-each-season', 'Thinking of coloring it instead? See [best hair colors for each season](/guides/best-hair-colors-for-each-season).'],
  ['best-colors-for-gray-hair', 'cool-summer-color-palette', 'Many people with silver hair suit the [Cool Summer palette](/guides/cool-summer-color-palette).'],

  // Wardrobe
  ['fair-skin-color-palette', 'best-colors-for-brunettes-with-fair-skin', 'Dark hair with fair skin? Read [best colors for brunettes with fair skin](/guides/best-colors-for-brunettes-with-fair-skin).'],
  ['chestnut-brown-hair', 'best-colors-for-brunettes-with-fair-skin', 'Brunette with light skin? See [best colors for brunettes with fair skin](/guides/best-colors-for-brunettes-with-fair-skin).'],
  ['high-vs-low-contrast-coloring', 'best-colors-for-brunettes-with-fair-skin', 'A classic high-contrast example: [brunettes with fair skin](/guides/best-colors-for-brunettes-with-fair-skin).'],
  ['best-colors-for-blondes', 'best-colors-for-blonde-hair-blue-eyes-pale-skin', 'Blonde with blue eyes and pale skin? See [this guide](/guides/best-colors-for-blonde-hair-blue-eyes-pale-skin).'],
  ['best-colors-for-eye-color', 'best-colors-for-blonde-hair-blue-eyes-pale-skin', 'Blue eyes with blonde hair: [best colors for blonde hair, blue eyes and pale skin](/guides/best-colors-for-blonde-hair-blue-eyes-pale-skin).'],
  ['color-analysis-for-men', 'shirt-and-suit-colors-for-pale-skin', 'Pale skin? See [shirt and suit colors for pale skin](/guides/shirt-and-suit-colors-for-pale-skin).'],
  ['pale-skin-warm-vs-cool-undertone', 'shirt-and-suit-colors-for-pale-skin', 'For menswear, read [shirt and suit colors for pale skin](/guides/shirt-and-suit-colors-for-pale-skin).'],
  ['best-colors-for-interviews-and-video-calls', 'shirt-and-suit-colors-for-pale-skin', 'Fair skin? These [shirt and suit colors for pale skin](/guides/shirt-and-suit-colors-for-pale-skin) look sharp on camera.'],
  ['dark-skin-color-palette', 'best-colors-for-dark-skin-women', 'Clothing ideas: [best colors for dark skin women](/guides/best-colors-for-dark-skin-women).'],
  ['best-colors-for-dark-skin-men', 'best-colors-for-dark-skin-women', 'The women’s version: [best colors for dark skin women](/guides/best-colors-for-dark-skin-women).'],
  ['chocolate-skin-tone', 'best-colors-for-dark-skin-women', 'Outfit ideas: [best colors for dark skin women](/guides/best-colors-for-dark-skin-women).'],
  ['soft-summer-color-palette', 'dusty-pink-color', 'Dusty pink is a Soft Summer favorite. See [the dusty pink color](/guides/dusty-pink-color).'],
  ['soft-autumn-color-palette', 'dusty-pink-color', 'Read more about [dusty pink](/guides/dusty-pink-color) and who it suits.'],
  ['best-dress-colors-for-your-skin-tone', 'dusty-pink-color', 'A soft, flattering dress color for many people: [dusty pink](/guides/dusty-pink-color).'],
  ['cool-summer-color-palette', 'best-purple-for-your-skin-tone', 'Which purple suits you? See [best purple for your skin tone](/guides/best-purple-for-your-skin-tone).'],
  ['cool-winter-color-palette', 'best-purple-for-your-skin-tone', 'Find your best shade of purple: [best purple for your skin tone](/guides/best-purple-for-your-skin-tone).'],
  ['best-dress-colors-for-your-skin-tone', 'best-purple-for-your-skin-tone', 'Choosing a purple dress? Read [best purple for your skin tone](/guides/best-purple-for-your-skin-tone).'],
  ['can-you-wear-black', 'best-white-for-each-season', 'And for the opposite end: [best white for each season](/guides/best-white-for-each-season).'],
  ['capsule-wardrobe-color-season', 'best-white-for-each-season', 'Pick the right white for your basics: [best white for each season](/guides/best-white-for-each-season).'],
  ['best-white-for-each-season', 'can-you-wear-black', 'And for black: [can you wear black?](/guides/can-you-wear-black)'],
  ['best-white-for-each-season', 'capsule-wardrobe-color-season', 'Build a full wardrobe around your neutrals with the [capsule wardrobe by color season](/guides/capsule-wardrobe-color-season).'],
  ['outfit-color-combinations', 'color-analysis-for-clothes', 'More on choosing clothes by season: [color analysis for clothes](/guides/color-analysis-for-clothes).'],
  ['capsule-wardrobe-color-season', 'color-analysis-for-clothes', 'See also [color analysis for clothes](/guides/color-analysis-for-clothes).'],
  ['best-dress-colors-for-your-skin-tone', 'color-analysis-for-clothes', 'A shopping checklist: [color analysis for clothes](/guides/color-analysis-for-clothes).'],
  ['colors-to-avoid-for-your-skin-tone', 'color-analysis-for-clothes', 'How to shop with your palette: [color analysis for clothes](/guides/color-analysis-for-clothes).'],

  // Makeup
  ['makeup-colors-for-your-color-season', 'nail-polish-colors-for-skin-tone', 'Matching your nails too? See [nail polish colors for your skin tone](/guides/nail-polish-colors-for-skin-tone).'],
  ['best-lipstick-color-for-your-skin-tone', 'nail-polish-colors-for-skin-tone', 'Want nails to match? Read [nail polish colors for skin tone](/guides/nail-polish-colors-for-skin-tone).'],
  ['nail-polish-colors-for-skin-tone', 'best-lipstick-color-for-your-skin-tone', 'Pair your polish with the right lip: [best lipstick color for your skin tone](/guides/best-lipstick-color-for-your-skin-tone).'],
  ['nail-polish-colors-for-skin-tone', 'makeup-colors-for-your-color-season', 'For the full makeup picture, see [makeup colors for your color season](/guides/makeup-colors-for-your-color-season).'],
  ['makeup-colors-for-your-color-season', 'best-eyeshadow-colors-for-your-season', 'Eyes in detail: [best eyeshadow colors for your season](/guides/best-eyeshadow-colors-for-your-season).'],
  ['colors-that-make-brown-eyes-pop', 'best-eyeshadow-colors-for-your-season', 'For eye makeup, read [best eyeshadow colors for your season](/guides/best-eyeshadow-colors-for-your-season).'],
  ['best-colors-for-eye-color', 'best-eyeshadow-colors-for-your-season', 'Shadow shades by season: [best eyeshadow colors](/guides/best-eyeshadow-colors-for-your-season).'],
  ['yellow-undertone-skin-colors', 'foundation-for-yellow-undertones', 'For your base, read [foundation for yellow undertones](/guides/foundation-for-yellow-undertones).'],
  ['how-to-find-your-foundation-shade', 'foundation-for-yellow-undertones', 'Yellow undertone? See [foundation for yellow undertones](/guides/foundation-for-yellow-undertones).'],
  ['yellow-vs-olive-undertone', 'foundation-for-yellow-undertones', 'Shopping for base makeup: [foundation for yellow undertones](/guides/foundation-for-yellow-undertones).'],
];

// Guides whose search title promises a free test or finder: show that tool
// right after the intro so searchers find it without scrolling. Skipped when
// the intro already links the same tool. Guides with the built-in undertone
// quiz at the top (cool and neutral skin tone colors) do not need it.
const TOOL_FIRST = {
  tone: { path: '/skin-tone-analyzer', text: 'Not sure which shade is yours? Use the free [skin tone test](/skin-tone-analyzer): take or upload a selfie in daylight and it shows your skin depth and undertone in seconds. Your photo never leaves your device.', slugs: ['asian-skin-tone-colors', 'beige-skin-tone', 'caramel-skin-tone', 'chocolate-skin-tone', 'fair-skin-color-palette', 'golden-brown-skin-tone', 'golden-skin-tone', 'honey-skin-tone', 'indian-skin-tones', 'ivory-skin-tone', 'light-brown-skin-tone', 'medium-brown-skin-tone', 'medium-deep-brown-skin-tone', 'medium-skin-tone-colors', 'mocha-skin-tone', 'skin-tone-chart', 'tan-skin-color-palette', 'tan-skin-vs-brown-skin', 'types-of-brown-skin-tones', 'warm-ivory-skin-tone'] },
  color: { path: '/does-this-color-suit-me', text: 'Wondering about one particular color? Paste its hex code or pick it in the free [color checker](/does-this-color-suit-me), choose your season, and see if it suits you.', slugs: ['best-colors-for-blondes', 'best-colors-for-redheads', 'best-purple-for-your-skin-tone', 'brown-skin-color-palette', 'colors-to-avoid-for-your-skin-tone', 'dusty-pink-color'] },
  und: { path: '/undertone-test', text: 'Not sure if you are warm, cool or neutral? Take the free [undertone test](/undertone-test): 6 quick questions, no photo needed, and you get your undertone plus your best colors and jewelry metal.', slugs: ['brown-skin-undertones', 'cool-undertone-brown-skin', 'olive-skin-tone', 'red-undertones-warm-or-cool', 'skin-undertone-chart', 'vein-test-undertone', 'warm-colors', 'warm-skin-tone-colors', 'yellow-undertone-skin-colors', 'yellow-vs-olive-undertone'] },
  season: { path: '/what-season-am-i', text: 'Not sure which season you are? Take the free 6-question [What season am I? quiz](/what-season-am-i) (no photo needed), or upload a selfie to the [color analysis quiz](/#quiz) for your full palette.', slugs: ['autumn-color-palette', 'best-white-for-each-season', 'bright-spring-color-palette', 'bright-winter-color-palette', 'color-analysis-seasons-chart', 'cool-summer-color-palette', 'cool-winter-color-palette', 'deep-autumn-color-palette', 'deep-winter-color-palette', 'light-summer-color-palette', 'soft-summer-color-palette', 'spring-color-palette', 'summer-color-palette', 'warm-spring-color-palette', 'winter-color-palette'] },
  contrast: { path: '/contrast-test', text: 'Not sure of your contrast level? The free [contrast test](/contrast-test) asks 5 quick questions about your hair, skin and eyes and gives your contrast level and best outfit pairings.', slugs: ['high-vs-low-contrast-coloring'] },
  lip: { path: '/lipstick-color-finder', text: 'Want lipstick shades picked for you? The free [lipstick shade finder](/lipstick-color-finder) asks 5 quick questions and suggests nude, everyday and bold shades with hex codes.', slugs: ['autumn-makeup-palette', 'best-lipstick-colors-for-brown-skin', 'bright-spring-makeup-palette', 'cool-summer-makeup-palette', 'cool-winter-makeup-palette', 'deep-autumn-makeup-palette', 'deep-winter-makeup-palette', 'light-spring-makeup-palette', 'soft-autumn-makeup-palette', 'soft-summer-makeup-palette', 'summer-makeup-palette', 'warm-autumn-makeup-palette', 'warm-spring-makeup-palette'] },
  conc: { path: '/concealer-shade-finder', text: 'Want a quick answer? The free [concealer shade finder](/concealer-shade-finder) asks 6 quick questions and tells you your concealer undertone, how light to go and which corrector to use.', slugs: ['how-to-find-your-concealer-shade'] },
  found: { path: '/foundation-undertone-finder', text: 'Want a quick match? The free [foundation shade finder](/foundation-undertone-finder) asks 5 quick questions and tells you your foundation undertone, depth and the shade labels to look for.', slugs: ['foundation-for-yellow-undertones'] },
  hair: { path: '/hair-color-finder', text: 'Want a suggestion for you? The free [hair color finder](/hair-color-finder) asks 6 quick questions about your skin, eyes and natural hair and suggests hair colors with hex codes.', slugs: ['best-hair-color-for-your-skin-tone', 'chestnut-brown-hair'] },
};
const TOOL_BY_SLUG = new Map(Object.values(TOOL_FIRST).flatMap((t) => t.slugs.map((s) => [s, t])));

function withToneTest(slug, body) {
  const tool = TOOL_BY_SLUG.get(slug);
  if (!tool) return body;
  const first = body.findIndex((b) => b.type === 'p');
  if (first < 0) return body;
  if (JSON.stringify(body.slice(0, first + 2)).includes(`(${tool.path})`)) return body;
  return [...body.slice(0, first + 1), { type: 'p', text: tool.text }, ...body.slice(first + 1)];
}

export function withCrossLinks(slug, body0) {
  const body = withToneTest(slug, body0);
  const own = LINKS.filter(([from]) => from === slug);
  if (!own.length) return body;
  const text = JSON.stringify(body);
  const add = own
    .filter(([, to]) => to !== slug && !text.includes(`(/guides/${to})`))
    .slice(0, MAX_PER_GUIDE)
    .map(([, , sentence]) => sentence);
  if (!add.length) return body;
  const block = { type: 'p', text: add.join(' ') };
  const faqAt = body.findIndex((b) => b.type === 'faq');
  let at = body.length;
  if (faqAt > 0) at = body[faqAt - 1].type === 'h2' ? faqAt - 1 : faqAt;
  return [...body.slice(0, at), block, ...body.slice(at)];
}

export const CROSS_LINKS = LINKS;
