// Lantern Atlas — four hand-drawn vector postcards. Each scene is drawn twice;
// variant 1 flips the listed differences. Coordinates live in a 560x400 space.
'use strict';

// ---------- Postcard 1: Alpine Express ----------
function drawAlpine(c, v) {
  c.fillStyle = grad(c, 0, 250, [[0, '#6fb7e8'], [.6, '#bfe6f7'], [1, '#eaf7ff']]);
  c.fillRect(0, 0, W, 252);
  glow(c, 486, 62, 62, 'rgba(255,230,150,.75)');
  circ(c, 486, 62, v ? 23 : 32, '#fff3c4'); circ(c, 486, 62, v ? 17 : 24, '#ffd23e'); // diff: sun shrank
  cloud(c, 104, 52, 1, 'rgba(255,255,255,.95)'); cloud(c, 316, 38, .72, 'rgba(255,255,255,.9)');
  if (!v) cloud(c, 208, 88, .58, 'rgba(255,255,255,.85)'); // diff: cloud gone
  bird(c, 140, 108, .95, '#2c5a7a'); bird(c, 182, 124, .75, '#2c5a7a');
  if (v) bird(c, 386, 96, .85, '#2c5a7a'); // diff: extra bird
  // mountain range with snow caps
  const peaks = [[-30, 252, 120, 92], [110, 252, 262, 66], [270, 252, 402, 108], [390, 252, 520, 84], [490, 252, 600, 130]];
  peaks.forEach((p, i) => {
    tri(c, p[0], p[1], p[2], p[3], p[2] + (p[2] - p[0]), p[1], ['#7d97b5', '#6886a8', '#7d97b5', '#6886a8', '#7d97b5'][i]);
    const cap = (i === 1 && v) ? 15 : 30; // diff: snow cap shrank
    tri(c, p[2] - cap, p[3] + cap * 1.06, p[2], p[3], p[2] + cap, p[3] + cap * 1.06, '#ffffff');
    tri(c, p[2] - cap * .45, p[3] + cap * 1.3, p[2], p[3] + cap * .72, p[2] + cap * .5, p[3] + cap * 1.35, '#e8f2fb');
  });
  c.fillStyle = '#5e9e62'; c.fillRect(0, 246, W, 62);
  c.fillStyle = '#6fb573'; c.beginPath(); c.ellipse(120, 262, 220, 30, 0, 0, 7); c.fill();
  c.beginPath(); c.ellipse(470, 270, 200, 28, 0, 0, 7); c.fill();
  pine(c, 36, 292, .95, '#2e6b46'); pine(c, 74, 300, .75, '#357a50'); pine(c, 516, 294, 1, '#2e6b46');
  pine(c, 478, 302, .72, '#357a50'); pine(c, 300, 288, .62, '#357a50');
  // chalet
  c.fillStyle = '#f2dfbc'; c.fillRect(128, 196, 128, 92);
  c.fillStyle = '#c9a876'; for (let y = 210; y < 288; y += 16) c.fillRect(128, y, 128, 3);
  tri(c, 112, 200, 192, 148, 272, 200, '#8a4b2a');
  tri(c, 126, 196, 192, 156, 258, 196, '#a35a34');
  c.fillStyle = '#9a8a7a'; c.fillRect(228, 150, 16, 34);
  if (!v) { // diff: chimney smoke gone
    ell(c, 238, 140, 10, 7, 'rgba(255,255,255,.85)'); ell(c, 246, 126, 13, 9, 'rgba(255,255,255,.65)');
    ell(c, 258, 110, 16, 11, 'rgba(255,255,255,.45)');
  }
  windowBox(c, 142, 216, 26, 30, v ? '#37474f' : '#ffe9a8'); // diff: window dark
  windowBox(c, 216, 216, 26, 30, '#ffe9a8');
  flower(c, 150, 252, '#e2543e'); flower(c, 162, 254, '#f28bb4'); flower(c, 226, 252, '#f28bb4'); flower(c, 238, 254, '#e2543e');
  c.fillStyle = v ? '#2e7d6b' : '#b5523c'; rr(c, 180, 238, 26, 50, 12); c.fill(); // diff: door color
  circ(c, 199, 264, 3, '#ffd98a');
  lantern(c, 116, 232, '#f2b13e', true); lantern(c, 270, 232, '#e2543e', true);
  // signpost
  line(c, 344, 300, 344, 238, '#6b4423', 6);
  c.fillStyle = '#a9743f';
  if (v) { rr(c, 300, 240, 48, 15, 4); c.fill(); tri(c, 300, 240, 300, 255, 288, 247, '#a9743f'); } // diff: sign flipped
  else { rr(c, 344, 240, 48, 15, 4); c.fill(); tri(c, 392, 240, 392, 255, 404, 247, '#a9743f'); }
  c.fillStyle = '#fff6e0'; c.font = 'bold 11px Trebuchet MS'; c.fillText('PEAK', v ? 308 : 352, 252);
  // railway + train
  c.fillStyle = '#8a7a68'; c.fillRect(0, 316, W, 84);
  c.fillStyle = '#6e5f4f'; c.fillRect(0, 330, W, 46);
  for (let x = 6; x < W; x += 30) { c.fillStyle = '#5a4632'; c.fillRect(x, 352, 18, 8); }
  line(c, 0, 350, W, 350, '#cfd8e2', 4); line(c, 0, 364, W, 364, '#cfd8e2', 4);
  // carriages
  [[52, '#c2543e'], [196, '#3a7ca5']].forEach(car => {
    c.fillStyle = car[1]; rr(c, car[0], 296, 128, 52, 9); c.fill();
    c.fillStyle = 'rgba(0,0,0,.22)'; rr(c, car[0], 296, 128, 13, 6); c.fill();
    for (let i = 0; i < 4; i++) windowBox(c, car[0] + 12 + i * 30, 312, 20, 22, '#ffe9c9');
    circ(c, car[0] + 26, 354, 13, '#333a44'); circ(c, car[0] + 102, 354, 13, '#333a44');
    circ(c, car[0] + 26, 354, 5, '#aebac8'); circ(c, car[0] + 102, 354, 5, '#aebac8');
  });
  // locomotive
  c.fillStyle = '#2e6b5e'; rr(c, 340, 302, 108, 44, 8); c.fill();
  c.fillStyle = '#245548'; rr(c, 420, 268, 58, 80, 8); c.fill();
  windowBox(c, 434, 282, 30, 28, '#cfeeff');
  c.fillStyle = '#333a44'; c.fillRect(352, 272, 20, 34); rr(c, 346, 262, 32, 13, 5); c.fill();
  ell(c, 362, 248, 13, 10, 'rgba(255,255,255,.9)'); ell(c, 348, 232, 17, 12, 'rgba(255,255,255,.7)');
  if (!v) ell(c, 328, 214, 21, 14, 'rgba(255,255,255,.5)'); // diff: steam puff gone
  circ(c, 452, 332, 9, v ? '#8a93a8' : '#ffe97a'); // diff: headlamp out
  if (!v) glow(c, 452, 332, 30, 'rgba(255,233,122,.55)');
  tri(c, 478, 348, 512, 356, 478, 364, '#c2543e');
  circ(c, 368, 354, 15, '#333a44'); circ(c, 428, 354, 15, '#333a44');
  circ(c, 368, 354, 6, '#aebac8'); circ(c, 428, 354, 6, '#aebac8');
  line(c, 368, 354, 428, 354, '#e2543e', 5);
  if (!v) { line(c, 449, 268, 449, 238, '#5a3a1a', 3); tri(c, 449, 238, 473, 245, 449, 252, '#e2543e'); } // diff: flag gone
  // signal
  line(c, 524, 330, 524, 262, '#37474f', 6);
  c.fillStyle = '#26313c'; rr(c, 512, 238, 24, 42, 7); c.fill();
  circ(c, 524, 250, 7, v ? '#5a2d2d' : '#ff5a5a'); circ(c, 524, 268, 7, v ? '#4ee08a' : '#274a33'); // diff: signal changed
  flower(c, 24, 388, '#f28bb4'); flower(c, 48, 392, '#fff'); flower(c, 300, 390, '#f2b13e'); flower(c, 534, 390, '#b48ae0');
}
const ALPINE_DIFFS = [
  { x: 486, y: 62, r: 40, label: 'The sun shrank' },
  { x: 208, y: 88, r: 40, label: 'A cloud vanished' },
  { x: 386, y: 96, r: 28, label: 'An extra bird' },
  { x: 262, y: 82, r: 36, label: 'The snow cap shrank' },
  { x: 155, y: 231, r: 28, label: 'A chalet window went dark' },
  { x: 193, y: 262, r: 28, label: 'The door turned teal' },
  { x: 246, y: 126, r: 36, label: 'The chimney smoke cleared' },
  { x: 346, y: 240, r: 38, label: 'The signpost flipped' },
  { x: 328, y: 214, r: 34, label: 'A steam puff vanished' },
  { x: 458, y: 252, r: 30, label: 'The engine lost its flag' },
  { x: 524, y: 259, r: 28, label: 'The signal turned green' }];

