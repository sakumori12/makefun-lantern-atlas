// Lantern Atlas — game logic: modes, difficulty, timer, streaks, hints,
// magnifier lens, twin cursor, keyboard reticle, stars, level map and
// lantern-glow proximity feedback on a miss (cold / warm / scorching).
'use strict';
const $ = id => document.getElementById(id);
const cvL = $('cvL'), cvR = $('cvR');

const MODES = {
  campaign: { label: 'Campaign', time: lvl => lvl.time, missLimit: d => d.misses, hints: d => d.hints, bonusPerFind: 0 },
  blitz:    { label: 'Blitz',    time: () => 75,     missLimit: d => d.misses, hints: d => Math.max(1, d.hints - 1), bonusPerFind: 8 },
  zen:      { label: 'Zen',      time: () => Infinity, missLimit: () => Infinity, hints: () => Infinity, bonusPerFind: 0 }
};
const DIFFS = {
  casual:   { label: 'Casual',   timeMul: 1.4, hints: 5, misses: 8, tol: 12, scoreMul: 1,   quadrantHint: false },
  standard: { label: 'Standard', timeMul: 1,   hints: 3, misses: 5, tol: 7,  scoreMul: 1.5, quadrantHint: false },
  expert:   { label: 'Expert',   timeMul: .7,  hints: 1, misses: 3, tol: 3,  scoreMul: 2.5, quadrantHint: true }
};

let mode = 'campaign', difficulty = 'standard';
let level = 0, found = new Set(), foundAt = {}, score = 0, scoreAtStart = 0;
let misses = 0, hintsLeft = 3, hintsUsed = 0, streak = 0, bestStreak = 0;
let timeLeft = 0, elapsed = 0, timer = null, playing = false, paused = false;
let hintPulse = null, shakeUntil = 0, confetti = [], marks = [], floats = [];
let hoverPos = null, lensOn = false, lensHeld = false;
let reticle = { x: 280, y: 200 }, reticleOn = false;
let stars = [0, 0, 0, 0], unlocked = 0, bestScore = 0;
try {
  const save = JSON.parse(localStorage.getItem('lantern-atlas') || '{}');
  if (Array.isArray(save.stars)) stars = save.stars;
  unlocked = Math.min(LEVELS.length - 1, save.unlocked || 0);
  bestScore = save.bestScore || 0;
} catch (e) { /* storage unavailable: play without saving */ }
function persist() {
  try { localStorage.setItem('lantern-atlas', JSON.stringify({ stars, unlocked, bestScore })); } catch (e) {}
}

const cur = () => LEVELS[level];
const modeCfg = () => MODES[mode];
const diffCfg = () => DIFFS[difficulty];
const fmt = s => !isFinite(s) ? '∞' : Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const say = t => { $('msg').textContent = t; };

function drawLens(c, v) {
  if (!(lensOn || lensHeld) || !hoverPos || paused) return;
  const { x, y } = hoverPos, R = 64, Z = 1.9;
  c.save();
  c.beginPath(); c.arc(x, y, R, 0, 7); c.clip();
  c.fillStyle = '#101828'; c.fillRect(x - R, y - R, R * 2, R * 2);
  c.translate(x, y); c.scale(Z, Z); c.translate(-x, -y);
  cur().draw(c, v);
  c.restore();
  c.strokeStyle = '#ffd98a'; c.lineWidth = 4;
  c.beginPath(); c.arc(x, y, R, 0, 7); c.stroke();
  c.strokeStyle = 'rgba(20,15,40,.85)'; c.lineWidth = 1.6;
  c.beginPath(); c.arc(x, y, R + 3.4, 0, 7); c.stroke();
  line(c, x + R * .72, y + R * .72, x + R * 1.12, y + R * 1.12, '#8a5a24', 9);
  line(c, x - 9, y, x + 9, y, 'rgba(255,217,138,.9)', 2);
  line(c, x, y - 9, x, y + 9, 'rgba(255,217,138,.9)', 2);
}

