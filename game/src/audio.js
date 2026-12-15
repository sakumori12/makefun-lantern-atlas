// Lantern Atlas — synthesized WebAudio sound effects and a soft music-box loop.
'use strict';
let soundOn = true, audioCtx = null, musicTimer = null, musicStep = 0;
function ensureAudio() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}
function beep(freq, dur, type, vol, when) {
  if (!soundOn || !ensureAudio()) return;
  const t = audioCtx.currentTime + (when || 0);
  const o = audioCtx.createOscillator(), g = audioCtx.createGain();
  o.type = type || 'sine'; o.frequency.value = freq;
  g.gain.setValueAtTime(vol || .12, t);
  g.gain.exponentialRampToValueAtTime(.001, t + dur);
  o.connect(g).connect(audioCtx.destination); o.start(t); o.stop(t + dur);
}
const sfx = {
  good(streak) {
    const base = 740 + Math.min(streak, 8) * 60;
    beep(base, .14, 'sine', .14); beep(base * 1.5, .2, 'sine', .12, .08);
  },
  bad() { beep(170, .22, 'sawtooth', .06); beep(130, .26, 'sawtooth', .05, .05); },
  hint() { beep(660, .15, 'triangle', .12); beep(990, .18, 'triangle', .1, .1); },
  tick() { beep(1150, .06, 'square', .045); },
  win() { [523, 659, 784, 1046, 1318, 1568].forEach((f, i) => beep(f, .34, 'triangle', .13, i * .12)); },
  lose() { [392, 330, 262, 196].forEach((f, i) => beep(f, .32, 'triangle', .11, i * .17)); },
  click() { beep(520, .07, 'triangle', .07); }
};
// Gentle pentatonic music-box arpeggio; starts after the first user gesture.
const MUSIC_NOTES = [523, 587, 659, 784, 880, 784, 659, 587, 440, 523, 587, 659, 587, 523, 440, 392];
function startMusic() {
  if (musicTimer || !soundOn) return;
  musicTimer = setInterval(() => {
    if (!soundOn || document.hidden) return;
    beep(MUSIC_NOTES[musicStep % MUSIC_NOTES.length], .55, 'triangle', .032);
    if (musicStep % 4 === 0) beep(MUSIC_NOTES[musicStep % MUSIC_NOTES.length] / 2, 1.1, 'sine', .028);
    musicStep++;
  }, 430);
}
function stopMusic() { clearInterval(musicTimer); musicTimer = null; }