// ---------- Postcard 2: Desert Oasis Dusk ----------
function palm(c, x, y, s, coconuts) {
  c.strokeStyle = '#7a5a38'; c.lineWidth = 9 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 8 * s, y - 52 * s, x + 22 * s, y - 96 * s); c.stroke();
  const tx = x + 22 * s, ty = y - 96 * s;
  c.strokeStyle = '#2e8a5e'; c.lineWidth = 5 * s;
  [[-52, -26], [-34, -40], [0, -46], [36, -38], [54, -18], [-56, 2], [58, 6]].forEach(d => {
    c.beginPath(); c.moveTo(tx, ty);
    c.quadraticCurveTo(tx + d[0] * s * .6, ty + d[1] * s, tx + d[0] * s, ty + d[1] * s + 26 * s); c.stroke();
  });
  for (let i = 0; i < coconuts; i++) circ(c, tx - 8 + i * 9, ty + 8, 5.5 * s, '#8a5a2e');
}
function drawOasis(c, v) {
  c.fillStyle = grad(c, 0, 260, [[0, '#3a2a63'], [.45, '#a34a6b'], [.78, '#e8835a'], [1, '#f7c873']]);
  c.fillRect(0, 0, W, 262);
  const stars = [[36, 34], [110, 22], [196, 44], [300, 26], [404, 40], [516, 26], [70, 78], [470, 84]];
  stars.forEach((s, i) => { if (v && i === 5) return; star(c, s[0], s[1], 5, 'rgba(255,248,220,.9)'); }); // diff: star gone
  glow(c, 282, 196, 96, 'rgba(255,190,100,.6)');
  circ(c, 282, 202, v ? 40 : 50, '#ffdf9e'); circ(c, 282, 202, v ? 33 : 42, '#ffb35c'); // diff: sun shrank
  cloud(c, 104, 92, .8, 'rgba(255,190,170,.75)'); cloud(c, 452, 110, .7, 'rgba(255,190,170,.7)');
  bird(c, 150, 140, .9, '#3a2440'); if (v) bird(c, 398, 146, .8, '#3a2440'); // diff: extra bird
  // dunes
  c.fillStyle = '#e8a75e'; c.beginPath(); c.moveTo(0, 262);
  c.quadraticCurveTo(140, 196, 300, 246); c.quadraticCurveTo(440, 288, 560, 232);
  c.lineTo(560, 400); c.lineTo(0, 400); c.closePath(); c.fill();
  c.fillStyle = '#f2bc76'; c.beginPath(); c.moveTo(0, 316);
  c.quadraticCurveTo(180, 262, 360, 306); c.quadraticCurveTo(480, 336, 560, 308);
  c.lineTo(560, 400); c.lineTo(0, 400); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(180,110,50,.45)'; c.lineWidth = 2.4;
  [[30, 340, 150], [380, 352, 520], [90, 376, 240]].forEach(d => {
    c.beginPath(); c.moveTo(d[0], d[1]); c.quadraticCurveTo((d[0] + d[2]) / 2, d[1] - 12, d[2], d[1]); c.stroke();
  });
  palm(c, 66, 322, 1.05, v ? 2 : 4); // diff: coconuts missing
  palm(c, 462, 330, .9, 3); palm(c, 512, 342, .68, 3);
  // oasis pond
  ell(c, 150, 360, 104, 26, '#3a9db5'); ell(c, 150, 356, 92, 20, '#54c2d8');
  ell(c, 118, 352, 40, 7, 'rgba(255,240,200,.65)'); ell(c, 196, 364, 30, 5, 'rgba(255,240,200,.5)');
  c.strokeStyle = '#2e8a5e'; c.lineWidth = 3.4;
  [52, 64, 238, 250].forEach(x => {
    c.beginPath(); c.moveTo(x, 356); c.quadraticCurveTo(x - 4, 330, x - 9, 316); c.stroke();
    c.beginPath(); c.moveTo(x + 6, 358); c.quadraticCurveTo(x + 9, 334, x + 15, 322); c.stroke();
  });
  // tent
  tri(c, 300, 330, 372, 238, 444, 330, '#f2e2c4');
  tri(c, 330, 330, 372, 262, 414, 330, v ? '#3a7ca5' : '#c2543e'); // diff: tent stripe color
  tri(c, 352, 330, 372, 288, 392, 330, '#4a2c3a');
  line(c, 372, 238, 372, 212, '#6b4423', 4);
  if (!v) tri(c, 372, 212, 398, 219, 372, 227, '#f2b13e'); // diff: tent flag gone
  line(c, 300, 330, 272, 348, '#8a6a44', 2.4); line(c, 444, 330, 472, 348, '#8a6a44', 2.4);
  lantern(c, 318, 316, '#e2543e', true); lantern(c, 428, 316, v ? '#3ec6e2' : '#f2b13e', true); // diff: lantern color
  // camel
  const cx = 120, cy = 292;
  ell(c, cx, cy, 42, 20, '#d9a05e');
  ell(c, cx - 14, cy - 20, 15, 13, '#d9a05e'); ell(c, cx + 16, cy - 20, 15, 13, '#d9a05e');
  c.fillStyle = v ? '#3a9db5' : '#b5526b'; rr(c, cx - 16, cy - 34, 34, 18, 6); c.fill(); // diff: saddle blanket color
  c.strokeStyle = '#d9a05e'; c.lineWidth = 11; c.lineCap = 'round';
  c.beginPath(); c.moveTo(cx + 36, cy - 8); c.quadraticCurveTo(cx + 54, cy - 30, cx + 58, cy - 46); c.stroke();
  ell(c, cx + 66, cy - 48, 14, 8, '#d9a05e');
  tri(c, cx + 54, cy - 54, cx + 58, cy - 64, cx + 63, cy - 54, '#d9a05e');
  circ(c, cx + 68, cy - 50, 2.2, '#33241a');
  c.lineWidth = 8;
  [[-30, 14], [-16, 16], [22, 16], [34, 14]].forEach(l => line(c, cx + l[0], cy + 12, cx + l[0] + 2, cy + 44, '#c98f4e', 8));
  line(c, cx - 42, cy - 6, cx - 50, cy + 20, '#c98f4e', 5);
  // jars, cactus, crates
  [[478, 366], [504, 372]].forEach((j, i) => {
    if (v && i === 1) return; // diff: jar gone
    ell(c, j[0], j[1], 13, 16, '#b5523c'); c.fillStyle = '#8a3b28'; c.fillRect(j[0] - 7, j[1] - 20, 14, 7);
    line(c, j[0] - 12, j[1] - 2, j[0] + 12, j[1] - 2, '#f2c48a', 3);
  });
  c.strokeStyle = '#2e8a5e'; c.lineWidth = 15; c.lineCap = 'round';
  line(c, 34, 384, 34, 330, '#2e8a5e', 15);
  c.beginPath(); c.moveTo(34, 352); c.quadraticCurveTo(14, 352, 14, 330); c.stroke();
  c.beginPath(); c.moveTo(34, 342); c.quadraticCurveTo(54, 342, 54, 322); c.stroke();
  if (v) flower(c, 34, 318, '#f28bb4'); // diff: cactus flower appeared
  c.fillStyle = '#a9743f'; c.fillRect(238, 352, 34, 28); c.strokeStyle = '#7a4b24'; c.lineWidth = 2.4;
  c.strokeRect(238, 352, 34, 28); line(c, 238, 352, 272, 380, '#7a4b24', 2.4); line(c, 272, 352, 238, 380, '#7a4b24', 2.4);
  circ(c, 246, 348, 7, '#e8835a'); circ(c, 260, 346, 7, '#f2b13e'); circ(c, 253, 340, 7, '#e2543e');
}
const OASIS_DIFFS = [
  { x: 516, y: 26, r: 24, label: 'A star went out' },
  { x: 282, y: 202, r: 56, label: 'The sun shrank' },
  { x: 398, y: 146, r: 28, label: 'An extra bird' },
  { x: 96, y: 232, r: 34, label: 'Coconuts went missing' },
  { x: 372, y: 300, r: 40, label: 'The tent stripe turned blue' },
  { x: 384, y: 219, r: 26, label: 'The tent flag vanished' },
  { x: 428, y: 316, r: 28, label: 'A lantern turned blue' },
  { x: 121, y: 267, r: 30, label: 'The saddle blanket changed color' },
  { x: 504, y: 368, r: 28, label: 'A clay jar vanished' },
  { x: 34, y: 322, r: 28, label: 'The cactus bloomed' }];