function render() {
  const now = Date.now();
  const shake = now < shakeUntil ? (Math.random() - .5) * 8 : 0;
  [[cvL, 0], [cvR, 1]].forEach(([cv, v]) => {
    const c = cv.getContext('2d');
    c.save(); c.translate(shake, 0);
    cur().draw(c, v);
    drawLens(c, v);
    if (hintPulse && now < hintPulse.until) {
      const d = cur().diffs[hintPulse.i];
      const pulse = 1 + Math.sin(now / 90) * .22;
      c.strokeStyle = '#ffd23e'; c.lineWidth = 4; c.setLineDash([9, 6]);
      if (hintPulse.quadrant) {
        const qx = d.x < W / 2 ? 6 : W / 2 + 3, qy = d.y < H / 2 ? 6 : H / 2 + 3;
        c.strokeRect(qx, qy, W / 2 - 9, H / 2 - 9);
      } else {
        c.beginPath(); c.arc(d.x, d.y, d.r * pulse + 9, 0, 7); c.stroke();
      }
      c.setLineDash([]);
    }
    found.forEach(i => {
      const d = cur().diffs[i];
      const age = Math.min(1, (now - (foundAt[i] || 0)) / 320);
      const pop = 1 + Math.sin(age * Math.PI) * .45;
      c.strokeStyle = '#58d977'; c.lineWidth = 4.4;
      c.beginPath(); c.arc(d.x, d.y, d.r * pop, 0, 7); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 1.7;
      c.beginPath(); c.arc(d.x, d.y, d.r * pop + 4.4, 0, 7); c.stroke();
      c.fillStyle = '#2e9e4f'; c.beginPath(); c.arc(d.x + d.r - 3, d.y - d.r + 3, 11, 0, 7); c.fill();
      c.fillStyle = '#fff'; c.font = 'bold 14px Trebuchet MS'; c.textAlign = 'center';
      c.fillText('✓', d.x + d.r - 3, d.y - d.r + 8); c.textAlign = 'left';
    });
    marks = marks.filter(m => now - m.t < 750);
    marks.forEach(m => {
      const s = 11;
      line(c, m.x - s, m.y - s, m.x + s, m.y + s, '#ff5a5a', 4.4);
      line(c, m.x + s, m.y - s, m.x - s, m.y + s, '#ff5a5a', 4.4);
    });
    floats = floats.filter(f => now - f.t < 1100);
    floats.forEach(f => {
      const k = (now - f.t) / 1100;
      c.globalAlpha = 1 - k; c.fillStyle = '#ffd23e';
      c.font = 'bold 19px Trebuchet MS'; c.textAlign = 'center';
      c.strokeStyle = 'rgba(60,32,4,.85)'; c.lineWidth = 3.4;
      c.strokeText(f.text, f.x, f.y - 34 - k * 34);
      c.fillText(f.text, f.x, f.y - 34 - k * 34);
      c.globalAlpha = 1; c.textAlign = 'left';
    });
    if (hoverPos && playing && !paused) { // twin cursor: same ring on both postcards
      c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 1.8;
      c.beginPath(); c.arc(hoverPos.x, hoverPos.y, 13, 0, 7); c.stroke();
      circ(c, hoverPos.x, hoverPos.y, 2, 'rgba(255,255,255,.9)');
    }
    if (reticleOn && playing && !paused) {
      const { x, y } = reticle;
      c.strokeStyle = '#3ec6e2'; c.lineWidth = 2.6;
      c.beginPath(); c.arc(x, y, 17, 0, 7); c.stroke();
      line(c, x - 26, y, x - 8, y, '#3ec6e2', 2.6); line(c, x + 8, y, x + 26, y, '#3ec6e2', 2.6);
      line(c, x, y - 26, x, y - 8, '#3ec6e2', 2.6); line(c, x, y + 8, x, y + 26, '#3ec6e2', 2.6);
    }
    confetti.forEach(p => {
      c.fillStyle = p.col; c.save(); c.translate(p.x, p.y); c.rotate(p.rot);
      c.fillRect(-4.4, -2.2, 8.8, 4.4); c.restore();
    });
    c.restore();
  });
  const total = cur().diffs.length, left = total - found.size;
  $('remainN').textContent = left;
  $('score').textContent = score;
  $('streak').textContent = streak;
  $('miss').textContent = misses;
  $('missMax').textContent = isFinite(modeCfg().missLimit(diffCfg())) ? modeCfg().missLimit(diffCfg()) : '∞';
  $('hints').textContent = isFinite(hintsLeft) ? hintsLeft : '∞';
  $('time').textContent = mode === 'zen' ? fmt(elapsed) : fmt(Math.max(0, timeLeft));
  $('timePill').classList.toggle('danger', mode !== 'zen' && playing && timeLeft <= 15);
  $('levelPill').innerHTML = 'Postcard <b>' + (level + 1) + ' · ' + cur().icon + ' ' + cur().name + '</b>';
  $('progressFill').style.width = (found.size / total * 100) + '%';
  $('hintBtn').disabled = !playing || paused || hintsLeft <= 0;
  $('pauseBtn').textContent = paused ? '▶ Resume (P)' : '⏸ Pause (P)';
  document.querySelectorAll('#mapRow .mapBtn').forEach((b, i) => {
    b.classList.toggle('on', i === level);
    b.disabled = i > unlocked;
    b.innerHTML = LEVELS[i].icon + ' ' + (i + 1) + '. ' + LEVELS[i].name +
      (i > unlocked ? ' 🔒' : ' <span class="st">' + '★'.repeat(stars[i]) + '☆'.repeat(3 - stars[i]) + '</span>');
  });
}

