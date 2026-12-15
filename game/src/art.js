// The Mirror Archive — procedural picture painting.
// Every scene is drawn twice from the same code: once as the ORIGINAL and
// once as the MIRROR COPY. A scene's differences are small conditional
// branches: `if (mirror && id === 'x')` changes exactly one detail, so the
// two pictures are identical everywhere else by construction.
'use strict';

const W = 760, H = 560;

function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
function fill(c, color) { c.fillStyle = color; c.fill(); }
function rect(c, x, y, w, h, color) { c.fillStyle = color; c.fillRect(x, y, w, h); }
function circ(c, x, y, r, color) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); fill(c, color); }
function ell(c, x, y, rx, ry, color, rot) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2); fill(c, color);
}
function line(c, x1, y1, x2, y2, color, w) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = color; c.lineWidth = w || 2; c.lineCap = 'round'; c.stroke();
}
function poly(c, pts, color) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); fill(c, color);
}
function grad(c, x, y, w, h, stops) {
  const g = c.createLinearGradient(x, y, x, y + h);
  for (const [t, col] of stops) g.addColorStop(t, col);
  c.fillStyle = g; c.fillRect(x, y, w, h);
}
function text(c, str, x, y, size, color, align, font) {
  c.fillStyle = color;
  c.font = (font || 'bold ') + size + 'px Georgia, serif';
  c.textAlign = align || 'center'; c.textBaseline = 'middle';
  c.fillText(str, x, y);
}
// Deterministic pseudo-random from a seed, so both copies scatter the
// same stars / planks / leaves and only the planted differences differ.
function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
function shadow(c, x, y, rx, ry) { ell(c, x, y, rx, ry, 'rgba(0,0,0,0.22)'); }
function glow(c, x, y, r, color) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
}
function planks(c, x, y, w, h, base, dark, vertical) {
  rect(c, x, y, w, h, base);
  const step = 26;
  c.strokeStyle = dark; c.lineWidth = 2;
  for (let i = step; i < (vertical ? w : h); i += step) {
    c.beginPath();
    if (vertical) { c.moveTo(x + i, y); c.lineTo(x + i, y + h); }
    else { c.moveTo(x, y + i); c.lineTo(x + w, y + i); }
    c.stroke();
  }
  const r = rng(x * 7 + y * 13 + w);
  c.strokeStyle = 'rgba(0,0,0,0.13)'; c.lineWidth = 1;
  for (let i = 0; i < w * h / 2600; i++) {
    const gx = x + r() * w, gy = y + r() * h, len = 14 + r() * 30;
    c.beginPath(); c.moveTo(gx, gy);
    c.lineTo(vertical ? gx : gx + len, vertical ? gy + len : gy); c.stroke();
  }
}
function bricks(c, x, y, w, h, base, mortar) {
  rect(c, x, y, w, h, base);
  const bh = 20, bw = 52;
  c.strokeStyle = mortar; c.lineWidth = 2;
  for (let row = 0; row * bh < h; row++) {
    const yy = y + row * bh;
    c.beginPath(); c.moveTo(x, yy); c.lineTo(x + w, yy); c.stroke();
    const off = (row % 2) * bw / 2;
    for (let bx = x + off; bx < x + w; bx += bw) {
      c.beginPath(); c.moveTo(bx, yy); c.lineTo(bx, Math.min(yy + bh, y + h)); c.stroke();
    }
  }
}
function cat(c, x, y, s, body, stripe, opts) {
  opts = opts || {};
  shadow(c, x, y + 16 * s, 30 * s, 7 * s);
  // tail
  if (!opts.noTail) {
    c.beginPath(); c.moveTo(x + 24 * s, y + 10 * s);
    c.quadraticCurveTo(x + 46 * s, y + 6 * s, x + 44 * s, y - 18 * s);
    c.strokeStyle = body; c.lineWidth = 8 * s; c.lineCap = 'round'; c.stroke();
    circ(c, x + 44 * s, y - 19 * s, 5 * s, stripe);
  }
  ell(c, x, y + 4 * s, 28 * s, 17 * s, body);                    // body
  circ(c, x - 22 * s, y - 12 * s, 15 * s, body);                 // head
  poly(c, [[x - 34 * s, y - 20 * s], [x - 31 * s, y - 34 * s], [x - 22 * s, y - 24 * s]], body);
  poly(c, [[x - 16 * s, y - 25 * s], [x - 10 * s, y - 36 * s], [x - 6 * s, y - 21 * s]], body);
  poly(c, [[x - 31 * s, y - 23 * s], [x - 30 * s, y - 31 * s], [x - 25 * s, y - 24 * s]], '#e8a0a0');
  // stripes
  c.strokeStyle = stripe; c.lineWidth = 3.4 * s; c.lineCap = 'round';
  for (let i = -1; i <= 2; i++) {
    c.beginPath(); c.moveTo(x + i * 11 * s, y - 11 * s);
    c.quadraticCurveTo(x + i * 11 * s + 3 * s, y, x + i * 11 * s, y + 10 * s); c.stroke();
  }
  if (opts.sleeping) {
    line(c, x - 30 * s, y - 12 * s, x - 23 * s, y - 12 * s, '#333', 2 * s);
    line(c, x - 19 * s, y - 12 * s, x - 12 * s, y - 12 * s, '#333', 2 * s);
  } else {
    circ(c, x - 27 * s, y - 13 * s, 2.4 * s, '#222');
    circ(c, x - 16 * s, y - 13 * s, 2.4 * s, '#222');
  }
  poly(c, [[x - 23 * s, y - 7 * s], [x - 19 * s, y - 7 * s], [x - 21 * s, y - 4 * s]], '#d96a6a');
  ell(c, x - 14 * s, y + 18 * s, 9 * s, 4.5 * s, body);
  ell(c, x + 12 * s, y + 18 * s, 9 * s, 4.5 * s, body);
  if (opts.collar) { c.beginPath(); c.arc(x - 21 * s, y - 2 * s, 11 * s, 0.3, 2.6); c.strokeStyle = opts.collar; c.lineWidth = 3.4 * s; c.stroke(); circ(c, x - 21 * s, y + 9 * s, 3.4 * s, '#e8b64c'); }
}
function lantern(c, x, y, s, lit, paper) {
  if (lit) glow(c, x, y, 46 * s, 'rgba(255,190,90,0.35)');
  line(c, x, y - 26 * s, x, y - 13 * s, '#3a2c1c', 2);
  ell(c, x, y, 15 * s, 17 * s, lit ? (paper || '#ffb84d') : '#9a8a72');
  c.strokeStyle = 'rgba(120,60,20,0.55)'; c.lineWidth = 1.4;
  for (const dx of [-9, -4.5, 0, 4.5, 9]) {
    c.beginPath(); c.ellipse(x, y, Math.max(2, 15 * s - Math.abs(dx) * s * 0.9), 17 * s, 0, 0, Math.PI * 2); c.stroke();
  }
  rect(c, x - 6 * s, y - 19 * s, 12 * s, 4 * s, '#5a3d22');
  rect(c, x - 6 * s, y + 15 * s, 12 * s, 4 * s, '#5a3d22');
  line(c, x, y + 19 * s, x, y + 30 * s, '#c0392b', 2.4);
  circ(c, x, y + 32 * s, 3 * s, '#c0392b');
}
function crate(c, x, y, w, h, contents) {
  planks(c, x, y, w, h, '#a97c4f', '#7d5a36', false);
  c.strokeStyle = '#6e4f2c'; c.lineWidth = 3; c.strokeRect(x + 1.5, y + 1.5, w - 3, h - 3);
  line(c, x, y, x + w, y + h, 'rgba(110,79,44,0.6)', 3);
  if (contents) contents(c, x, y, w, h);
}
function barrel(c, x, y, w, h, bands) {
  const g = c.createLinearGradient(x, y, x + w, y);
  g.addColorStop(0, '#7d5a36'); g.addColorStop(0.5, '#b0824f'); g.addColorStop(1, '#6e4f2c');
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(x + 4, y); c.quadraticCurveTo(x - 4, y + h / 2, x + 4, y + h);
  c.lineTo(x + w - 4, y + h); c.quadraticCurveTo(x + w + 4, y + h / 2, x + w - 4, y);
  c.closePath(); c.fill();
  ell(c, x + w / 2, y + 2, w / 2 - 3, 6, '#c49a63');
  for (const t of bands) {
    c.beginPath(); c.ellipse(x + w / 2, y + h * t, w / 2 + 1, 7, 0, 0.15, Math.PI - 0.15);
    c.strokeStyle = '#3d3d44'; c.lineWidth = 5; c.stroke();
  }
}
function bookRow(c, x, y, n, seed, swapIndex, swapColor) {
  const r = rng(seed);
  const palette = ['#a63d40', '#2e6f6a', '#31588f', '#c98a2d', '#6b4a8f', '#4a7c3a', '#8f4a2e', '#38618c'];
  let bx = x;
  for (let i = 0; i < n; i++) {
    const bw = 13 + r() * 9, bh = 44 + r() * 18;
    const col = (i === swapIndex && swapColor) ? swapColor : palette[Math.floor(r() * palette.length)];
    rect(c, bx, y - bh, bw, bh, col);
    rect(c, bx + 2, y - bh + 6, bw - 4, 3, 'rgba(255,230,170,0.75)');
    rect(c, bx + 2, y - 12, bw - 4, 3, 'rgba(255,230,170,0.55)');
    bx += bw + 2;
  }
  return bx;
}
function plantPot(c, x, y, s, leaf, leaves) {
  poly(c, [[x - 20 * s, y], [x + 20 * s, y], [x + 14 * s, y + 34 * s], [x - 14 * s, y + 34 * s]], '#b05c38');
  rect(c, x - 23 * s, y - 7 * s, 46 * s, 9 * s, '#c46a42');
  const r = rng(Math.floor(x + y));
  for (let i = 0; i < leaves; i++) {
    const a = -Math.PI / 2 + (r() - 0.5) * 1.9;
    const len = (38 + r() * 34) * s;
    const tx = x + Math.cos(a) * len, ty = y - 6 * s + Math.sin(a) * len;
    line(c, x, y - 4 * s, tx, ty, '#2e6b34', 2.6 * s);
    ell(c, tx, ty, 13 * s, 6 * s, leaf, a + 0.5);
    ell(c, tx, ty, 8 * s, 3.6 * s, 'rgba(255,255,255,0.18)', a + 0.5);
  }
}
function steam(c, x, y, s, color) {
  c.strokeStyle = color || 'rgba(255,255,255,0.65)'; c.lineWidth = 2.6 * s; c.lineCap = 'round';
  for (const dx of [-7, 5]) {
    c.beginPath(); c.moveTo(x + dx * s, y);
    c.bezierCurveTo(x + (dx - 6) * s, y - 12 * s, x + (dx + 7) * s, y - 20 * s, x + dx * s, y - 34 * s);
    c.stroke();
  }
}
function clockFace(c, x, y, r, hourAngle, minAngle, face, rim) {
  circ(c, x, y, r + 5, rim || '#5a3d22');
  circ(c, x, y, r, face || '#f7ecd2');
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    line(c, x + Math.sin(a) * (r - 7), y - Math.cos(a) * (r - 7),
         x + Math.sin(a) * (r - 2), y - Math.cos(a) * (r - 2), '#4a3826', i % 3 === 0 ? 3 : 1.6);
  }
  line(c, x, y, x + Math.sin(hourAngle) * r * 0.52, y - Math.cos(hourAngle) * r * 0.52, '#2c2117', 4.4);
  line(c, x, y, x + Math.sin(minAngle) * r * 0.8, y - Math.cos(minAngle) * r * 0.8, '#2c2117', 3);
  circ(c, x, y, 3.6, '#b9822e');
}
function gear(c, x, y, r, teeth, color, hole, rot) {
  c.save(); c.translate(x, y); c.rotate(rot || 0);
  c.fillStyle = color;
  for (let i = 0; i < teeth; i++) {
    c.save(); c.rotate(i * Math.PI * 2 / teeth);
    c.fillRect(-r * 0.13, -r * 1.18, r * 0.26, r * 0.34);
    c.restore();
  }
  c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(0, 0, r * 0.42, 0, Math.PI * 2); c.fillStyle = hole; c.fill();
  c.beginPath(); c.arc(0, 0, r * 0.16, 0, Math.PI * 2); c.fillStyle = color; c.fill();
  c.restore();
}
function vignette(c) {
  const g = c.createRadialGradient(W / 2, H / 2, H * 0.42, W / 2, H / 2, H * 0.95);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,5,0,0.30)');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
}