// ---------- Postcard 3: Coral Reef ----------
function fish(c, x, y, s, col, dir) {
  ell(c, x, y, 16 * s, 9 * s, col);
  tri(c, x - dir * 14 * s, y, x - dir * 26 * s, y - 9 * s, x - dir * 26 * s, y + 9 * s, col);
  circ(c, x + dir * 9 * s, y - 2 * s, 2.2 * s, '#12303e');
  c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 3 * s;
  c.beginPath(); c.arc(x + dir * 2 * s, y, 7 * s, -1.1, 1.1); c.stroke();
}
function coralBranch(c, x, y, s, col) {
  c.strokeStyle = col; c.lineCap = 'round';
  [[0, 0, -6, -44], [0, -18, -26, -40], [0, -24, 22, -48], [-14, -32, -34, -52], [12, -36, 30, -62]]
    .forEach(b => line(c, x + b[0] * s, y + b[1] * s, x + b[2] * s, y + b[3] * s, col, 9 * s));
  [[-6, -46], [-26, -42], [22, -50], [-34, -54], [30, -64]].forEach(t => circ(c, x + t[0] * s, y + t[1] * s, 6 * s, col));
}
function drawReef(c, v) {
  c.fillStyle = grad(c, 0, 400, [[0, '#2a9db8'], [.5, '#177a9e'], [1, '#0c4a6e']]);
  c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(220,250,255,.16)';
  [[70, 150], [210, 300], [380, 470]].forEach(r => {
    c.beginPath(); c.moveTo(r[0], 0); c.lineTo(r[0] + 44, 0); c.lineTo(r[1], 400); c.lineTo(r[1] - 70, 400);
    c.closePath(); c.fill();
  });
  c.strokeStyle = 'rgba(255,255,255,.65)'; c.lineWidth = 3;
  for (let i = 0; i < 7; i++) { c.beginPath(); c.arc(40 + i * 82, 14, 30, 3.4, 5.9); c.stroke(); }
  // distant rock + seaweed
  ell(c, 70, 356, 120, 62, '#14586e'); ell(c, 510, 362, 110, 58, '#14586e');
  c.strokeStyle = '#1e8a62'; c.lineCap = 'round';
  [30, 48, 66, 492, 512, 532].forEach((x, i) => {
    c.lineWidth = 7;
    c.beginPath(); c.moveTo(x, 392);
    c.bezierCurveTo(x - 12, 340, x + 14, 310, x + (i % 2 ? 8 : -8), 262 - (i % 3) * 16); c.stroke();
  });
  // fish school
  fish(c, 120, 84, 1, '#ffb35c', 1); fish(c, 176, 62, .8, '#f28bb4', 1); fish(c, 92, 128, .75, '#ffd23e', 1);
  fish(c, 430, 76, .95, '#3ec6e2', -1); fish(c, 486, 112, .75, '#b48ae0', -1);
  if (v) fish(c, 262, 92, .85, '#7ee08a', 1); // diff: extra fish
  // jellyfish
  if (!v) { // diff: jellyfish gone
    ell(c, 336, 128, 24, 18, 'rgba(242,139,180,.85)');
    ell(c, 336, 122, 15, 11, 'rgba(255,200,225,.9)');
    c.strokeStyle = 'rgba(242,139,180,.8)'; c.lineWidth = 3.4;
    [-16, -6, 4, 14].forEach(dx => {
      c.beginPath(); c.moveTo(336 + dx, 142);
      c.bezierCurveTo(336 + dx - 7, 162, 336 + dx + 7, 178, 336 + dx, 198); c.stroke();
    });
  }
  // turtle
  const tx = 196, ty = 196;
  ell(c, tx - 52, ty + 16, 20, 9, '#3e9d6b'); ell(c, tx + 44, ty + 20, 20, 9, '#3e9d6b');
  ell(c, tx, ty, 56, 36, '#2e7d5e'); ell(c, tx, ty - 4, 46, 29, '#4db383');
  [[-24, -14], [4, -20], [26, -8], [-8, 6], [18, 12]].forEach((s, i) => {
    if (v && i === 1) return; // diff: shell spot gone
    ell(c, tx + s[0], ty + s[1], 11, 8, '#2e7d5e');
  });
  circ(c, tx + 64, ty - 8, 14, '#5ec48f'); circ(c, tx + 69, ty - 11, 2.6, '#12303e');
  c.strokeStyle = '#2e7d5e'; c.lineWidth = 2.4;
  c.beginPath(); c.arc(tx + 68, ty - 2, 6, .3, 2.2); c.stroke();
  // bubbles
  const bubbles = [[286, 168, 7], [300, 140, 5], [292, 112, 4], [452, 210, 6], [466, 182, 4]];
  bubbles.forEach(b => {
    c.strokeStyle = 'rgba(230,250,255,.9)'; c.lineWidth = 2;
    c.beginPath(); c.arc(b[0], b[1], b[2], 0, 7); c.stroke();
    circ(c, b[0] - b[2] * .35, b[1] - b[2] * .35, 1.6, 'rgba(255,255,255,.95)');
  });
  if (v) { c.strokeStyle = 'rgba(230,250,255,.9)'; c.lineWidth = 2.4;
    c.beginPath(); c.arc(316, 84, 9, 0, 7); c.stroke(); } // diff: extra bubble
  // sand + treasure chest
  c.fillStyle = '#e8d29a'; c.beginPath(); c.moveTo(0, 400); c.lineTo(0, 356);
  c.quadraticCurveTo(200, 332, 380, 354); c.quadraticCurveTo(490, 368, 560, 352);
  c.lineTo(560, 400); c.closePath(); c.fill();
  c.fillStyle = '#8a5a2e'; rr(c, 376, 318, 92, 48, 7); c.fill();
  c.fillStyle = '#a9743f'; c.beginPath(); c.arc(422, 320, 46, Math.PI, 0); c.fill();
  c.fillStyle = '#6e4520'; c.fillRect(376, 332, 92, 7);
  [392, 422, 452].forEach(x => { c.fillStyle = '#5a5a66'; c.fillRect(x - 4, 284, 8, 82); });
  circ(c, 422, 340, 10, '#ffd23e'); circ(c, 422, 340, 4.5, '#8a5a12');
  circ(c, 398, 306, 7, '#ffd23e'); circ(c, 446, 302, 7, '#ffd23e');
  star(c, 410, 296, 9, v ? '#3ec6e2' : '#e2543e'); // diff: gem color
  star(c, 438, 292, 8, '#7ee08a');
  // octopus
  const ox = 108, oy = 318;
  ell(c, ox, oy - 22, 30, 26, '#b48ae0');
  c.strokeStyle = '#b48ae0'; c.lineWidth = 10; c.lineCap = 'round';
  [-26, -10, 8, 24].forEach((dx, i) => {
    c.beginPath(); c.moveTo(ox + dx, oy);
    c.quadraticCurveTo(ox + dx + (i % 2 ? 14 : -14), oy + 22, ox + dx + (i % 2 ? 24 : -24), oy + 16); c.stroke();
  });
  circ(c, ox - 11, oy - 26, 4.4, '#241a3a'); circ(c, ox + 11, oy - 26, 4.4, '#241a3a');
  circ(c, ox - 20, oy - 14, 6, 'rgba(242,139,180,.75)'); circ(c, ox + 20, oy - 14, 6, 'rgba(242,139,180,.75)');
  if (v) { // diff: octopus wears a hat
    c.fillStyle = '#37474f'; c.fillRect(ox - 22, oy - 50, 44, 7); c.fillRect(ox - 14, oy - 72, 28, 23);
    c.fillStyle = '#e2543e'; c.fillRect(ox - 14, oy - 56, 28, 6);
  }
  // corals + starfish + shells
  coralBranch(c, 252, 384, 1, v ? '#f28c3c' : '#f28bb4'); // diff: coral color
  coralBranch(c, 316, 392, .72, '#b48ae0');
  coralBranch(c, 36, 396, .8, '#e2543e');
  star(c, 176, 372, 17, v ? '#3ec6e2' : '#f28c3c'); // diff: starfish color
  circ(c, 176, 372, 3.4, 'rgba(255,255,255,.8)');
  ell(c, 500, 378, 16, 10, '#f6d8e8'); ell(c, 528, 388, 12, 8, '#ffe9c9');
  c.strokeStyle = 'rgba(160,110,140,.6)'; c.lineWidth = 2;
  [490, 500, 510].forEach(x => line(c, x, 370, x, 386, 'rgba(160,110,140,.6)', 2));
  if (!v) { ell(c, 62, 262, 13, 9, '#5ec46b'); circ(c, 56, 254, 4.4, '#5ec46b'); circ(c, 68, 254, 4.4, '#5ec46b');
    circ(c, 56, 254, 1.8, '#12303e'); circ(c, 68, 254, 1.8, '#12303e'); } // diff: crab-frog gone (reef frogfish)
  lantern(c, 524, 300, '#f2b13e', true);
}
const REEF_DIFFS = [
  { x: 262, y: 92, r: 34, label: 'An extra fish joined the school' },
  { x: 336, y: 150, r: 44, label: 'The jellyfish drifted away' },
  { x: 200, y: 172, r: 32, label: 'A shell spot vanished' },
  { x: 316, y: 84, r: 24, label: 'An extra bubble' },
  { x: 410, y: 296, r: 26, label: 'A gem turned blue' },
  { x: 108, y: 262, r: 34, label: 'The octopus found a hat' },
  { x: 252, y: 348, r: 42, label: 'The coral turned orange' },
  { x: 176, y: 372, r: 28, label: 'The starfish turned blue' },
  { x: 62, y: 260, r: 26, label: 'The frogfish hopped off' }];

