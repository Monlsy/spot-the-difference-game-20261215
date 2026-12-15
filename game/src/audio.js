// audio.js — tiny synthesized chimes. No audio files: every sound is a few
// oscillators shaped by an envelope, started only after a user gesture.

let ctx = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, start, length, type = "sine", peak = 0.16) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  const t0 = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(peak, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
  osc.connect(gain).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + length + 0.05);
}

// A find: two rising notes, brighter as the streak grows.
export function playFind(streak = 0) {
  const base = 660 * Math.pow(1.059, Math.min(streak, 8));
  tone(base, 0, 0.28, "sine", 0.18);
  tone(base * 1.5, 0.07, 0.34, "sine", 0.16);
  tone(base * 2, 0.14, 0.3, "triangle", 0.08);
}

// A miss: one low, soft thud — a nudge, not a punishment.
export function playMiss() {
  tone(164, 0, 0.24, "triangle", 0.14);
  tone(123, 0.05, 0.3, "sine", 0.12);
}

export function playHint() {
  tone(880, 0, 0.4, "sine", 0.1);
  tone(1174, 0.12, 0.5, "sine", 0.08);
}

export function playClick() {
  tone(520, 0, 0.09, "triangle", 0.07);
}

// Chapter cleared: a small major arpeggio with a bell on top.
export function playWin() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.55, "sine", 0.15));
  tone(1568, 0.46, 0.8, "sine", 0.09);
}

export function playLose() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.5, "triangle", 0.12));
}

// The last ten seconds tick, quietly.
export function playTick() {
  tone(1046, 0, 0.06, "square", 0.035);
}