// ---------------------------------------------------------------- Room I
// Dawn Harbor Market. Differences: awning colour, a missing lantern, the
// boat's flag, oranges instead of apples, a dark lighthouse window, a
// missing gull, the cat's collar.
function drawHarbor(c, mirror) {
  grad(c, 0, 0, W, 330, [[0, '#2e4a7a'], [0.45, '#7a6a9a'], [0.75, '#e08a5a'], [1, '#f7c873']]);
  // sun + clouds
  glow(c, 596, 238, 130, 'rgba(255,205,110,0.55)');
  circ(c, 596, 238, 40, '#ffe3a1'); circ(c, 596, 238, 33, '#fff3cf');
  const cloud = (x, y, s, col) => {
    ell(c, x, y, 62 * s, 17 * s, col); ell(c, x - 36 * s, y + 6 * s, 40 * s, 13 * s, col);
    ell(c, x + 40 * s, y + 5 * s, 44 * s, 14 * s, col); ell(c, x + 4 * s, y - 12 * s, 38 * s, 15 * s, col);
  };
  cloud(140, 74, 1, 'rgba(255,214,190,0.85)');
  cloud(420, 52, 0.8, 'rgba(255,200,180,0.7)');
  cloud(660, 110, 0.9, 'rgba(255,190,170,0.75)');
  cloud(250, 140, 0.65, 'rgba(250,190,175,0.6)');
  // gulls
  const gull = (x, y, s) => {
    c.beginPath(); c.moveTo(x - 16 * s, y);
    c.quadraticCurveTo(x - 6 * s, y - 9 * s, x, y);
    c.quadraticCurveTo(x + 6 * s, y - 9 * s, x + 16 * s, y);
    c.strokeStyle = '#33415e'; c.lineWidth = 2.6 * s; c.lineCap = 'round'; c.stroke();
  };
  gull(180, 180, 1); gull(232, 204, 0.8); gull(96, 222, 0.9); gull(508, 150, 0.85);
  if (!mirror) gull(452, 196, 0.75);                       // DIFF: gull gone
  // distant headland + lighthouse
  poly(c, [[0, 318], [120, 268], [238, 300], [300, 330], [0, 330]], '#4a4a6e');
  poly(c, [[620, 330], [700, 292], [760, 318], [760, 330]], '#54547a');
  const lx = 688;
  poly(c, [[lx - 13, 300], [lx - 9, 222], [lx + 9, 222], [lx + 13, 300]], '#e8e0d0');
  poly(c, [[lx - 11.4, 272], [lx - 10.2, 248], [lx + 10.2, 248], [lx + 11.4, 272]], '#c0392b');
  rect(c, lx - 8, 206, 16, 16, mirror ? '#3a3f52' : '#ffd873');   // DIFF: lamp dark
  if (!mirror) glow(c, lx, 214, 42, 'rgba(255,216,115,0.5)');
  poly(c, [[lx - 12, 206], [lx, 190], [lx + 12, 206]], '#33415e');
  rect(c, lx - 4, 282, 8, 14, '#33415e');
  // sea
  grad(c, 0, 330, W, 96, [[0, '#e8a05e'], [0.25, '#7a7aa8'], [1, '#33507e']]);
  const r = rng(42);
  for (let i = 0; i < 90; i++) {
    const x = r() * W, y = 336 + r() * 84, len = 10 + r() * 34;
    const nearSun = Math.abs(x - 596) < 90;
    line(c, x, y, x + len, y, nearSun ? 'rgba(255,220,150,0.75)' : 'rgba(200,220,255,0.4)', 2);
  }
  // sailboat left
  const boat = (x, y, s, hull, sail, flag) => {
    shadow(c, x, y + 26 * s, 58 * s, 8 * s);
    line(c, x, y - 92 * s, x, y + 8 * s, '#4a3520', 4 * s);
    poly(c, [[x + 4 * s, y - 88 * s], [x + 4 * s, y - 6 * s], [x + 52 * s, y - 6 * s]], sail);
    poly(c, [[x - 4 * s, y - 78 * s], [x - 4 * s, y - 6 * s], [x - 40 * s, y - 6 * s]], '#f2e6cc');
    poly(c, [[x + 4 * s, y - 60 * s], [x + 4 * s, y - 30 * s], [x + 30 * s, y - 30 * s]], 'rgba(192,57,43,0.85)');
    if (flag) poly(c, [[x, y - 92 * s], [x + 26 * s, y - 86 * s], [x, y - 79 * s]], '#2e8f86');
    poly(c, [[x - 56 * s, y + 4 * s], [x + 58 * s, y + 4 * s], [x + 42 * s, y + 26 * s], [x - 38 * s, y + 26 * s]], hull);
    rect(c, x - 56 * s, y + 2 * s, 114 * s, 6 * s, '#f2e6cc');
    circ(c, x - 18 * s, y + 15 * s, 5 * s, '#f7ecd2'); circ(c, x + 2 * s, y + 15 * s, 5 * s, '#f7ecd2');
    circ(c, x + 22 * s, y + 15 * s, 5 * s, '#f7ecd2');
  };
  boat(150, 372, 1, '#7a3b2e', '#fdf6e0', true);
  boat(486, 388, 0.78, '#2e5a6e', '#f7ecd2', !mirror);     // DIFF: flag gone
  // pier
  planks(c, 0, 426, W, 134, '#8a6844', '#66492c', true);
  rect(c, 0, 426, W, 8, '#a37c50');
  for (const px of [40, 250, 520, 706]) { rect(c, px, 420, 16, 66, '#5f452a'); ell(c, px + 8, 420, 9, 5, '#7d5a36'); }
  // rope coil + buckets
  c.strokeStyle = '#c9a86a'; c.lineWidth = 5;
  for (const rad of [20, 14, 8]) { c.beginPath(); c.ellipse(66, 512, rad, rad * 0.45, 0, 0, Math.PI * 2); c.stroke(); }
  poly(c, [[668, 496], [700, 496], [694, 530], [674, 530]], '#5a7a8f');
  ell(c, 684, 496, 16, 5, '#8fb6c9');
  // market stall left — fish
  const stall = (x, awningA, awningB, sign, goods) => {
    rect(c, x, 330, 10, 150, '#5f452a'); rect(c, x + 196, 330, 10, 150, '#5f452a');
    planks(c, x - 6, 428, 218, 52, '#966f45', '#6e4f2c', false);
    rect(c, x - 10, 420, 226, 12, '#b0824f');
    goods(c, x);
    for (let i = 0; i < 8; i++) {
      poly(c, [[x - 16 + i * 29, 336], [x + 13 + i * 29, 336], [x + 6 + i * 29, 300], [x - 9 + i * 29, 300]],
        i % 2 ? awningA : awningB);
    }
    for (let i = 0; i < 8; i++) ell(c, x - 2 + i * 29, 338, 14.5, 8, i % 2 ? awningA : awningB);
    rect(c, x + 38, 348, 130, 30, '#3d2c1a');
    c.strokeStyle = '#c9a86a'; c.lineWidth = 2; c.strokeRect(x + 41, 351, 124, 24);
    text(c, sign, x + 103, 364, 19, '#f5d488');
  };
  stall(28, '#c0392b', '#f2e6cc', 'FRESH FISH', (c2, x) => {
    for (let i = 0; i < 4; i++) {
      const fx = x + 26 + i * 48, fy = 408;
      ell(c2, fx, fy, 21, 8, i % 2 ? '#8fb6c9' : '#a8c8d8');
      poly(c2, [[fx + 18, fy], [fx + 30, fy - 8], [fx + 30, fy + 8]], '#6e94a8');
      circ(c2, fx - 13, fy - 2, 2.6, '#223');
      c2.beginPath(); c2.arc(fx - 6, fy, 7, -1.1, 1.1); c2.strokeStyle = '#6e94a8'; c2.lineWidth = 2; c2.stroke();
    }
    ell(c2, x + 50, 392, 26, 7, '#d8e8f0'); ell(c2, x + 150, 392, 26, 7, '#d8e8f0');
  });
  // market stall right — fruit; DIFF: awning turns teal
  stall(520, mirror ? '#2e8f86' : '#e08a2e', '#f2e6cc', 'ORCHARD', (c2, x) => {
    const fruit = (fx, fy, col) => { circ(c2, fx, fy, 10, col); line(c2, fx, fy - 9, fx + 3, fy - 15, '#4a6b2e', 2.4); ell(c2, fx + 7, fy - 13, 6, 3, '#5a8f3e', -0.5); };
    for (let i = 0; i < 5; i++) fruit(x + 28 + i * 24, 406, mirror ? '#f08c1e' : '#c63b31'); // DIFF: oranges
    for (let i = 0; i < 4; i++) fruit(x + 40 + i * 24, 388, mirror ? '#f5a83e' : '#d84a3e');
    for (let i = 0; i < 4; i++) fruit(x + 140 + i * 22, 406, '#e8c84a');
    for (let i = 0; i < 3; i++) fruit(x + 150 + i * 22, 388, '#f2d86a');
  });
  // crates, barrels, cat between stalls
  crate(c, 268, 470, 74, 52, (c2, x, y, w) => {
    for (let i = 0; i < 4; i++) circ(c2, x + 14 + i * 16, y - 4, 9, '#e8c84a');
  });
  crate(c, 276, 424, 58, 46, null);
  barrel(c, 356, 448, 52, 74, [0.18, 0.82]);
  barrel(c, 416, 462, 44, 60, [0.2, 0.8]);
  cat(c, 305, 404, 0.92, '#e08a3e', '#b8641e', { collar: mirror ? null : '#c0392b' }); // DIFF: collar gone
  // string of lanterns across the pier
  c.beginPath(); c.moveTo(6, 252);
  c.quadraticCurveTo(380, 330, 754, 246);
  c.strokeStyle = 'rgba(40,28,16,0.8)'; c.lineWidth = 2.4; c.stroke();
  const lampAt = (t) => {
    const x = (1 - t) * (1 - t) * 6 + 2 * (1 - t) * t * 380 + t * t * 754;
    const y = (1 - t) * (1 - t) * 252 + 2 * (1 - t) * t * 330 + t * t * 246;
    return [x, y + 24];
  };
  const papers = ['#ffb84d', '#ff8a7a', '#ffd873', '#8fe3d8', '#ffb84d', '#ff9ec4', '#ffd873', '#ffb84d', '#8fe3d8'];
  for (let i = 0; i < 9; i++) {
    if (mirror && i === 4) continue;                       // DIFF: lantern gone
    const [x, y] = lampAt(0.06 + i * 0.11);
    lantern(c, x, y, 0.82, true, papers[i]);
  }
  vignette(c);
}