// ---------- Postcard 4: Winter Observatory ----------
function drawObservatory(c, v) {
  c.fillStyle = grad(c, 0, 290, [[0, '#0d1730'], [.55, '#1d2c52'], [1, '#33507e']]);
  c.fillRect(0, 0, W, 292);
  // aurora ribbons
  const aurora = v ? ['rgba(242,139,180,.34)', 'rgba(180,138,224,.3)'] : ['rgba(94,230,170,.34)', 'rgba(62,198,226,.3)']; // diff: aurora color
  aurora.forEach((col, i) => {
    c.fillStyle = col; c.beginPath();
    c.moveTo(-10, 66 + i * 34);
    c.bezierCurveTo(140, 10 + i * 30, 300, 108 + i * 26, 570, 34 + i * 34);
    c.lineTo(570, 78 + i * 34);
    c.bezierCurveTo(300, 150 + i * 26, 140, 56 + i * 30, -10, 108 + i * 34);
    c.closePath(); c.fill();
  });
  const stars = [[30, 40], [96, 120], [168, 34], [250, 84], [356, 30], [438, 118], [524, 150], [140, 168], [60, 200]];
  stars.forEach((s, i) => { if (v && i === 4) return; star(c, s[0], s[1], 5, '#fff8dc'); }); // diff: star gone
  glow(c, 492, 62, 52, 'rgba(240,240,210,.5)');
  circ(c, 492, 62, 28, '#f6efce'); circ(c, v ? 476 : 481, 54, 24, '#16264a'); // diff: moon phase
  // snowy hills
  c.fillStyle = '#dfeaf6'; c.beginPath(); c.moveTo(0, 292);
  c.quadraticCurveTo(150, 252, 320, 284); c.quadraticCurveTo(460, 308, 560, 278);
  c.lineTo(560, 400); c.lineTo(0, 400); c.closePath(); c.fill();
  c.fillStyle = '#eef5fc'; c.beginPath(); c.moveTo(0, 340);
  c.quadraticCurveTo(200, 306, 400, 334); c.quadraticCurveTo(500, 348, 560, 332);
  c.lineTo(560, 400); c.lineTo(0, 400); c.closePath(); c.fill();
  ell(c, 120, 382, 90, 10, 'rgba(170,200,230,.5)'); ell(c, 430, 388, 110, 9, 'rgba(170,200,230,.45)');
  // observatory
  c.fillStyle = '#8a93a8'; c.fillRect(196, 232, 128, 88);
  c.fillStyle = '#767f96'; for (let x = 212; x < 324; x += 24) c.fillRect(x, 232, 3, 88);
  c.fillStyle = '#c8d2e2'; c.beginPath(); c.arc(260, 234, 70, Math.PI, 0); c.fill();
  c.strokeStyle = 'rgba(90,104,130,.6)'; c.lineWidth = 2.4;
  [46, 26].forEach(r => { c.beginPath(); c.arc(260, 234, r + 24, Math.PI, 0); c.stroke(); });
  // dome slit + telescope (angle changes)
  c.fillStyle = '#2c3a52';
  c.beginPath(); c.moveTo(246, 234); c.lineTo(v ? 300 : 282, 168); c.lineTo(v ? 326 : 308, 182); c.lineTo(276, 234);
  c.closePath(); c.fill(); // diff: telescope swung
  c.strokeStyle = '#e8b13e'; c.lineWidth = 13; c.lineCap = 'round';
  line(c, 262, 226, v ? 322 : 298, v ? 158 : 172, '#e8b13e', 13);
  line(c, 262, 226, v ? 322 : 298, v ? 158 : 172, '#c98f2e', 5);
  circ(c, v ? 324 : 300, v ? 156 : 170, 9, '#37474f');
  if (!v) sparkle(c, 318, 150, 11, '#ffe97a'); // (part of telescope diff)
  windowBox(c, 216, 262, 26, 30, '#ffd98a');
  windowBox(c, 282, 262, 26, 30, v ? '#37474f' : '#ffd98a'); // diff: window dark
  c.fillStyle = '#5a3a6b'; rr(c, 248, 282, 26, 38, 11); c.fill(); circ(c, 267, 302, 3, '#ffd98a');
  lantern(c, 182, 286, '#f2b13e', true); lantern(c, 340, 286, '#e2543e', true);
  // cabin
  c.fillStyle = '#7a5238'; c.fillRect(40, 252, 104, 68);
  c.fillStyle = '#5f3f2a'; for (let y = 266; y < 320; y += 14) c.fillRect(40, y, 104, 3);
  tri(c, 28, 256, 92, 206, 156, 256, '#4a3226');
  tri(c, 40, 250, 92, 214, 144, 250, '#f4f8ff');
  c.fillStyle = '#8a7a68'; c.fillRect(118, 212, 15, 30);
  if (!v) { ell(c, 126, 202, 9, 6.5, 'rgba(240,246,255,.85)'); ell(c, 134, 188, 12, 8.5, 'rgba(240,246,255,.6)');
    ell(c, 145, 172, 15, 10, 'rgba(240,246,255,.42)'); } // diff: smoke gone
  windowBox(c, 56, 272, 24, 26, '#ffe9a8');
  c.fillStyle = v ? '#2e7d6b' : '#b5523c'; rr(c, 98, 278, 24, 42, 10); c.fill(); // diff: cabin door color
  circ(c, 116, 300, 2.8, '#ffd98a');
  // decorated pine
  pine(c, 452, 336, 1.5, '#1e5a44', true);
  const baubles = [[452, 232], [430, 262], [474, 262], [420, 296], [484, 296], [452, 282], [440, 316], [466, 316]];
  baubles.forEach((b, i) => circ(c, b[0], b[1], 6.5,
    i === 5 ? (v ? '#3ec6e2' : '#e2543e') : ['#e2543e', '#ffd23e', '#3ec6e2', '#f28bb4'][i % 4])); // diff: bauble color
  star(c, 452, 204, 13, '#ffd23e');
  pine(c, 384, 330, .95, '#256048', true); pine(c, 522, 338, 1.05, '#1e5a44', true);
  // snowman
  circ(c, 150, 352, 26, '#ffffff'); circ(c, 150, 314, 19, '#ffffff'); circ(c, 150, 286, 14, '#ffffff');
  c.fillStyle = v ? '#3a7ca5' : '#e2543e'; c.fillRect(132, 268, 36, 7); c.fillRect(139, 246, 22, 23); // diff: hat color
  circ(c, 145, 284, 2.2, '#26313c'); circ(c, 155, 284, 2.2, '#26313c');
  tri(c, 150, 288, 150, 293, 166, 291, '#f28c3c');
  c.fillStyle = '#b5526b'; rr(c, 134, 298, 32, 9, 4); c.fill(); rr(c, 156, 302, 10, 26, 4); c.fill();
  circ(c, 150, 320, 3, '#26313c'); circ(c, 150, 334, 3, '#26313c');
  line(c, 130, 312, 104, 292, '#6b4423', 4); line(c, 170, 312, 196, 296, '#6b4423', 4);
  // sled + owl + footprints
  if (!v) { // diff: sled gone
    c.strokeStyle = '#c2543e'; c.lineWidth = 5; c.lineCap = 'round';
    line(c, 236, 378, 312, 378, '#c2543e', 5);
    c.beginPath(); c.arc(316, 372, 8, -1.4, 1.6); c.stroke();
    line(c, 248, 378, 248, 364, '#8a4b2a', 5); line(c, 296, 378, 296, 364, '#8a4b2a', 5);
    c.fillStyle = '#a9743f'; rr(c, 240, 356, 66, 9, 4); c.fill();
    c.fillStyle = '#3a7ca5'; rr(c, 254, 338, 30, 20, 5); c.fill();
    line(c, 254, 348, 284, 348, '#ffd23e', 3.4);
  }
  if (v) { // diff: owl appeared
    ell(c, 384, 248, 13, 16, '#8a6a8e'); circ(c, 379, 242, 5.4, '#fff6e0'); circ(c, 389, 242, 5.4, '#fff6e0');
    circ(c, 379, 242, 2.4, '#26313c'); circ(c, 389, 242, 2.4, '#26313c');
    tri(c, 381, 249, 387, 249, 384, 254, '#f2b13e');
    tri(c, 373, 234, 377, 226, 380, 234, '#8a6a8e'); tri(c, 388, 234, 392, 226, 395, 234, '#8a6a8e');
  }
  ell(c, 330, 366, 7, 4, 'rgba(150,185,220,.75)'); ell(c, 352, 376, 7, 4, 'rgba(150,185,220,.75)');
  ell(c, 330, 388, 7, 4, 'rgba(150,185,220,.65)');
}
const OBSERVATORY_DIFFS = [
  { x: 210, y: 62, r: 52, label: 'The aurora turned pink' },
  { x: 356, y: 30, r: 24, label: 'A star went out' },
  { x: 492, y: 62, r: 38, label: 'The moon changed phase' },
  { x: 306, y: 172, r: 42, label: 'The telescope swung round' },
  { x: 295, y: 277, r: 28, label: 'An observatory window went dark' },
  { x: 134, y: 188, r: 36, label: 'The cabin smoke cleared' },
  { x: 110, y: 298, r: 28, label: 'The cabin door turned teal' },
  { x: 452, y: 282, r: 26, label: 'A bauble turned blue' },
  { x: 150, y: 258, r: 28, label: 'The snowman got a blue hat' },
  { x: 276, y: 362, r: 42, label: 'The sled slid away' },
  { x: 384, y: 246, r: 28, label: 'An owl appeared' }];

const LEVELS = [
  { name: 'Alpine Express', icon: '🚂', draw: drawAlpine, diffs: ALPINE_DIFFS, time: 190 },
  { name: 'Desert Oasis Dusk', icon: '🐪', draw: drawOasis, diffs: OASIS_DIFFS, time: 180 },
  { name: 'Coral Reef', icon: '🐙', draw: drawReef, diffs: REEF_DIFFS, time: 175 },
  { name: 'Winter Observatory', icon: '🔭', draw: drawObservatory, diffs: OBSERVATORY_DIFFS, time: 185 }];