function animating() {
  const now = Date.now();
  return confetti.length || marks.length || floats.length || now < shakeUntil ||
    (hintPulse && now < hintPulse.until) ||
    [...found].some(i => now - (foundAt[i] || 0) < 340);
}
function loop() {
  confetti = confetti.filter(p => p.y < 430);
  confetti.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .12; p.rot += p.vr; });
  render();
  if (animating()) requestAnimationFrame(loop);
}
function burst() {
  const cols = ['#ffd23e', '#e2543e', '#3ec6e2', '#7ee08a', '#f28bb4', '#b48ae0'];
  for (let i = 0; i < 150; i++) confetti.push({
    x: Math.random() * W, y: -12 - Math.random() * 110,
    vx: (Math.random() - .5) * 2.6, vy: 1 + Math.random() * 2.8,
    rot: Math.random() * 7, vr: (Math.random() - .5) * .32, col: cols[i % 6] });
  requestAnimationFrame(loop);
}

function showOverlay(title, starCount, text) {
  $('ovTitle').textContent = title;
  $('ovStars').textContent = starCount == null ? '' : '★'.repeat(starCount) + '☆'.repeat(3 - starCount);
  $('ovText').textContent = text;
  $('overlay').classList.add('show');
}
function hideOverlay() { $('overlay').classList.remove('show'); }

function startLevel(n, keepScore) {
  level = n; found = new Set(); foundAt = {}; misses = 0; hintsUsed = 0;
  streak = 0; marks = []; floats = []; confetti = []; hintPulse = null; paused = false;
  if (!keepScore) score = 0;
  scoreAtStart = score;
  hintsLeft = modeCfg().hints(diffCfg());
  timeLeft = mode === 'zen' ? Infinity : Math.round(modeCfg().time(cur()) * (mode === 'blitz' ? 1 : diffCfg().timeMul));
  elapsed = 0; playing = true;
  hideOverlay();
  $('nextBtn').disabled = true;
  $('nextBtn').textContent = level === LEVELS.length - 1 ? '🏆 Finish atlas' : 'Next postcard ▶';
  clearInterval(timer);
  let lastTickSec = Math.ceil(timeLeft);
  timer = setInterval(() => {
    if (!playing || paused) return;
    elapsed += .25;
    if (mode !== 'zen') {
      timeLeft -= .25;
      const sec = Math.ceil(timeLeft);
      if (sec !== lastTickSec) { lastTickSec = sec; if (sec <= 10 && sec > 0) sfx.tick(); }
      if (timeLeft <= 0) {
        timeLeft = 0;
        endLevel(false, '⏰ Time up! ' + (cur().diffs.length - found.size) + ' differences stayed hidden.');
        return;
      }
    }
    render();
  }, 250);
  const limit = modeCfg().missLimit(diffCfg());
  say(cur().icon + ' ' + cur().name + ' — ' + modeCfg().label + ' · ' + diffCfg().label +
      ': find all ' + cur().diffs.length + ' differences' +
      (mode === 'blitz' ? ', each find adds 8 seconds!' :
       mode === 'zen' ? ', no clock, no pressure.' :
       ' before the lantern burns down' + (isFinite(limit) ? ' (' + limit + ' misses allowed).' : '.')));
  render();
}

