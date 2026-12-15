// The Mirror Archive — rooms III to V, plus the room registry.
// Each room lists its planted differences (centre + click radius + the
// archivist's note shown when found). The painters in art.js / below draw
// the mirror branch for exactly those ids.
'use strict';

// ---------------------------------------------------------------- Room III
// The Botanical Glasshouse. Differences: butterfly colour, a missing
// orchid, fountain jet, watering can colour, a hanging pot, bench cushion,
// a stone in the path, the parrot's tail.
function drawGlasshouse(c, mirror) {
  grad(c, 0, 0, W, H, [[0, '#bfe3d8'], [0.5, '#8fc7a8'], [1, '#5a8f6a']]);
  // glass dome ribs
  c.strokeStyle = 'rgba(240,255,250,0.55)'; c.lineWidth = 3;
  for (let i = -3; i <= 3; i++) {
    c.beginPath();
    c.moveTo(380 + i * 118, 470);
    c.quadraticCurveTo(380 + i * 60, 60, 380, 18);
    c.stroke();
  }
  for (const [y, wHalf] of [[92, 330], [176, 368], [268, 388], [366, 398]]) {
    c.beginPath(); c.ellipse(380, y + 60, wHalf, 60, 0, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
  }
  glow(c, 128, 84, 120, 'rgba(255,246,190,0.65)');
  circ(c, 128, 84, 34, '#fff6cf');
  // distant tree silhouettes through glass
  const tree = (x, y, s, col) => {
    rect(c, x - 4 * s, y, 8 * s, 60 * s, col);
    circ(c, x, y - 26 * s, 40 * s, col); circ(c, x - 32 * s, y - 6 * s, 28 * s, col);
    circ(c, x + 32 * s, y - 8 * s, 30 * s, col);
  };
  tree(86, 330, 1.15, 'rgba(46,107,64,0.55)');
  tree(676, 322, 1.3, 'rgba(46,107,64,0.5)');
  tree(380, 300, 0.9, 'rgba(60,125,78,0.4)');
  // ground + winding stone path
  grad(c, 0, 420, W, 140, [[0, '#4a8f5a'], [1, '#2e6b40']]);
  const stones = [[380, 548, 74], [366, 512, 58], [392, 482, 46], [372, 458, 36], [388, 440, 28]];
  stones.forEach(([x, y, w], i) => {
    if (mirror && i === 1) return;                          // DIFF: path stone gone
    ell(c, x, y, w / 2, w / 5.2, '#cfc4a8');
    ell(c, x - w / 8, y - 3, w / 3.4, w / 8, '#e2d8bc');
  });
  // fountain centre-back
  shadow(c, 380, 446, 118, 16);
  ell(c, 380, 432, 112, 24, '#9ab8b0');
  ell(c, 380, 426, 104, 20, '#7fd4e8');
  ell(c, 380, 424, 84, 15, '#a8e6f2');
  rect(c, 366, 356, 28, 66, '#8aa8a0');
  ell(c, 380, 358, 52, 13, '#9ab8b0'); ell(c, 380, 354, 44, 10, '#7fd4e8');
  rect(c, 374, 318, 12, 34, '#8aa8a0');
  circ(c, 380, 312, 11, '#9ab8b0');
  if (!mirror) {                                            // DIFF: fountain dry
    c.strokeStyle = 'rgba(220,248,255,0.9)'; c.lineWidth = 3.4; c.lineCap = 'round';
    for (const dx of [-34, -16, 0, 16, 34]) {
      c.beginPath(); c.moveTo(380, 306);
      c.quadraticCurveTo(380 + dx * 0.7, 272, 380 + dx * 1.5, 350);
      c.stroke();
    }
    for (let i = 0; i < 14; i++) {
      const a = i / 14 * Math.PI * 2;
      circ(c, 380 + Math.cos(a) * 46, 348 + Math.sin(a) * 6, 2.6, 'rgba(255,255,255,0.85)');
    }
  }
  // monstera + big leaves left
  const monstera = (x, y, s) => {
    plantPot(c, x, y, s, '#2e7d46', 5);
    const leaf = (lx, ly, a, len) => {
      line(c, x, y, lx, ly, '#256b3a', 4);
      ell(c, lx, ly, len, len * 0.62, '#2e8f52', a);
      ell(c, lx, ly, len * 0.7, len * 0.4, '#3aa862', a);
      c.strokeStyle = 'rgba(220,255,230,0.5)'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(lx - Math.cos(a) * len * 0.8, ly - Math.sin(a) * len * 0.8);
      c.lineTo(lx + Math.cos(a) * len * 0.8, ly + Math.sin(a) * len * 0.8); c.stroke();
    };
    leaf(x - 56 * s, y - 92 * s, -0.7, 40 * s);
    leaf(x + 8 * s, y - 118 * s, -0.15, 46 * s);
    leaf(x + 62 * s, y - 84 * s, 0.55, 38 * s);
  };
  monstera(112, 452, 1.05);
  monstera(656, 458, 0.92);
  // orchid stand right; DIFF: one orchid missing
  rect(c, 560, 420, 120, 8, '#6e4f2c');
  line(c, 574, 428, 566, 486, '#5f452a', 7); line(c, 666, 428, 674, 486, '#5f452a', 7);
  const orchid = (x, y, col) => {
    poly(c, [[x - 15, y], [x + 15, y], [x + 11, y + 24], [x - 11, y + 24]], '#e8e0d0');
    line(c, x, y, x + 4, y - 52, '#2e6b34', 3);
    ell(c, x - 12, y - 8, 15, 6, '#3a9a52', -0.5); ell(c, x + 13, y - 6, 15, 6, '#2e8f46', 0.5);
    for (let i = 0; i < 4; i++) {
      const fx = x + 4 + (i % 2 ? 11 : -9), fy = y - 52 + i * 13;
      for (let p = 0; p < 5; p++) {
        const a = p * Math.PI * 2 / 5;
        ell(c, fx + Math.cos(a) * 6, fy + Math.sin(a) * 6, 6.5, 4, col, a);
      }
      circ(c, fx, fy, 3.2, '#fff3b0');
    }
  };
  orchid(592, 396, '#e87ab0');
  if (!mirror) orchid(648, 396, '#b07ae8');
  // flower beds
  const bed = (x, y, w, seed) => {
    ell(c, x + w / 2, y + 16, w / 2, 20, '#4a3520');
    const r = rng(seed);
    const cols = ['#e87a7a', '#f2c84b', '#e87ab0', '#f5f0e0', '#b07ae8'];
    for (let i = 0; i < 42; i++) {
      const fx = x + r() * w, fy = y + r() * 22 - 4;
      ell(c, fx, fy + 5, 8, 4.5, r() > 0.5 ? '#2e8f46' : '#3aa862', r());
      circ(c, fx, fy, 4.6, cols[Math.floor(r() * cols.length)]);
      circ(c, fx, fy, 1.8, '#fff3b0');
    }
  };
  bed(28, 500, 220, 11);
  bed(512, 504, 220, 23);
  // bench left with cushion; DIFF: cushion colour
  shadow(c, 196, 452, 96, 12);
  for (let i = 0; i < 3; i++) rect(c, 116, 356 + i * 17, 160, 11, '#7d5a36');
  rect(c, 116, 412, 160, 13, '#8a6844');
  rr(c, 150, 396, 92, 19, 8); fill(c, mirror ? '#31588f' : '#c65a4a');
  line(c, 128, 425, 122, 456, '#33415e', 8); line(c, 264, 425, 270, 456, '#33415e', 8);
  line(c, 122, 356, 122, 425, '#33415e', 8); line(c, 270, 356, 270, 425, '#33415e', 8);
  // hanging pots; DIFF: middle one gone
  const hanging = (x, y) => {
    line(c, x, 0, x, y - 26, 'rgba(60,50,30,0.7)', 2.4);
    line(c, x, y - 26, x - 18, y, 'rgba(60,50,30,0.7)', 2);
    line(c, x, y - 26, x + 18, y, 'rgba(60,50,30,0.7)', 2);
    plantPot(c, x, y, 0.8, '#3aa862', 8);
    const r = rng(Math.floor(x));
    for (let i = 0; i < 7; i++) {
      const vx = x - 22 + r() * 44, len = 26 + r() * 40;
      line(c, vx, y + 20, vx + (r() - 0.5) * 12, y + 20 + len, '#2e7d46', 2.2);
      ell(c, vx, y + 24 + len, 7, 4, '#3aa862', r());
    }
  };
  hanging(206, 128);
  if (!mirror) hanging(380, 104);
  hanging(554, 128);
  // parrot on a perch; DIFF: tail colour
  line(c, 470, 470, 470, 372, '#5f452a', 8);
  line(c, 428, 376, 512, 376, '#6e4f2c', 9);
  ell(c, 470, 478, 42, 9, '#5f452a');
  poly(c, [[462, 372], [478, 372], [486, 436], [470, 444]], mirror ? '#31588f' : '#e84a4a');
  ell(c, 470, 338, 21, 30, '#3aa862', 0.15);
  ell(c, 462, 344, 13, 22, '#f2c84b', 0.2);
  circ(c, 478, 306, 17, '#3aa862');
  poly(c, [[492, 300], [510, 308], [492, 316]], '#e8e0d0');
  circ(c, 482, 302, 3.4, '#222'); circ(c, 483, 301, 1.2, '#fff');
  ell(c, 452, 330, 10, 24, '#2e8f6a', 0.35);
  line(c, 462, 366, 460, 378, '#888', 4); line(c, 478, 366, 480, 378, '#888', 4);
  // watering can; DIFF: colour
  const canCol = mirror ? '#c65a4a' : '#3a7ca8';
  rr(c, 300, 492, 52, 40, 8); fill(c, canCol);
  poly(c, [[300, 500], [262, 478], [254, 488], [298, 518]], canCol);
  ell(c, 256, 483, 10, 7, canCol, -0.6);
  c.beginPath(); c.arc(352, 512, 17, -1.3, 1.3); c.strokeStyle = canCol; c.lineWidth = 7; c.stroke();
  ell(c, 326, 492, 18, 5, 'rgba(0,0,0,0.25)');
  // butterflies; DIFF: big one's colour
  const butterfly = (x, y, s, col) => {
    ell(c, x - 13 * s, y - 7 * s, 14 * s, 9 * s, col, -0.6);
    ell(c, x + 13 * s, y - 7 * s, 14 * s, 9 * s, col, 0.6);
    ell(c, x - 10 * s, y + 8 * s, 10 * s, 7 * s, col, 0.5);
    ell(c, x + 10 * s, y + 8 * s, 10 * s, 7 * s, col, -0.5);
    circ(c, x - 14 * s, y - 8 * s, 3.4 * s, 'rgba(255,255,255,0.8)');
    circ(c, x + 14 * s, y - 8 * s, 3.4 * s, 'rgba(255,255,255,0.8)');
    ell(c, x, y, 3.4 * s, 12 * s, '#333');
    line(c, x, y - 10 * s, x - 8 * s, y - 20 * s, '#333', 1.8);
    line(c, x, y - 10 * s, x + 8 * s, y - 20 * s, '#333', 1.8);
  };
  butterfly(300, 238, 1.25, mirror ? '#e87a3e' : '#7a5ae8');
  butterfly(520, 196, 0.8, '#e87ab0');
  butterfly(168, 300, 0.7, '#f2c84b');
  vignette(c);
}

// ----------------------------------------------------------------- Room IV
// The Night Train Dining Car. Differences: menu text, a lamp shade, the
// moon in the window, a missing suitcase, teapot steam, a plate's cake,
// curtain tie colour, the clock.
function drawTrain(c, mirror) {
  grad(c, 0, 0, W, H, [[0, '#4a2e2a'], [1, '#33201c']]);
  // wood panelling
  planks(c, 0, 0, W, 430, '#5a3a2c', 'rgba(0,0,0,0.3)', true);
  rect(c, 0, 118, W, 8, '#c9a86a');
  rect(c, 0, 398, W, 10, '#3d281e');
  planks(c, 0, 430, W, 130, '#4a2f22', '#33201a', true);
  // carpet runner
  poly(c, [[300, 560], [460, 560], [424, 446], [336, 446]], '#7a2e35');
  poly(c, [[322, 560], [438, 560], [412, 446], [348, 446]], '#93393f');
  // windows with night landscape
  const window_ = (x, withMoon) => {
    rr(c, x - 8, 66, 196, 208, 26); fill(c, '#c9a86a');
    c.save(); rr(c, x, 74, 180, 192, 20); c.clip();
    grad(c, x, 74, 180, 192, [[0, '#101c38'], [0.7, '#24365e'], [1, '#3a4a72']]);
    const r = rng(x);
    for (let i = 0; i < 40; i++) circ(c, x + r() * 180, 80 + r() * 110, 1 + r() * 1.5, 'rgba(255,244,200,0.9)');
    if (withMoon) {
      glow(c, x + 132, 116, 46, 'rgba(255,240,190,0.45)');
      circ(c, x + 132, 116, 19, '#f7e8bc'); circ(c, x + 125, 111, 16, '#16233f');
    }
    poly(c, [[x, 266], [x + 52, 206], [x + 108, 240], [x + 180, 200], [x + 180, 266]], '#0e1830');
    for (let i = 0; i < 7; i++) {
      const tx = x + 16 + i * 25, th = 26 + (i % 3) * 10;
      poly(c, [[tx, 252 - th], [tx - 10, 254], [tx + 10, 254]], '#0a1428');
    }
    // motion streaks
    for (let i = 0; i < 6; i++) line(c, x + 8 + r() * 60, 120 + r() * 120, x + 44 + r() * 60, 120 + r() * 120, 'rgba(200,220,255,0.25)', 2.4);
    c.restore();
    line(c, x + 90, 74, x + 90, 266, '#c9a86a', 5);
    // curtains; DIFF handled by caller via tie colour
    poly(c, [[x - 4, 70], [x + 34, 70], [x + 20, 180], [x + 30, 270], [x - 4, 270]], '#8f2e3a');
    poly(c, [[x + 184, 70], [x + 146, 70], [x + 160, 180], [x + 150, 270], [x + 184, 270]], '#8f2e3a');
    c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = 2;
    for (const dx of [8, 18]) {
      c.beginPath(); c.moveTo(x + dx, 74); c.quadraticCurveTo(x + dx + 4, 170, x + dx + 8, 266); c.stroke();
      c.beginPath(); c.moveTo(x + 180 - dx, 74); c.quadraticCurveTo(x + 176 - dx, 170, x + 172 - dx, 266); c.stroke();
    }
  };
  window_(44, false);
  window_(536, !mirror);                                    // DIFF: moon gone
  // curtain ties
  circ(c, 66, 196, 8, mirror ? '#4fd1c5' : '#e8b64c');      // DIFF: tie colour
  circ(c, 202, 196, 8, '#e8b64c');
  circ(c, 558, 196, 8, '#e8b64c');
  circ(c, 694, 196, 8, '#e8b64c');
  // luggage racks + suitcases; DIFF: one case missing
  const rack = (x) => {
    rect(c, x, 52, 204, 7, '#8a6a3a');
    for (let i = 0; i < 8; i++) line(c, x + 8 + i * 27, 40, x + 8 + i * 27, 52, '#8a6a3a', 3.4);
    rect(c, x, 36, 204, 5, '#8a6a3a');
  };
  rack(36); rack(520);
  const suitcase = (x, y, w, h, col) => {
    rr(c, x, y, w, h, 7); fill(c, col);
    rect(c, x + w * 0.22, y, 7, h, 'rgba(0,0,0,0.35)');
    rect(c, x + w * 0.72, y, 7, h, 'rgba(0,0,0,0.35)');
    c.beginPath(); c.arc(x + w / 2, y, 13, Math.PI, 0); c.strokeStyle = '#3d2812'; c.lineWidth = 5; c.stroke();
    rect(c, x + w * 0.42, y + h * 0.4, 16, 11, '#f2e6cc');
  };
  suitcase(52, 8, 84, 30, '#7a4a26');
  if (!mirror) suitcase(148, 12, 68, 26, '#2e6f6a');
  suitcase(540, 8, 80, 30, '#6b4a8f');
  suitcase(632, 12, 72, 26, '#a63d40');
  // menu board centre; DIFF: tonight's special changes
  rr(c, 292, 62, 176, 150, 10); fill(c, '#2c2117');
  c.strokeStyle = '#c9a86a'; c.lineWidth = 3; rr(c, 292, 62, 176, 150, 10); c.stroke();
  text(c, '— MENU —', 380, 88, 21, '#f5d488');
  const items = ['Consommé', mirror ? 'Sole Meunière' : 'Duck à l\'Orange', 'Pommes Anna', 'Tarte Citron'];
  items.forEach((it, i) => {
    text(c, it, 380, 118 + i * 24, 16.5, i === 1 ? '#ffe9ad' : '#e8dcc0', 'center', 'italic ');
  });
  // wall clock; DIFF: time
  clockFace(c, 380, 258, 30, mirror ? 5.6 : 1.05, mirror ? 2.1 : 6.0, '#f7ecd2', '#8a6a3a');
  // table lamps; DIFF: right shade colour
  const lamp = (x, y, shade) => {
    line(c, x, y, x, y - 52, '#8a6a3a', 6);
    ell(c, x, y + 3, 24, 7, '#6e542c');
    poly(c, [[x - 34, y - 52], [x + 34, y - 52], [x + 22, y - 92], [x - 22, y - 92]], shade);
    glow(c, x, y - 62, 78, 'rgba(255,214,140,0.35)');
    ell(c, x, y - 52, 34, 7, 'rgba(255,233,173,0.9)');
  };
  // tables with white cloths
  const table = (x) => {
    shadow(c, x + 90, 502, 104, 13);
    poly(c, [[x, 398], [x + 180, 398], [x + 164, 492], [x + 16, 492]], '#f2ead8');
    poly(c, [[x, 398], [x + 180, 398], [x + 172, 432], [x + 8, 432]], '#e2d6bc');
    ell(c, x + 90, 398, 92, 15, '#fdf8ea');
    c.strokeStyle = 'rgba(160,140,100,0.5)'; c.lineWidth = 2;
    for (const dx of [36, 90, 144]) { c.beginPath(); c.moveTo(x + dx, 410); c.lineTo(x + dx - 4, 488); c.stroke(); }
  };
  table(36); table(544);
  lamp(126, 394, '#a63d40');
  lamp(634, 394, mirror ? '#2e6f6a' : '#a63d40');
  // place settings
  const setting = (x, y, withCake) => {
    ell(c, x, y, 30, 10, '#e8e0d0'); ell(c, x, y - 2, 23, 7.5, '#fdf8ea');
    if (withCake) {
      poly(c, [[x - 14, y - 4], [x + 14, y - 4], [x + 8, y - 22], [x - 8, y - 22]], '#f2d8a8');
      rect(c, x - 11, y - 14, 22, 4, '#c65a7a');
      circ(c, x, y - 26, 5.5, '#c0392b');
    } else {
      ell(c, x, y - 4, 15, 5.5, '#e8a05e');
      ell(c, x - 6, y - 7, 7, 4, '#7ab648'); ell(c, x + 8, y - 6, 6, 3.6, '#c65a4a');
    }
    line(c, x - 40, y - 8, x - 40, y + 6, '#c9c9d4', 3.4);
    line(c, x + 40, y - 8, x + 40, y + 6, '#c9c9d4', 3.4);
    // wine glass
    poly(c, [[x + 52, y - 26], [x + 66, y - 26], [x + 62, y - 10], [x + 56, y - 10]], 'rgba(200,230,240,0.55)');
    poly(c, [[x + 54, y - 20], [x + 64, y - 20], [x + 62, y - 11], [x + 56, y - 11]], 'rgba(140,30,50,0.8)');
    line(c, x + 59, y - 10, x + 59, y + 2, '#c9d4dc', 2.6);
  };
  setting(84, 420, false);
  setting(596, 420, !mirror);                               // DIFF: cake becomes savoury
  // teapot on right table; DIFF: steam
  ell(c, 688, 410, 24, 17, '#c9c9d4');
  poly(c, [[666, 406], [648, 394], [646, 404], [664, 416]], '#b4b4c0');
  c.beginPath(); c.arc(714, 408, 12, -1.2, 1.2); c.strokeStyle = '#b4b4c0'; c.lineWidth = 6; c.stroke();
  circ(c, 688, 392, 6, '#8a8a96');
  if (!mirror) steam(c, 652, 390, 0.85);
  // seats (banquettes)
  const seat = (x, flip) => {
    rr(c, x, 330, 34, 140, 14); fill(c, '#6e2430');
    rr(c, x + (flip ? -6 : 6), 342, 22, 116, 10); fill(c, '#8f2e3a');
    for (let i = 0; i < 4; i++) circ(c, x + 17, 362 + i * 30, 3.4, '#5a1a24');
  };
  seat(6, false); seat(224, true); seat(502, false); seat(720, true);
  // waiter silhouette in the aisle doorway
  rr(c, 330, 300, 100, 160, 8); fill(c, '#241612');
  c.strokeStyle = '#c9a86a'; c.lineWidth = 2.4; rr(c, 330, 300, 100, 160, 8); c.stroke();
  circ(c, 380, 336, 17, '#d8a878');
  poly(c, [[362, 330], [398, 330], [394, 316], [366, 316]], '#2c2117');
  poly(c, [[356, 460], [362, 356], [398, 356], [404, 460]], '#f2ead8');
  poly(c, [[362, 356], [380, 392], [398, 356], [404, 460], [398, 460], [380, 400], [362, 460], [356, 460]], '#2c2117');
  line(c, 398, 372, 434, 352, '#f2ead8', 13);
  ell(c, 446, 348, 30, 6, '#c9c9d4');
  poly(c, [[428, 346], [464, 346], [446, 326]], '#b4b4c0');
  circ(c, 446, 324, 4.4, '#8a8a96');
  circ(c, 373, 334, 2.2, '#222'); circ(c, 387, 334, 2.2, '#222');
  c.beginPath(); c.arc(380, 342, 6, 0.3, Math.PI - 0.3); c.strokeStyle = '#8a5a3a'; c.lineWidth = 2.2; c.stroke();
  poly(c, [[372, 356], [388, 356], [380, 366]], '#a63d40');
  vignette(c);
}

// ------------------------------------------------------------------ Room V
// The Lighthouse Observatory. Nine differences: telescope ring, star-chart
// constellation, globe tilt, a book, the beam, cat's bell, candle flame,
// a missing jar, rug medallion.
function drawObservatory(c, mirror) {
  grad(c, 0, 0, W, H, [[0, '#2c2a44'], [1, '#1d1b30']]);
  bricks(c, 0, 0, W, 452, '#35324e', 'rgba(0,0,0,0.32)');
  planks(c, 0, 452, W, 108, '#4a3a2c', '#362a20', true);
  // round window: sea, lighthouse, beam
  const cx = 566, cy = 168, cr = 118;
  circ(c, cx, cy, cr + 12, '#8a6a3a'); circ(c, cx, cy, cr + 5, '#6e542c');
  c.save(); c.beginPath(); c.arc(cx, cy, cr, 0, Math.PI * 2); c.clip();
  grad(c, cx - cr, cy - cr, cr * 2, cr * 2, [[0, '#0e1830'], [0.62, '#24365e'], [0.63, '#1a2c4e'], [1, '#101f3a']]);
  const r = rng(99);
  for (let i = 0; i < 70; i++) circ(c, cx - cr + r() * cr * 2, cy - cr + r() * cr * 1.2, 0.8 + r() * 1.6, 'rgba(255,244,200,0.92)');
  glow(c, cx - 66, cy - 62, 40, 'rgba(255,240,190,0.4)');
  circ(c, cx - 66, cy - 62, 17, '#f7e8bc'); circ(c, cx - 72, cy - 67, 14, '#14264a');
  // lighthouse on rocks
  poly(c, [[cx + 30, cy + 84], [cx + 118, cy + 84], [cx + 96, cy + 52], [cx + 52, cy + 56]], '#0c1424');
  poly(c, [[cx + 62, cy + 58], [cx + 66, cy - 6], [cx + 82, cy - 6], [cx + 86, cy + 58]], '#e8e0d0');
  poly(c, [[cx + 64, cy + 34], [cx + 65, cy + 14], [cx + 83, cy + 14], [cx + 84, cy + 34]], '#c0392b');
  rect(c, cx + 66, cy - 22, 16, 16, '#ffd873');
  glow(c, cx + 74, cy - 14, 44, 'rgba(255,216,115,0.55)');
  poly(c, [[cx + 62, cy - 22], [cx + 74, cy - 36], [cx + 86, cy - 22]], '#22304a');
  if (!mirror) {                                            // DIFF: beam gone
    const bg = c.createLinearGradient(cx + 66, cy - 14, cx - 118, cy + 26);
    bg.addColorStop(0, 'rgba(255,232,150,0.55)'); bg.addColorStop(1, 'rgba(255,232,150,0)');
    c.fillStyle = bg;
    poly(c, [[cx + 66, cy - 20], [cx - 118, cy - 2], [cx - 118, cy + 58], [cx + 66, cy - 8]], bg);
  }
  for (let i = 0; i < 26; i++) {
    const x = cx - cr + r() * cr * 2, y = cy + 40 + r() * 70;
    line(c, x, y, x + 12 + r() * 22, y, 'rgba(170,210,240,0.45)', 2);
  }
  c.restore();
  line(c, cx - cr, cy, cx + cr, cy, '#6e542c', 6);
  line(c, cx, cy - cr, cx, cy + cr, '#6e542c', 6);
  // star chart on the wall; DIFF: constellation loses a star
  c.save(); c.translate(168, 150); c.rotate(0.015);
  rect(c, -128, -104, 256, 208, '#1c2a4a');
  c.strokeStyle = '#c9a86a'; c.lineWidth = 3; c.strokeRect(-128, -104, 256, 208);
  c.strokeStyle = 'rgba(160,190,230,0.35)'; c.lineWidth = 1;
  for (let i = -3; i <= 3; i++) {
    c.beginPath(); c.moveTo(i * 36, -104); c.lineTo(i * 36, 104); c.stroke();
    c.beginPath(); c.moveTo(-128, i * 30); c.lineTo(128, i * 30); c.stroke();
  }
  const r2 = rng(5);
  for (let i = 0; i < 60; i++) circ(c, -120 + r2() * 240, -96 + r2() * 192, 0.8 + r2() * 1.7, 'rgba(255,244,200,0.85)');
  const cons = [[-88, 52], [-52, 18], [-18, 34], [14, -6], [48, 8], [82, -34]];
  c.strokeStyle = 'rgba(255,233,173,0.85)'; c.lineWidth = 2;
  c.beginPath();
  cons.forEach(([x, y], i) => {
    if (mirror && i === 3) return;                          // DIFF: star + link gone
    i && !(mirror && i === 4) ? c.lineTo(x, y) : c.moveTo(x, y);
  });
  c.stroke();
  cons.forEach(([x, y], i) => {
    if (mirror && i === 3) return;
    glow(c, x, y, 15, 'rgba(255,233,173,0.5)');
    circ(c, x, y, 4.2, '#ffe9ad');
  });
  circ(c, -88, -62, 26, 'none');
  c.beginPath(); c.arc(-88, -62, 26, 0, Math.PI * 2); c.strokeStyle = 'rgba(255,233,173,0.6)'; c.stroke();
  c.beginPath(); c.ellipse(-88, -62, 38, 11, -0.4, 0, Math.PI * 2); c.stroke();
  text(c, 'CHARTA STELLARVM', 0, 88, 15, '#c9a86a');
  c.restore();
  // telescope on tripod; DIFF: brass ring colour
  shadow(c, 400, 500, 110, 13);
  line(c, 400, 372, 344, 496, '#5a4028', 10);
  line(c, 400, 372, 456, 496, '#5a4028', 10);
  line(c, 400, 372, 400, 496, '#4a3520', 9);
  circ(c, 400, 368, 17, '#8a6a3a');
  c.save(); c.translate(400, 356); c.rotate(-0.62);
  const tube = c.createLinearGradient(0, -20, 0, 20);
  tube.addColorStop(0, '#c98f4e'); tube.addColorStop(0.5, '#a8732e'); tube.addColorStop(1, '#7d5520');
  c.fillStyle = tube; rr(c, -118, -19, 236, 38, 16); c.fill();
  rect(c, -118, -19, 26, 38, '#5a4028');
  rect(c, 58, -21, 16, 42, mirror ? '#4fd1c5' : '#e8b64c'); // DIFF: teal ring
  rect(c, -34, -21, 12, 42, '#e8b64c');
  ell(c, 118, 0, 9, 19, '#3a2c1a'); ell(c, 118, 0, 5.5, 14, '#8fd4e8');
  rect(c, -146, -8, 30, 16, '#5a4028'); ell(c, -146, 0, 6, 10, '#2c2117');
  c.restore();
  // desk with globe, books, candle, jars
  shadow(c, 168, 502, 150, 13);
  planks(c, 30, 408, 280, 18, '#6e4f2c', '#4f3820', false);
  rect(c, 44, 426, 16, 70, '#4f3820'); rect(c, 280, 426, 16, 70, '#4f3820');
  rect(c, 44, 448, 252, 11, '#3d2c1a');
  // globe; DIFF: tilt flips
  line(c, 96, 408, 96, 386, '#8a6a3a', 7); ell(c, 96, 410, 30, 7, '#6e542c');
  c.save(); c.translate(96, 338); c.rotate(mirror ? 0.42 : -0.42);
  circ(c, 0, 0, 46, '#31588f');
  const land = (x, y, rx, ry, rot) => ell(c, x, y, rx, ry, '#c9b078', rot);
  land(-16, -18, 20, 13, -0.4); land(-4, 8, 13, 19, 0.3); land(20, -8, 15, 11, 0.4);
  land(14, 22, 11, 8, -0.3); land(-28, 16, 9, 7, 0.2);
  c.strokeStyle = 'rgba(240,250,255,0.4)'; c.lineWidth = 1.6;
  for (const t of [-0.6, -0.3, 0, 0.3, 0.6]) {
    c.beginPath(); c.ellipse(0, t * 46, 46 * Math.sqrt(1 - t * t), 7, 0, 0, Math.PI * 2); c.stroke();
  }
  c.beginPath(); c.arc(0, 0, 52, Math.PI * 0.72, Math.PI * 1.72);
  c.strokeStyle = '#c9a86a'; c.lineWidth = 4; c.stroke();
  c.restore();
  // book stack; DIFF: top book colour
  const stackBook = (x, y, w, col) => {
    rr(c, x, y, w, 17, 3); fill(c, col);
    rect(c, x + 5, y + 3, w - 12, 11, '#f2ead8');
    rect(c, x, y, 9, 17, 'rgba(0,0,0,0.3)');
  };
  stackBook(168, 391, 96, '#2e6f6a');
  stackBook(176, 374, 84, '#a63d40');
  stackBook(184, 357, 70, mirror ? '#e8e3d5' : '#31588f');
  // candle; DIFF: flame out
  rect(c, 282, 372, 15, 36, '#f2ead8');
  ell(c, 289, 372, 8, 3.4, '#e2d6bc');
  ell(c, 289, 410, 17, 5, '#8a6a3a');
  if (!mirror) {
    glow(c, 289, 356, 52, 'rgba(255,200,100,0.5)');
    ell(c, 289, 356, 6.5, 13, '#ffb84d');
    ell(c, 289, 360, 3.4, 7.5, '#fff3cf');
  } else {
    line(c, 289, 368, 293, 352, 'rgba(200,200,210,0.7)', 2.4);
  }
  // shelf right with jars + books; DIFF: a jar missing
  rect(c, 556, 356, 178, 10, '#5f452a');
  line(c, 572, 366, 572, 384, '#4a3520', 6); line(c, 718, 366, 718, 384, '#4a3520', 6);
  const jar = (x, col, fillCol) => {
    rr(c, x, 308, 34, 48, 8); fill(c, 'rgba(190,225,235,0.35)');
    rr(c, x + 3, 326, 28, 27, 6); fill(c, fillCol);
    rect(c, x + 4, 300, 26, 10, col);
    ell(c, x + 10, 322, 4, 12, 'rgba(255,255,255,0.5)');
  };
  jar(566, '#a63d40', '#c65a7a');
  if (!mirror) jar(612, '#2e6f6a', '#7ab648');
  jar(658, '#c98a2d', '#e8a05e');
  bookRow(c, 700, 356, 2, 17, -1, null);
  // armchair + cat with bell; DIFF: bell gone
  shadow(c, 640, 508, 104, 13);
  rr(c, 562, 392, 156, 104, 26); fill(c, '#5a2e4a');
  rr(c, 576, 404, 128, 66, 20); fill(c, '#6e3a5c');
  rr(c, 548, 438, 40, 62, 17); fill(c, '#4a2440');
  rr(c, 692, 438, 40, 62, 17); fill(c, '#4a2440');
  rr(c, 578, 462, 124, 34, 14); fill(c, '#7d4670');
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) circ(c, 606 + i * 34, 424 + j * 26, 3.6, '#3d1c32');
  cat(c, 640, 448, 1.02, '#3a3a44', '#26262e', { sleeping: true, collar: '#c0392b' });
  if (!mirror) circ(c, 618, 470, 6, '#e8b64c');            // DIFF: bell gone
  if (!mirror) circ(c, 616, 468, 2, '#ffe9ad');
  // rug with medallion; DIFF: medallion colour
  ell(c, 380, 528, 230, 30, '#2e4a6e');
  ell(c, 380, 528, 196, 24, '#31588f');
  c.strokeStyle = '#c9a86a'; c.lineWidth = 2;
  c.beginPath(); c.ellipse(380, 528, 164, 19, 0, 0, Math.PI * 2); c.stroke();
  poly(c, [[380, 512], [404, 528], [380, 544], [356, 528]], mirror ? '#4fd1c5' : '#e8b64c');
  poly(c, [[380, 519], [392, 528], [380, 537], [368, 528]], '#2e4a6e');
  vignette(c);
}