// ---------------------------------------------------------------- Room II
// The Clockmaker's Workshop. Differences: grandfather clock time, a gear's
// colour, lamp shade, a swapped book, the moon, missing steam, pendulum
// bob shape, a missing plant.
function drawWorkshop(c, mirror) {
  grad(c, 0, 0, W, H, [[0, '#3d2f24'], [1, '#2a1f16']]);
  bricks(c, 0, 0, W, 470, '#4a382a', 'rgba(0,0,0,0.28)');
  planks(c, 0, 470, W, 90, '#6e4f2c', '#4f3820', true);
  // rug
  ell(c, 380, 522, 240, 34, '#7a2e35'); ell(c, 380, 522, 205, 27, '#93393f');
  ell(c, 380, 522, 150, 19, '#7a2e35');
  c.strokeStyle = '#e8b64c'; c.lineWidth = 2;
  c.beginPath(); c.ellipse(380, 522, 178, 23, 0, 0, Math.PI * 2); c.stroke();
  // arched window with night sky
  const wx = 596, wy = 58, ww = 128, wh = 196;
  rr(c, wx - 8, wy - 8, ww + 16, wh + 16, 60); fill(c, '#5f452a');
  c.save(); rr(c, wx, wy, ww, wh, 54); c.clip();
  grad(c, wx, wy, ww, wh, [[0, '#16233f'], [1, '#2e4a7a']]);
  const r = rng(7);
  for (let i = 0; i < 46; i++) circ(c, wx + r() * ww, wy + r() * wh * 0.8, 1 + r() * 1.6, 'rgba(255,244,200,0.9)');
  if (mirror) {                                            // DIFF: moon replaced by a big star
    c.fillStyle = '#ffe9a8'; c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? 9 : 21;
      const px = wx + 88 + Math.cos(a) * rad, py = wy + 52 + Math.sin(a) * rad;
      i ? c.lineTo(px, py) : c.moveTo(px, py);
    }
    c.closePath(); c.fill();
  } else {
    glow(c, wx + 88, wy + 52, 52, 'rgba(255,240,190,0.4)');
    circ(c, wx + 88, wy + 52, 21, '#f7e8bc'); circ(c, wx + 80, wy + 46, 18, '#1d2c4a');
  }
  poly(c, [[wx, wy + wh], [wx + 40, wy + wh - 34], [wx + 84, wy + wh - 18], [wx + ww, wy + wh - 40], [wx + ww, wy + wh]], '#101a2c');
  c.restore();
  line(c, wx + ww / 2, wy, wx + ww / 2, wy + wh, '#5f452a', 6);
  line(c, wx, wy + 96, wx + ww, wy + 96, '#5f452a', 6);
  rect(c, wx - 14, wy + wh + 6, ww + 28, 10, '#6e4f2c');
  if (!mirror) plantPot(c, wx + 26, wy + wh - 26, 0.62, '#4a9a52', 7); // DIFF: plant gone
  // grandfather clock
  const gx = 52;
  shadow(c, gx + 46, 486, 56, 10);
  rr(c, gx, 66, 92, 420, 10); fill(c, '#5a3a20');
  rr(c, gx + 6, 72, 80, 408, 8); fill(c, '#6e4a28');
  poly(c, [[gx - 4, 78], [gx + 46, 34], [gx + 96, 78]], '#4a2f18');
  circ(c, gx + 46, 40, 7, '#e8b64c');
  clockFace(c, gx + 46, 128, 34, mirror ? 4.2 : 2.6, mirror ? 0.4 : 5.5, '#f7ecd2', '#3d2812'); // DIFF: time
  rr(c, gx + 16, 182, 60, 210, 26); fill(c, 'rgba(20,14,8,0.85)');
  c.strokeStyle = '#c9a86a'; c.lineWidth = 2.4; rr(c, gx + 16, 182, 60, 210, 26); c.stroke();
  line(c, gx + 46, 196, gx + 58, 336, '#c9a86a', 3.4);
  if (mirror) {                                            // DIFF: square bob
    rect(c, gx + 44, 322, 28, 28, '#e8b64c'); rect(c, gx + 49, 327, 18, 18, '#c98f2e');
  } else {
    circ(c, gx + 58, 336, 16, '#e8b64c'); circ(c, gx + 53, 331, 5, '#ffe9ad');
  }
  rect(c, gx + 12, 406, 68, 34, '#4a2f18');
  text(c, 'TEMPVS', gx + 46, 424, 13, '#c9a86a');
  // shelves of clocks
  const shelf = (y) => { rect(c, 176, y, 392, 10, '#5f452a'); rect(c, 176, y + 10, 392, 4, 'rgba(0,0,0,0.35)'); };
  shelf(168); shelf(292);
  clockFace(c, 222, 128, 30, 1.2, 3.8);                    // round wall clock
  // cuckoo clock
  poly(c, [[282, 104], [312, 66], [342, 104]], '#7a4a26');
  rect(c, 288, 104, 48, 58, '#8a5a30');
  clockFace(c, 312, 126, 17, 5.9, 0.2, '#fdf3da', '#5a3d22');
  line(c, 300, 162, 296, 196, '#c9a86a', 2); circ(c, 296, 202, 6, '#8a6a3a');
  line(c, 324, 162, 328, 190, '#c9a86a', 2); circ(c, 328, 196, 6, '#8a6a3a');
  // dome clock + small clocks
  rr(c, 368, 96, 58, 72, 26); fill(c, 'rgba(180,220,235,0.20)');
  clockFace(c, 397, 130, 24, 3.4, 1.1, '#f2e2c4', '#b9822e');
  rect(c, 362, 164, 70, 7, '#5a3d22');
  clockFace(c, 472, 132, 26, 0.6, 4.4, '#e8dcc0', '#33415e');
  clockFace(c, 532, 138, 20, 4.9, 2.2, '#f7ecd2', '#7a2e35');
  // second shelf: books (one swapped), jars of gears, hourglass
  bookRow(c, 186, 292, 9, 31, mirror ? 4 : -1, '#e8e3d5'); // DIFF: pale book
  gear(c, 356, 262, 24, 10, mirror ? '#4fd1c5' : '#c98f2e', '#3d2c1a', 0.4); // DIFF: teal gear
  gear(c, 398, 272, 16, 8, '#9a9aa4', '#3d2c1a', 1.1);
  gear(c, 332, 278, 13, 8, '#b87333', '#3d2c1a', 0.2);
  // hourglass
  rect(c, 440, 228, 34, 7, '#5a3d22'); rect(c, 440, 285, 34, 7, '#5a3d22');
  poly(c, [[446, 235], [468, 235], [460, 260], [454, 260]], 'rgba(200,230,240,0.5)');
  poly(c, [[454, 260], [460, 260], [468, 285], [446, 285]], 'rgba(200,230,240,0.5)');
  poly(c, [[449, 285], [465, 285], [457, 268]], '#e8c84a');
  // alarm clock
  circ(c, 516, 258, 27, '#a63d40'); clockFace(c, 516, 258, 21, 2.9, 0.9, '#fdf3da', '#a63d40');
  circ(c, 496, 232, 9, '#c9c9d4'); circ(c, 536, 232, 9, '#c9c9d4');
  line(c, 504, 282, 498, 294, '#888', 4); line(c, 528, 282, 534, 294, '#888', 4);
  // blueprint pinned on wall
  c.save(); c.translate(250, 356); c.rotate(-0.03);
  rect(c, -62, -44, 124, 88, '#2e4a6e');
  c.strokeStyle = 'rgba(220,240,255,0.85)'; c.lineWidth = 1.8;
  c.beginPath(); c.arc(-24, 0, 26, 0, Math.PI * 2); c.stroke();
  c.beginPath(); c.arc(-24, 0, 15, 0, Math.PI * 2); c.stroke();
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    line(c, -24 + Math.cos(a) * 26, Math.sin(a) * 26, -24 + Math.cos(a) * 33, Math.sin(a) * 33, 'rgba(220,240,255,0.85)', 3);
  }
  for (let i = 0; i < 4; i++) line(c, 16, -26 + i * 16, 52, -26 + i * 16, 'rgba(220,240,255,0.6)', 2);
  circ(c, -58, -40, 4, '#e8b64c'); circ(c, 58, -40, 4, '#e8b64c');
  c.restore();
  // workbench
  shadow(c, 400, 494, 250, 14);
  planks(c, 168, 404, 464, 20, '#8a5f36', '#66492c', false);
  rect(c, 182, 424, 18, 66, '#5f452a'); rect(c, 600, 424, 18, 66, '#5f452a');
  rect(c, 182, 452, 436, 12, '#4f3820');
  // open clock case + tools on bench
  circ(c, 300, 392, 30, '#6e4a28'); clockFace(c, 300, 392, 24, 1.8, 5.9, '#f7ecd2', '#4a2f18');
  gear(c, 368, 398, 15, 9, '#c98f2e', '#5a4028', 0.7);
  gear(c, 402, 402, 10, 8, '#9a9aa4', '#5a4028', 0.1);
  line(c, 436, 398, 478, 390, '#c9c9d4', 4); rect(c, 472, 384, 22, 11, '#a63d40');
  line(c, 440, 410, 484, 408, '#c9c9d4', 3.4); rect(c, 478, 402, 20, 11, '#2e6f6a');
  // mug with steam
  rr(c, 516, 378, 30, 26, 5); fill(c, '#31588f');
  c.beginPath(); c.arc(550, 391, 9, -1.2, 1.2); c.strokeStyle = '#31588f'; c.lineWidth = 5; c.stroke();
  ell(c, 531, 379, 14, 4, '#4a2c18');
  if (!mirror) steam(c, 531, 372, 0.9);                    // DIFF: no steam
  // desk lamp; DIFF: shade colour
  line(c, 596, 404, 566, 336, '#33415e', 7);
  line(c, 566, 336, 528, 316, '#33415e', 7);
  circ(c, 566, 336, 8, '#22304a'); ell(c, 596, 406, 24, 7, '#22304a');
  poly(c, [[500, 330], [556, 306], [568, 330], [512, 352]], mirror ? '#7a4a8f' : '#2e8f6a');
  glow(c, 528, 344, 86, 'rgba(255,220,140,0.30)');
  circ(c, 530, 338, 8, '#ffe9ad');
  // sleeping cat on a cushion under bench
  ell(c, 268, 492, 66, 15, '#6b4a8f'); ell(c, 268, 487, 60, 13, '#7d5aa8');
  cat(c, 268, 472, 0.95, '#8a8f9a', '#5f646e', { sleeping: true });
  text(c, 'z', 228, 440, 20, 'rgba(220,230,255,0.8)', 'center', 'italic bold ');
  text(c, 'z', 214, 420, 15, 'rgba(220,230,255,0.6)', 'center', 'italic bold ');
  // stool + toolbox
  ell(c, 664, 452, 40, 12, '#8a5f36');
  line(c, 640, 458, 632, 496, '#5f452a', 7); line(c, 688, 458, 696, 496, '#5f452a', 7);
  rr(c, 628, 498, 84, 36, 6); fill(c, '#a63d40');
  rect(c, 628, 510, 84, 5, '#7a2a2e');
  c.beginPath(); c.arc(670, 498, 20, Math.PI, 0); c.strokeStyle = '#5a3d22'; c.lineWidth = 6; c.stroke();
  rect(c, 660, 522, 20, 10, '#e8b64c');
  vignette(c);
}