function starRating() {
  if (misses === 0 && hintsUsed === 0) return 3;
  if (misses <= 2 && hintsUsed <= 1) return 2;
  return 1;
}
function endLevel(won, text) {
  playing = false; clearInterval(timer);
  if (won) {
    const timeBonus = mode === 'zen' ? 0 : Math.round(Math.max(0, timeLeft) * 2 * diffCfg().scoreMul);
    const flawless = misses === 0 ? 200 : 0;
    score += timeBonus + flawless;
    const earned = starRating();
    stars[level] = Math.max(stars[level], earned);
    unlocked = Math.max(unlocked, Math.min(LEVELS.length - 1, level + 1));
    bestScore = Math.max(bestScore, score);
    persist();
    sfx.win(); burst();
    const last = level === LEVELS.length - 1;
    showOverlay(last ? '🏆 Atlas complete!' : '🎉 Postcard complete!', earned,
      cur().name + ' · Score ' + score + (timeBonus ? ' (time bonus +' + timeBonus + ')' : '') +
      (flawless ? ' · flawless +' + flawless : '') + ' · best streak 🔥' + bestStreak);
    say('🎉 ' + text + ' ' + '★'.repeat(earned) + ' — score ' + score + '.');
    $('nextBtn').disabled = false;
  } else {
    sfx.lose();
    showOverlay('🌫 The copy wins…', null, text + ' Press Restart (R) to try this postcard again.');
    say(text);
  }
  render();
}

function markAt(x, y) {
  if (!playing || paused) return;
  ensureAudio(); startMusic();
  const tol = diffCfg().tol;
  const i = cur().diffs.findIndex((d, idx) =>
    !found.has(idx) && Math.hypot(x - d.x, y - d.y) <= d.r + tol);
  if (i >= 0) {
    found.add(i); foundAt[i] = Date.now();
    streak++; bestStreak = Math.max(bestStreak, streak);
    const gain = Math.round((100 + (streak - 1) * 30) * diffCfg().scoreMul * (mode === 'blitz' ? 2 : 1));
    score += gain; sfx.good(streak);
    floats.push({ x: cur().diffs[i].x, y: cur().diffs[i].y, text: '+' + gain, t: Date.now() });
    let extra = '';
    if (modeCfg().bonusPerFind) { timeLeft += modeCfg().bonusPerFind; extra = ' ⏱+' + modeCfg().bonusPerFind + 's'; }
    const left = cur().diffs.length - found.size;
    say('✓ ' + cur().diffs[i].label + '! +' + gain +
        (streak > 1 ? ' (🔥 streak x' + streak + ')' : '') + extra +
        (left ? ' — ' + left + ' to go.' : ''));
    if (!left) endLevel(true, cur().name + ' complete!');
  } else {
    misses++; streak = 0;
    score = Math.max(scoreAtStart, score - 30);
    marks.push({ x, y, t: Date.now() }); shakeUntil = Date.now() + 260; sfx.bad();
    const limit = modeCfg().missLimit(diffCfg());
    // Lantern glow: how close that guess was to the nearest unfound difference.
    const nearest = Math.min(...cur().diffs
      .filter((d, idx) => !found.has(idx))
      .map(d => Math.hypot(x - d.x, y - d.y) - d.r));
    const glow = nearest <= 45 ? ' 🔥 Scorching — one is right beside your mark!'
      : nearest <= 110 ? ' 🕯 Warm — the lantern glows brighter nearby.'
      : nearest <= 200 ? ' 🌙 Cool — keep sweeping the postcard.'
      : ' ❄ Cold — that corner hides nothing.';
    say('✗ Not a difference. −30 points' +
        (isFinite(limit) ? ', ' + Math.max(0, limit - misses) + ' misses left.' : '.') + glow);
    if (misses >= limit) endLevel(false, '💥 Out of misses — the lantern-maker wins this round.');
  }
  render(); requestAnimationFrame(loop);
}

