import { SUB_SEASON_GUIDES } from '@/lib/sub-season-guides';

// Server-side helper: the first `n` colors of each sub-season guide's main
// palette, as [name, hex] pairs, keyed by season slug ("soft-autumn").
// Pages pass the result to client tools so the big guide file is not
// shipped to the browser.
export function getSeasonPalettes(n = 12) {
  const out = {};
  for (const g of SUB_SEASON_GUIDES) {
    const slug = g.slug.replace(/-color-palette$/, '');
    const block = g.body.find((b) => b.type === 'palette');
    if (block) out[slug] = block.colors.slice(0, n).map((c) => [c.name, c.hex]);
  }
  return out;
}