// ------------------------------------------------------------- registry
const ROOMS = [
  {
    id: 'harbor', name: 'Room I — Dawn Harbor Market',
    story: 'The fishmonger\'s ledger says the harbor looked exactly like this at sunrise. The mirror copy disagrees in seven places.',
    draw: drawHarbor,
    diffs: [
      { x: 623, y: 318, r: 56, note: 'The orchard stall\'s awning turned teal.' },
      { x: 380, y: 313, r: 36, note: 'A lantern vanished from the string.' },
      { x: 496, y: 316, r: 32, note: 'The little sailboat lost its flag.' },
      { x: 590, y: 398, r: 50, note: 'Apples became oranges overnight.' },
      { x: 688, y: 214, r: 32, note: 'The lighthouse lamp went dark.' },
      { x: 452, y: 196, r: 32, note: 'One gull never came back.' },
      { x: 286, y: 412, r: 32, note: 'The harbor cat lost its red collar.' },
    ],
  },
  {
    id: 'workshop', name: 'Room II — The Clockmaker\'s Workshop',
    story: 'Every clock in this room agreed with the archive — until the mirror copy set them arguing. Eight edits hide here.',
    draw: drawWorkshop,
    diffs: [
      { x: 98, y: 128, r: 44, note: 'The grandfather clock tells a different hour.' },
      { x: 356, y: 262, r: 36, note: 'A brass gear turned teal.' },
      { x: 534, y: 328, r: 44, note: 'The desk lamp shade changed colour.' },
      { x: 270, y: 264, r: 38, note: 'One book was swapped for a pale impostor.' },
      { x: 684, y: 110, r: 38, note: 'The moon became a star.' },
      { x: 531, y: 352, r: 36, note: 'The tea stopped steaming.' },
      { x: 110, y: 336, r: 36, note: 'The pendulum bob is square now.' },
      { x: 622, y: 228, r: 38, note: 'The windowsill plant is gone.' },
    ],
  },
  {
    id: 'glasshouse', name: 'Room III — The Botanical Glasshouse',
    story: 'The gardener swears nothing moved. The mirror copy moved eight things anyway.',
    draw: drawGlasshouse,
    diffs: [
      { x: 300, y: 238, r: 40, note: 'The great butterfly changed its colours.' },
      { x: 648, y: 376, r: 44, note: 'The purple orchid is missing.' },
      { x: 380, y: 322, r: 56, note: 'The fountain ran dry.' },
      { x: 326, y: 508, r: 48, note: 'The watering can was repainted.' },
      { x: 380, y: 104, r: 44, note: 'A hanging pot vanished.' },
      { x: 196, y: 404, r: 52, note: 'The bench cushion changed colour.' },
      { x: 366, y: 512, r: 40, note: 'A stepping stone sank without trace.' },
      { x: 474, y: 406, r: 40, note: 'The parrot\'s tail turned blue.' },
    ],
  },
  {
    id: 'train', name: 'Room IV — The Night Train Dining Car',
    story: 'Somewhere between two stations, dinner was rewritten. Eight details no longer match the archive.',
    draw: drawTrain,
    diffs: [
      { x: 380, y: 142, r: 52, note: 'Tonight\'s special is not what the archive served.' },
      { x: 634, y: 322, r: 46, note: 'A table lamp shade changed colour.' },
      { x: 668, y: 116, r: 40, note: 'The moon left the window.' },
      { x: 182, y: 24, r: 44, note: 'A suitcase vanished from the rack.' },
      { x: 652, y: 372, r: 38, note: 'The teapot stopped steaming.' },
      { x: 596, y: 408, r: 44, note: 'The cake became a savoury plate.' },
      { x: 66, y: 196, r: 34, note: 'A curtain tie turned teal.' },
      { x: 380, y: 258, r: 42, note: 'The dining-car clock disagrees with itself.' },
    ],
  },
  {
    id: 'observatory', name: 'Room V — The Lighthouse Observatory',
    story: 'The final room, where the archivist watched the sea and stars. Nine edits — the boldest hand yet.',
    draw: drawObservatory,
    diffs: [
      { x: 447, y: 318, r: 46, note: 'The telescope\'s brass ring turned teal.' },
      { x: 182, y: 144, r: 44, note: 'A star fell out of the constellation.' },
      { x: 96, y: 338, r: 58, note: 'The globe tilts the other way.' },
      { x: 219, y: 365, r: 44, note: 'The top book was swapped.' },
      { x: 540, y: 190, r: 62, note: 'The lighthouse beam is gone.' },
      { x: 618, y: 470, r: 34, note: 'The cat\'s bell vanished.' },
      { x: 289, y: 356, r: 38, note: 'The candle was snuffed out.' },
      { x: 629, y: 330, r: 40, note: 'A specimen jar is missing.' },
      { x: 380, y: 528, r: 42, note: 'The rug medallion changed colour.' },
    ],
  },
];