function useHint() {
  if (!playing || paused || hintsLeft <= 0) return;
  const left = cur().diffs.map((_, i) => i).filter(i => !found.has(i));
  if (!left.length) return;
  if (isFinite(hintsLeft)) hintsLeft--;
  hintsUsed++; streak = 0;
  score = Math.max(scoreAtStart, score - 50);
  hintPulse = { i: left[Math.floor(Math.random() * left.length)],
                until: Date.now() + 2600, quadrant: diffCfg().quadrantHint };
  sfx.hint();
  say(diffCfg().quadrantHint
    ? '💡 Expert hint: the difference hides in the dashed quarter. (−50)'
    : '💡 Look inside the dashed circle… (−50)');
  render(); requestAnimationFrame(loop);
}

function togglePause() {
  if (!playing) return;
  paused = !paused; sfx.click();
  if (paused) showOverlay('⏸ Paused', null, cur().name + ' · ' + (cur().diffs.length - found.size) +
    ' differences left · score ' + score + '. Press P to resume.');
  else hideOverlay();
  render();
}

// ----- input: mouse (click + twin cursor + lens), keyboard reticle -----
function posOf(e, cv) {
  const r = cv.getBoundingClientRect();
  return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height };
}
[cvL, cvR].forEach(cv => {
  cv.addEventListener('click', e => { const p = posOf(e, cv); markAt(p.x, p.y); });
  cv.addEventListener('mousemove', e => { hoverPos = posOf(e, cv); reticleOn = false; render(); });
  cv.addEventListener('mouseleave', () => { hoverPos = null; render(); });
});
document.addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  if (e.key === 'Shift') { lensHeld = true; render(); return; }
  if (k.startsWith('arrow')) {
    e.preventDefault(); reticleOn = true; hoverPos = null;
    const step = e.altKey ? 4 : 15;
    if (k === 'arrowleft') reticle.x = Math.max(8, reticle.x - step);
    if (k === 'arrowright') reticle.x = Math.min(W - 8, reticle.x + step);
    if (k === 'arrowup') reticle.y = Math.max(8, reticle.y - step);
    if (k === 'arrowdown') reticle.y = Math.min(H - 8, reticle.y + step);
    render(); return;
  }
  if ((k === 'enter' || k === ' ') && reticleOn && !/BUTTON/.test(document.activeElement.tagName)) {
    e.preventDefault(); markAt(reticle.x, reticle.y); return;
  }
  if (k === 'h') useHint();
  else if (k === 'r') { score = scoreAtStart; startLevel(level, true); }
  else if (k === 'n' && !$('nextBtn').disabled) $('nextBtn').click();
  else if (k === 'p') togglePause();
  else if (k === 'l') $('lensBtn').click();
  else if (k === 'm') $('soundBtn').click();
});
document.addEventListener('keyup', e => { if (e.key === 'Shift') { lensHeld = false; render(); } });

