// Lantern Atlas — shared vector-art primitives for the four postcards.
'use strict';
const W = 560, H = 400;
function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
function circ(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function ell(c, x, y, rx, ry, col) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); }
function tri(c, x1, y1, x2, y2, x3, y3, col) {
  c.fillStyle = col; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath(); c.fill();
}
function line(c, x1, y1, x2, y2, col, w) {
  c.strokeStyle = col; c.lineWidth = w || 2; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}
function grad(c, y0, y1, stops) {
  const g = c.createLinearGradient(0, y0, 0, y1);
  stops.forEach(s => g.addColorStop(s[0], s[1])); return g;
}
function cloud(c, x, y, s, col) {
  ell(c, x, y, 34 * s, 15 * s, col); ell(c, x - 24 * s, y + 5 * s, 24 * s, 11 * s, col);
  ell(c, x + 26 * s, y + 5 * s, 26 * s, 12 * s, col);
}
function bird(c, x, y, s, col) {
  c.strokeStyle = col; c.lineWidth = 2.4; c.lineCap = 'round';
  c.beginPath(); c.arc(x - 8 * s, y, 8 * s, 3.4, 5.9); c.stroke();
  c.beginPath(); c.arc(x + 8 * s, y, 8 * s, 3.5, 6.1); c.stroke();
}
function glow(c, x, y, r, col) {
  const g = c.createRadialGradient(x, y, 2, x, y, r);
  g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,210,110,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
}
function lantern(c, x, y, col, lit) {
  if (lit) glow(c, x, y, 30, 'rgba(255,210,110,.5)');
  ell(c, x, y, 11, 14, col);
  c.fillStyle = '#5a3a1a'; c.fillRect(x - 6, y - 17, 12, 4); c.fillRect(x - 6, y + 13, 12, 4);
  line(c, x, y + 17, x, y + 25, '#c47b3a', 2);
  c.strokeStyle = 'rgba(0,0,0,.22)'; c.lineWidth = 1.4;
  c.beginPath(); c.ellipse(x, y, 6, 13, 0, 0, 7); c.stroke();
}
function pine(c, x, y, s, col, snow) {
  c.fillStyle = '#5a3a22'; c.fillRect(x - 3.5 * s, y - 16 * s, 7 * s, 16 * s);
  tri(c, x - 24 * s, y - 12 * s, x, y - 52 * s, x + 24 * s, y - 12 * s, col);
  tri(c, x - 19 * s, y - 34 * s, x, y - 70 * s, x + 19 * s, y - 34 * s, col);
  tri(c, x - 13 * s, y - 54 * s, x, y - 86 * s, x + 13 * s, y - 54 * s, col);
  if (snow) {
    tri(c, x - 8 * s, y - 72 * s, x, y - 86 * s, x + 8 * s, y - 72 * s, '#f4f8ff');
    ell(c, x - 13 * s, y - 36 * s, 10 * s, 3.4 * s, 'rgba(244,248,255,.9)');
    ell(c, x + 12 * s, y - 16 * s, 11 * s, 3.6 * s, 'rgba(244,248,255,.9)');
  }
}
function flower(c, x, y, petal, center) {
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2;
    ell(c, x + Math.cos(a) * 6, y + Math.sin(a) * 6, 5, 5, petal);
  }
  circ(c, x, y, 4, center || '#ffd23e');
}
function star(c, x, y, r, col) {
  c.fillStyle = col; c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * .45 : r;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath(); c.fill();
}
function windowBox(c, x, y, w, h, col) {
  c.fillStyle = col; c.fillRect(x, y, w, h);
  c.strokeStyle = 'rgba(40,24,8,.55)'; c.lineWidth = 2; c.strokeRect(x, y, w, h);
  line(c, x + w / 2, y, x + w / 2, y + h, 'rgba(40,24,8,.45)', 1.8);
  line(c, x, y + h / 2, x + w, y + h / 2, 'rgba(40,24,8,.45)', 1.8);
}
function sparkle(c, x, y, s, col) {
  line(c, x - s, y, x + s, y, col, 2); line(c, x, y - s, x, y + s, col, 2);
  circ(c, x, y, 2, col);
}
