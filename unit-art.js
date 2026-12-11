// Chalk sketches for the unit headers on the contents page, one per unit, drawn in the unit's colour.
// Each entry is the inside of an SVG with viewBox 0 0 600 180; keep the left ~200 px light (the unit title sits there
// on narrow screens). Classes, styled in lib/units.css:
//   d  a stroke that draws itself in when the unit scrolls into view (--k orders the strokes)
//   t  text or a filled shape that fades in
//   a  faint chalk white instead of the unit colour;  faint  even fainter
'use strict';
(() => {
  let k = 0;
  const P = (d, cls = '', extra = '') => `<path class="d ${cls}" pathLength="1" style="--k:${k++}" d="${d}" ${extra}/>`;
  const Tx = (x, y, s, size = 24, cls = '', anchor = 'start') => `<text class="t ${cls}" style="--k:${k++}" x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}">${s}</text>`;
  const reset = s => { k = 0; return s; };

  window.UNIT_ART = [
    // 第 1 章 二元一次聯立方程式: a small table of solutions of 2x + y = 8, the equation breathes
    reset(Tx(420, 50, '2x + y = 8', 28, 'breathe', 'middle') +
      P('M260 80H580') + P('M260 120H580', 'a') + P('M310 70V160', 'a') +
      Tx(285, 108, 'x', 22, '', 'middle') + Tx(285, 148, 'y', 22, '', 'middle') +
      ['0', '1', '2', '3', '4'].map((v, i) => Tx(345 + i * 55, 108, v, 22, 'a', 'middle')).join('') +
      ['8', '6', '4', '2', '0'].map((v, i) => Tx(345 + i * 55, 148, v, 22, '', 'middle')).join('')),
    // 第 2 章 坐標: axes, a point and its dashed projections, its coordinates breathe
    reset(P('M260 130H580', 'a') + P('M330 170V15', 'a') + P('M470 60V130', 'faint') + P('M330 60H470', 'faint') +
      '<circle class="t" style="--k:' + (k++) + '" cx="470" cy="60" r="7" fill="currentColor"/>' + Tx(485, 50, 'P(4, 3)', 24, 'breathe', 'start')),
    // 第 3 章 比與比例式: a : b = c : d with the outer and inner products
    reset(Tx(420, 70, '2 : 3 = 4 : 6', 34, 'breathe', 'middle') + P('M330 85V100H510V85', 'a') + P('M372 60V45H468V60', 'a') +
      Tx(420, 135, '2 × 6 = 3 × 4', 22, 'a', 'middle')),
    // 第 4 章 一元一次不等式: −2 < x ≤ 3 on a number line, hollow and solid ends, the inequality breathes
    reset(Tx(420, 50, '−2 < x ≤ 3', 28, 'breathe', 'middle') +
      P('M250 120H590', 'a') +
      [-2, -1, 0, 1, 2, 3].map((v, i) => Tx(300 + i * 50, 156, v < 0 ? '−' + (-v) : String(v), 18, 'a', 'middle')).join('') +
      P('M308 120H450', '', 'stroke-width="7"') +
      '<circle class="t" style="--k:' + (k++) + '" cx="300" cy="120" r="8" fill="none" stroke="currentColor" stroke-width="4"/>' +
      '<circle class="t" style="--k:' + (k++) + '" cx="450" cy="120" r="8" fill="currentColor"/>'),
    // 第 5 章 統計: four bars grow, a line joins their tops
    reset([[300, 60], [370, 100], [440, 75], [510, 40]].map(([x, h]) => P(`M${x} 160V${160 - h}`, '', 'stroke-width="26" stroke-linecap="butt"')).join('') +
      P('M260 160H560', 'a') + P('M300 92L370 52L440 77L510 112', 'a') + Tx(420, 40, '平均數 = 總和 ÷ 個數', 22, 'breathe', 'middle')),
    // 第 6 章 線對稱: a house shape and its dashed axis of symmetry
    reset('<path class="t a" style="--k:' + (k++) + '" d="M420 20V170" stroke-dasharray="6 8"/>' +
      P('M420 40L350 90V160H490V90Z') + Tx(540, 70, '對稱軸', 22, 'breathe', 'start')),
  ];
})();