// ----- controls: mode / difficulty segments, level map, buttons -----
function segWire(id, attr, apply) {
  $(id).addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $(id).querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    apply(b.dataset[attr]); sfx.click();
    score = scoreAtStart; startLevel(level, true);
  });
}
segWire('modeSeg', 'mode', v => { mode = v; });
segWire('diffSeg', 'diff', v => { difficulty = v; });
LEVELS.forEach((lvl, i) => {
  const b = document.createElement('button');
  b.className = 'mapBtn'; b.title = 'Play ' + lvl.name;
  b.onclick = () => { if (i <= unlocked) { sfx.click(); startLevel(i, i !== 0); } };
  $('mapRow').appendChild(b);
});
$('hintBtn').onclick = useHint;
$('lensBtn').onclick = () => {
  lensOn = !lensOn;
  $('lensBtn').classList.toggle('on', lensOn);
  $('lensBtn').textContent = lensOn ? '🔎 Magnifier on (L)' : '🔎 Magnifier (L)';
  if (lensOn && !hoverPos) hoverPos = { x: 280, y: 200 };
  sfx.click(); render();
};
$('pauseBtn').onclick = togglePause;
$('restartBtn').onclick = () => { score = scoreAtStart; startLevel(level, true); };
$('nextBtn').onclick = () => {
  if (level < LEVELS.length - 1) startLevel(level + 1, true);
  else { say('🏆 Final score ' + score + ' — the Lantern Atlas is complete! Starting a new journey…'); startLevel(0, false); }
};
$('soundBtn').onclick = () => {
  soundOn = !soundOn;
  $('soundBtn').textContent = soundOn ? '🔊 Sound on' : '🔇 Sound off';
  if (soundOn) { ensureAudio(); startMusic(); } else stopMusic();
};
document.addEventListener('pointerdown', () => { ensureAudio(); startMusic(); }, { once: true });

// ----- boot + screenshot/demo states (?shot=alpine|reef|observatory|win) -----
startLevel(0, false);
const shot = new URLSearchParams(location.search).get('shot');
if (shot) {
  unlocked = LEVELS.length - 1;
  const plan = {
    alpine:      { lvl: 0, mode: 'campaign', diff: 'standard', found: [0, 4, 9], streak: 3, time: 128, score: 565, reticle: true },
    reef:        { lvl: 2, mode: 'blitz',    diff: 'expert',   found: [0, 2, 5, 7], streak: 4, time: 41, score: 1750 },
    observatory: { lvl: 3, mode: 'zen',      diff: 'casual',   found: [3, 8], streak: 2, time: 0, score: 230, lens: { x: 300, y: 190 } },
    win:         { lvl: 1, mode: 'campaign', diff: 'standard', found: 'all', streak: 10, time: 86, score: 2400 }
  }[shot];
  if (plan) {
    mode = plan.mode; difficulty = plan.diff;
    document.querySelectorAll('#modeSeg button').forEach(b => b.classList.toggle('on', b.dataset.mode === mode));
    document.querySelectorAll('#diffSeg button').forEach(b => b.classList.toggle('on', b.dataset.diff === difficulty));
    startLevel(plan.lvl, false);
    const idx = plan.found === 'all' ? cur().diffs.map((_, i) => i) : plan.found;
    idx.forEach(i => { found.add(i); foundAt[i] = Date.now() - 1000; });
    score = plan.score; streak = plan.streak; bestStreak = plan.streak;
    if (mode !== 'zen') timeLeft = plan.time; else elapsed = 154;
    if (plan.reticle) { reticleOn = true; reticle = { x: 392, y: 148 }; }
    if (plan.lens) { lensOn = true; hoverPos = plan.lens;
      $('lensBtn').classList.add('on'); $('lensBtn').textContent = '🔎 Magnifier on (L)'; }
    stars = [3, 2, 0, 0];
    if (shot === 'win') {
      playing = false; clearInterval(timer);
      stars[1] = 3; $('nextBtn').disabled = false;
      const cols = ['#ffd23e', '#e2543e', '#3ec6e2', '#7ee08a', '#f28bb4', '#b48ae0'];
      for (let i = 0; i < 130; i++) confetti.push({
        x: (i * 173) % W, y: (i * 97) % 330, vx: 0, vy: 0, rot: i * 1.7, vr: 0, col: cols[i % 6] });
      showOverlay('🎉 Postcard complete!', 3,
        'Desert Oasis Dusk · Score 2400 (time bonus +258) · flawless +200 · best streak 🔥10');
      say('🎉 Desert Oasis Dusk complete! ★★★ — score 2400.');
    } else {
      const last = idx[idx.length - 1];
      say('✓ ' + cur().diffs[last].label + '! +' + Math.round(160 * diffCfg().scoreMul) +
          ' (🔥 streak x' + streak + ') — ' + (cur().diffs.length - found.size) + ' to go.');
    }
    render();
  }
}
