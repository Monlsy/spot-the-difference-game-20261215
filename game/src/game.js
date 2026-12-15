// game.js — The Twin Lanterns. Two near-identical paintings hang side by
// side; click (or steer the lens with the keyboard and press Enter) where
// they disagree. Six chapters, 57 differences, a ticking lantern-clock,
// three hints, five hearts, and a counter that always says how many remain.

import { CHAPTERS, PANEL_W, PANEL_H } from "./scenes.js";
import {
  playFind, playMiss, playHint, playClick, playWin, playLose, playTick,
  setMuted, isMuted,
} from "./audio.js";

const W = 1280;
const H = 720;
const LEFT_X = 28;
const RIGHT_X = 662;
const PANEL_Y = 96;

const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");

// ------------------------------------------------------------------- state
const state = {
  screen: "title", // title | chapters | play
  overlay: null, // null | pause | win | lose | help
  chapter: 0,
  found: new Set(),
  foundAt: new Map(),
  timeLeft: 0,
  timeTotal: 0,
  hearts: 5,
  hints: 3,
  mistakes: 0,
  hintsUsed: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  cursor: { x: PANEL_W / 2, y: PANEL_H / 2 },
  cursorSeen: false,
  particles: [],
  wrongMarks: [],
  hintTarget: null,
  hintUntil: 0,
  toast: "",
  toastUntil: 0,
  shakeUntil: 0,
  lastTickSecond: -1,
  stars: loadStars(),
  unlocked: loadUnlocked(),
  frozen: false, // screenshot poses hold the clock still
};

function loadStars() {
  try {
    return JSON.parse(localStorage.getItem("twin-lanterns-stars") || "[]");
  } catch {
    return [];
  }
}

function loadUnlocked() {
  try {
    return Math.max(0, Math.min(5, Number(localStorage.getItem("twin-lanterns-unlocked") || 0)));
  } catch {
    return 0;
  }
}

function saveProgress() {
  try {
    localStorage.setItem("twin-lanterns-stars", JSON.stringify(state.stars));
    localStorage.setItem("twin-lanterns-unlocked", String(state.unlocked));
  } catch {
    // Private mode: progress simply does not persist.
  }
}

const chapter = () => CHAPTERS[state.chapter];
const remaining = () => chapter().diffs.length - state.found.size;

function startChapter(index) {
  state.chapter = index;
  state.screen = "play";
  state.overlay = null;
  state.found = new Set();
  state.foundAt = new Map();
  state.timeTotal = chapter().time;
  state.timeLeft = chapter().time;
  state.hearts = 5;
  state.hints = 3;
  state.mistakes = 0;
  state.hintsUsed = 0;
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.particles = [];
  state.wrongMarks = [];
  state.hintTarget = null;
  state.toast = chapter().subtitle;
  state.toastUntil = performance.now() + 2600;
  state.lastTickSecond = -1;
}

// ------------------------------------------------------------------ actions
function markAt(px, py, now) {
  if (state.screen !== "play" || state.overlay) return;
  const hit = chapter().diffs.find(
    (d) => !state.found.has(d.id) && Math.hypot(px - d.x, py - d.y) <= d.r,
  );
  if (hit) {
    state.found.add(hit.id);
    state.foundAt.set(hit.id, now);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = 100 + (state.streak - 1) * 25;
    state.score += gained;
    state.toast = `Found: ${hit.label}  +${gained}`;
    state.toastUntil = now + 2200;
    if (state.hintTarget && state.hintTarget.id === hit.id) state.hintTarget = null;
    burst(LEFT_X + hit.x, PANEL_Y + hit.y, now);
    burst(RIGHT_X + hit.x, PANEL_Y + hit.y, now);
    playFind(state.streak);
    if (remaining() === 0) winChapter(now);
  } else {
    // Clicking an already-found ring is forgiven; anywhere else costs a heart.
    const already = chapter().diffs.some(
      (d) => state.found.has(d.id) && Math.hypot(px - d.x, py - d.y) <= d.r,
    );
    if (already) return;
    state.mistakes += 1;
    state.hearts -= 1;
    state.streak = 0;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.wrongMarks.push({ x: px, y: py, at: now });
    state.shakeUntil = now + 260;
    state.toast = "Not there — a heart and five seconds gone";
    state.toastUntil = now + 1800;
    playMiss();
    if (state.hearts <= 0 || state.timeLeft <= 0) loseChapter();
  }
}

function useHint(now) {
  if (state.screen !== "play" || state.overlay || state.hints <= 0) return;
  const left = chapter().diffs.filter((d) => !state.found.has(d.id));
  if (!left.length) return;
  state.hints -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 150);
  state.hintTarget = left[Math.floor(Math.random() * left.length)];
  state.hintUntil = now + 3200;
  state.toast = "The lantern glows near one difference…";
  state.toastUntil = now + 2000;
  playHint();
}

function winChapter() {
  const timeBonus = Math.round(state.timeLeft) * 5;
  state.score += timeBonus;
  let stars = 1;
  if (state.mistakes <= 2) stars += 1;
  if (state.hintsUsed === 0 && state.timeLeft > state.timeTotal * 0.2) stars += 1;
  state.earnedStars = stars;
  state.timeBonus = timeBonus;
  state.stars[state.chapter] = Math.max(state.stars[state.chapter] || 0, stars);
  state.unlocked = Math.max(state.unlocked, Math.min(5, state.chapter + 1));
  saveProgress();
  state.overlay = "win";
  playWin();
  for (let i = 0; i < 90; i++) {
    state.particles.push({
      x: 140 + Math.random() * 1000,
      y: -20 - Math.random() * 160,
      vx: (Math.random() - 0.5) * 60,
      vy: 90 + Math.random() * 130,
      r: 3 + Math.random() * 5,
      colour: ["#ffd76e", "#ff8fab", "#7fd8c9", "#f2e4c8"][i % 4],
      born: performance.now(),
      life: 2600,
      confetti: true,
    });
  }
}

function loseChapter() {
  state.overlay = "lose";
  playLose();
}

function burst(x, y, now) {
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2 + Math.random() * 0.3;
    const speed = 60 + Math.random() * 130;
    state.particles.push({
      x, y,
      vx: Math.cos(a) * speed,
      vy: Math.sin(a) * speed - 40,
      r: 2 + Math.random() * 3.4,
      colour: ["#ffd76e", "#fff3c4", "#ff8fab"][i % 3],
      born: now,
      life: 750,
    });
  }
}

// -------------------------------------------------------------------- input
let buttons = [];

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

canvas.addEventListener("pointermove", (event) => {
  const p = canvasPoint(event);
  for (const ox of [LEFT_X, RIGHT_X]) {
    if (p.x >= ox && p.x <= ox + PANEL_W && p.y >= PANEL_Y && p.y <= PANEL_Y + PANEL_H) {
      state.cursor = { x: p.x - ox, y: p.y - PANEL_Y };
      state.cursorSeen = true;
    }
  }
});

canvas.addEventListener("pointerdown", (event) => {
  const p = canvasPoint(event);
  const now = performance.now();
  for (const b of buttons) {
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) {
      playClick();
      b.action();
      return;
    }
  }
  for (const ox of [LEFT_X, RIGHT_X]) {
    if (p.x >= ox && p.x <= ox + PANEL_W && p.y >= PANEL_Y && p.y <= PANEL_Y + PANEL_H) {
      state.cursor = { x: p.x - ox, y: p.y - PANEL_Y };
      state.cursorSeen = true;
      markAt(p.x - ox, p.y - PANEL_Y, now);
      return;
    }
  }
});

window.addEventListener("keydown", (event) => {
  const now = performance.now();
  const key = event.key.toLowerCase();
  if (event.repeat && (key === "enter" || key === " ")) return;
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(key)) event.preventDefault();
  if (state.screen === "title") {
    if (key === "enter" || key === " ") startChapter(Math.min(state.unlocked, 5));
    if (key === "c") state.screen = "chapters";
    return;
  }
  if (state.screen === "chapters") {
    const n = Number(key);
    if (n >= 1 && n <= 6 && n - 1 <= state.unlocked) startChapter(n - 1);
    if (key === "escape") state.screen = "title";
    return;
  }
  const step = event.shiftKey ? 3 : 15;
  if (key === "arrowleft" || key === "a") state.cursor.x = Math.max(0, state.cursor.x - step);
  else if (key === "arrowright" || key === "d") state.cursor.x = Math.min(PANEL_W, state.cursor.x + step);
  else if (key === "arrowup" || key === "w") state.cursor.y = Math.max(0, state.cursor.y - step);
  else if (key === "arrowdown" || key === "s") state.cursor.y = Math.min(PANEL_H, state.cursor.y + step);
  else if (key === "enter" || key === " ") {
    if (state.overlay === "win") nextChapter();
    else if (state.overlay === "lose") startChapter(state.chapter);
    else markAt(state.cursor.x, state.cursor.y, now);
  } else if (key === "h") useHint(now);
  else if (key === "p" || key === "escape") {
    if (state.overlay === "pause") state.overlay = null;
    else if (!state.overlay) state.overlay = "pause";
  } else if (key === "r") startChapter(state.chapter);
  else if (key === "c") { state.screen = "chapters"; state.overlay = null; }
  else if (key === "m") setMuted(!isMuted());
  if (key.startsWith("arrow") || "wasd".includes(key)) state.cursorSeen = true;
});

function nextChapter() {
  if (state.chapter < 5) startChapter(state.chapter + 1);
  else { state.screen = "chapters"; state.overlay = null; }
}

// ------------------------------------------------------------------ drawing
const INK = "#f7ecd2";
const GOLD = "#ffd76e";

function font(size, weight = "") {
  return `${weight} ${size}px Georgia, "Times New Roman", serif`.trim();
}

function text(str, x, y, size, colour = INK, align = "left", weight = "") {
  ctx.font = font(size, weight);
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillStyle = colour;
  ctx.fillText(str, x, y);
}

function panelPath(x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

// Paint one chapter picture into a box, optionally with its differences.
function paintScene(index, withDiffs, x, y, w, t) {
  const scale = w / PANEL_W;
  ctx.save();
  panelPath(x, y, w, PANEL_H * scale, 14);
  ctx.clip();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const ids = withDiffs ? new Set(CHAPTERS[index].diffs.map((d) => d.id)) : new Set();
  CHAPTERS[index].paint(ctx, ids, t);
  ctx.restore();
  panelPath(x, y, w, PANEL_H * scale, 14);
  ctx.strokeStyle = "rgba(255,214,150,0.55)";
  ctx.lineWidth = 2.5;
  ctx.stroke();
}

function drawBackdrop(t) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#241d4e");
  g.addColorStop(0.6, "#1a1440");
  g.addColorStop(1, "#120e30");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // faint stars and two hanging lanterns framing the board
  for (let i = 0; i < 70; i++) {
    const x = ((i * 173) % W) + Math.sin(i * 7.3) * 20;
    const y = (i * 97) % 90 + 6;
    ctx.globalAlpha = 0.25 + ((i * 37) % 10) / 16;
    ctx.beginPath();
    ctx.arc(x, y, 1.4, 0, Math.PI * 2);
    ctx.fillStyle = "#ffe9b8";
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawButton(x, y, w, h, label, action, primary = false) {
  panelPath(x, y, w, h, h / 2);
  ctx.fillStyle = primary ? "#e8a83c" : "rgba(255,236,200,0.1)";
  ctx.fill();
  ctx.strokeStyle = primary ? "#ffd76e" : "rgba(255,214,150,0.45)";
  ctx.lineWidth = 1.8;
  ctx.stroke();
  text(label, x + w / 2, y + h / 2 + 1, 19, primary ? "#2c1c08" : INK, "center", "bold");
  buttons.push({ x, y, w, h, action });
}

function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function drawTopBar() {
  text("✦ THE TWIN LANTERNS", 28, 34, 25, GOLD, "left", "bold");
  text(`${chapter().subtitle}`, 28, 64, 16.5, "rgba(247,236,210,0.75)");
  text(chapter().title, 640, 34, 27, INK, "center", "bold");
  // timer: a lantern-clock bar that drains and reddens
  const frac = state.timeTotal ? state.timeLeft / state.timeTotal : 0;
  panelPath(470, 56, 340, 13, 7);
  ctx.fillStyle = "rgba(255,236,200,0.16)";
  ctx.fill();
  panelPath(470, 56, Math.max(13, 340 * frac), 13, 7);
  ctx.fillStyle = state.timeLeft < 30 ? "#e2543e" : state.timeLeft < 60 ? "#f2a03c" : "#7fd8c9";
  ctx.fill();
  text(`⏱ ${formatTime(state.timeLeft)}`, 640, 82, 17, state.timeLeft < 30 ? "#ff9d8a" : INK, "center", "bold");
  // hearts, score, streak
  let hearts = "";
  for (let i = 0; i < 5; i++) hearts += i < state.hearts ? "♥" : "♡";
  text(hearts, 1252, 32, 24, "#ff8fab", "right");
  text(`Score ${state.score}`, 1252, 62, 19, INK, "right", "bold");
  if (state.streak >= 2) text(`streak ×${state.streak}`, 1252, 84, 15, GOLD, "right");
}

function drawMarkers(now) {
  for (const d of chapter().diffs) {
    if (!state.found.has(d.id)) continue;
    const age = now - (state.foundAt.get(d.id) || now);
    const pop = age < 380 ? 1 + Math.sin((age / 380) * Math.PI) * 0.45 : 1;
    for (const ox of [LEFT_X, RIGHT_X]) {
      const x = ox + d.x;
      const y = PANEL_Y + d.y;
      ctx.beginPath();
      ctx.arc(x, y, Math.max(24, d.r * 0.82) * pop, 0, Math.PI * 2);
      ctx.strokeStyle = GOLD;
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y, Math.max(24, d.r * 0.82) * pop + 5, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(30,20,60,0.55)";
      ctx.lineWidth = 2;
      ctx.stroke();
      // a small tick badge at the ring's shoulder
      ctx.beginPath();
      ctx.arc(x + Math.max(24, d.r * 0.82) * 0.72, y - Math.max(24, d.r * 0.82) * 0.72, 10, 0, Math.PI * 2);
      ctx.fillStyle = "#e8a83c";
      ctx.fill();
      text("✓", x + Math.max(24, d.r * 0.82) * 0.72, y - Math.max(24, d.r * 0.82) * 0.72 + 1, 13, "#2c1c08", "center", "bold");
    }
  }
  // wrong marks fade as a soft red cross on both panels
  for (const m of state.wrongMarks) {
    const age = now - m.at;
    if (age > 900) continue;
    ctx.globalAlpha = 1 - age / 900;
    for (const ox of [LEFT_X, RIGHT_X]) {
      const x = ox + m.x;
      const y = PANEL_Y + m.y;
      ctx.strokeStyle = "#ff6a5e";
      ctx.lineWidth = 4.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x - 13, y - 13);
      ctx.lineTo(x + 13, y + 13);
      ctx.moveTo(x + 13, y - 13);
      ctx.lineTo(x - 13, y + 13);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  // the hint: a breathing ring that shrinks onto the difference
  if (state.hintTarget && now < state.hintUntil) {
    const d = state.hintTarget;
    const left = (state.hintUntil - now) / 3200;
    const r = 30 + left * 62 + Math.sin(now / 160) * 5;
    for (const ox of [LEFT_X, RIGHT_X]) {
      ctx.beginPath();
      ctx.arc(ox + d.x, PANEL_Y + d.y, r, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(127,216,201,0.95)";
      ctx.lineWidth = 4.5;
      ctx.setLineDash([10, 8]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }
  // mirrored lens cursor: the same ring on both paintings
  if (state.cursorSeen && !state.overlay) {
    for (const ox of [LEFT_X, RIGHT_X]) {
      const x = ox + state.cursor.x;
      const y = PANEL_Y + state.cursor.y;
      ctx.beginPath();
      ctx.arc(x, y, 21, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255,243,196,0.95)";
      ctx.lineWidth = 2.6;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y, 25, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(30,20,60,0.5)";
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.strokeStyle = "rgba(255,243,196,0.8)";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(x - 30, y); ctx.lineTo(x - 13, y);
      ctx.moveTo(x + 13, y); ctx.lineTo(x + 30, y);
      ctx.moveTo(x, y - 30); ctx.lineTo(x, y - 13);
      ctx.moveTo(x, y + 13); ctx.lineTo(x, y + 30);
      ctx.stroke();
    }
  }
}

function drawBottomBar(now) {
  // the counter the whole game hangs on
  panelPath(28, 614, 300, 76, 18);
  ctx.fillStyle = "rgba(232,168,60,0.16)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,214,150,0.6)";
  ctx.lineWidth = 2;
  ctx.stroke();
  text(`${remaining()}`, 84, 652, 52, GOLD, "center", "bold");
  text(remaining() === 1 ? "difference\nstill hiding" : "differences\nstill hiding", 196, 652, 19, INK, "center");
  // found dots
  const total = chapter().diffs.length;
  for (let i = 0; i < total; i++) {
    const x = 356 + i * 30;
    ctx.beginPath();
    ctx.arc(x, 652, 10, 0, Math.PI * 2);
    if (i < state.found.size) {
      ctx.fillStyle = GOLD;
      ctx.fill();
      text("✓", x, 653, 12, "#2c1c08", "center", "bold");
    } else {
      ctx.strokeStyle = "rgba(255,214,150,0.55)";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }
  drawButton(736, 626, 150, 52, `💡 Hint ×${state.hints}`, () => useHint(performance.now()));
  drawButton(898, 626, 104, 52, "❚❚ Pause", () => { if (!state.overlay) state.overlay = "pause"; });
  drawButton(1014, 626, 112, 52, "↻ Restart", () => { if (!state.overlay) startChapter(state.chapter); });
  drawButton(1138, 626, 114, 52, isMuted() ? "🔇 Sound" : "🔊 Sound", () => setMuted(!isMuted()));
  if (now < state.toastUntil && state.toast) {
    ctx.font = font(19, "bold");
    const w = ctx.measureText(state.toast).width + 44;
    panelPath(640 - w / 2, 604 - 46, w, 40, 20);
    ctx.fillStyle = "rgba(24,18,54,0.88)";
    ctx.fill();
    ctx.strokeStyle = "rgba(255,214,150,0.55)";
    ctx.lineWidth = 1.6;
    ctx.stroke();
    text(state.toast, 640, 604 - 25, 19, INK, "center", "bold");
  }
}

function drawParticles(now, dt) {
  state.particles = state.particles.filter((p) => now - p.born < p.life);
  for (const p of state.particles) {
    if (!state.frozen) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += (p.confetti ? 26 : 300) * dt;
      if (p.confetti) p.x += Math.sin(now / 300 + p.r * 9) * 0.7;
    }
    const age = (now - p.born) / p.life;
    ctx.globalAlpha = Math.max(0, 1 - age);
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.colour;
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawPlay(now, t, dt) {
  drawTopBar();
  ctx.save();
  if (now < state.shakeUntil && !state.frozen) {
    ctx.translate(Math.sin(now / 22) * 5, 0);
  }
  paintScene(state.chapter, false, LEFT_X, PANEL_Y, PANEL_W, t);
  paintScene(state.chapter, true, RIGHT_X, PANEL_Y, PANEL_W, t);
  text("THE FIRST LANTERN", LEFT_X + 16, PANEL_Y + 24, 15, "rgba(255,243,196,0.92)", "left", "bold");
  text("THE SECOND LANTERN", RIGHT_X + PANEL_W - 16, PANEL_Y + 24, 15, "rgba(255,243,196,0.92)", "right", "bold");
  drawMarkers(now);
  ctx.restore();
  drawBottomBar(now);
  drawParticles(now, dt);
  if (state.overlay) drawOverlay(now);
}

function overlayCard(w, h) {
  ctx.fillStyle = "rgba(10,8,32,0.62)";
  ctx.fillRect(0, 0, W, H);
  const x = (W - w) / 2;
  const y = (H - h) / 2;
  panelPath(x, y, w, h, 24);
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, "#2e2560");
  g.addColorStop(1, "#1e1850");
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = "rgba(255,214,150,0.65)";
  ctx.lineWidth = 2.4;
  ctx.stroke();
  return { x, y };
}

function starRow(cx, y, earned) {
  for (let i = 0; i < 3; i++) {
    text(i < earned ? "★" : "☆", cx + (i - 1) * 58, y, 46, i < earned ? GOLD : "rgba(247,236,210,0.35)", "center");
  }
}

function drawOverlay() {
  if (state.overlay === "pause") {
    const { y } = overlayCard(460, 330);
    text("Paused", 640, y + 62, 40, INK, "center", "bold");
    text("The lanterns wait. The clock is stopped.", 640, y + 108, 18, "rgba(247,236,210,0.8)", "center");
    drawButton(520, y + 142, 240, 54, "▶  Keep hunting", () => { state.overlay = null; }, true);
    drawButton(520, y + 210, 240, 54, "Chapters", () => { state.screen = "chapters"; state.overlay = null; });
    return;
  }
  if (state.overlay === "win") {
    const { y } = overlayCard(560, 430);
    text("Chapter cleared!", 640, y + 58, 42, GOLD, "center", "bold");
    starRow(640, y + 118, state.earnedStars || 1);
    text(`All ${chapter().diffs.length} differences found in ${chapter().title}`, 640, y + 166, 19, INK, "center");
    text(`Time bonus +${state.timeBonus || 0}   ·   Mistakes ${state.mistakes}   ·   Hints ${state.hintsUsed}`, 640, y + 200, 17.5, "rgba(247,236,210,0.85)", "center");
    text(`Score ${state.score}`, 640, y + 238, 30, INK, "center", "bold");
    if (state.chapter < 5) {
      drawButton(430, y + 278, 200, 56, "↻ Replay", () => startChapter(state.chapter));
      drawButton(650, y + 278, 200, 56, "Next chapter ▶", () => nextChapter(), true);
    } else {
      text("You have lit every lantern in the book. ✦", 640, y + 272, 19, GOLD, "center", "bold");
      drawButton(430, y + 300, 200, 56, "↻ Replay", () => startChapter(state.chapter));
      drawButton(650, y + 300, 200, 56, "Chapters", () => { state.screen = "chapters"; state.overlay = null; }, true);
    }
    return;
  }
  if (state.overlay === "lose") {
    const { y } = overlayCard(560, 400);
    text(state.hearts <= 0 ? "Out of hearts" : "The lanterns went out", 640, y + 62, 40, "#ff9d8a", "center", "bold");
    text(`${remaining()} ${remaining() === 1 ? "difference was" : "differences were"} still hiding in ${chapter().title}.`, 640, y + 116, 19, INK, "center");
    text("Study the pair, breathe, and hunt again —", 640, y + 152, 18, "rgba(247,236,210,0.85)", "center");
    text("the differences never move.", 640, y + 180, 18, "rgba(247,236,210,0.85)", "center");
    text(`Found ${state.found.size} of ${chapter().diffs.length}   ·   Score ${state.score}`, 640, y + 226, 20, INK, "center", "bold");
    drawButton(430, y + 268, 200, 56, "Chapters", () => { state.screen = "chapters"; state.overlay = null; });
    drawButton(650, y + 268, 200, 56, "↻ Try again", () => startChapter(state.chapter), true);
  }
}

function drawTitle(t) {
  text("✦", 640, 66, 30, GOLD, "center");
  text("THE TWIN LANTERNS", 640, 116, 62, INK, "center", "bold");
  text("a spot-the-difference storybook in six chapters", 640, 158, 21, "rgba(247,236,210,0.85)", "center");
  // a living preview: the night market, both lanterns lit
  paintScene(1, false, 196, 196, 428, t);
  paintScene(1, true, 656, 196, 428, t);
  text("two paintings · a handful of lies between them", 640, 196 + 428 * (PANEL_H / PANEL_W) + 30, 18, "rgba(247,236,210,0.8)", "center");
  drawButton(452, 616, 180, 56, "▶  Play", () => startChapter(Math.min(state.unlocked, 5)), true);
  drawButton(648, 616, 180, 56, "Chapters", () => { state.screen = "chapters"; });
  text("Click a difference on either painting · Arrows + Enter steer the lens · H hint · P pause", 640, 700, 15.5, "rgba(247,236,210,0.65)", "center");
}

function drawChapters(t) {
  text("Choose a chapter", 640, 58, 42, INK, "center", "bold");
  text("Each painting hides more lies than the last. Finish one to light the next lantern.", 640, 96, 18, "rgba(247,236,210,0.82)", "center");
  CHAPTERS.forEach((ch, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 66 + col * 396;
    const y = 128 + row * 262;
    const locked = i > state.unlocked;
    panelPath(x, y, 368, 240, 18);
    ctx.fillStyle = "rgba(255,236,200,0.07)";
    ctx.fill();
    ctx.strokeStyle = locked ? "rgba(255,214,150,0.22)" : "rgba(255,214,150,0.55)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.save();
    if (locked) ctx.globalAlpha = 0.45;
    paintScene(i, false, x + 16, y + 30, 212, t);
    ctx.restore();
    text(`CHAPTER ${i + 1}`, x + 244, y + 52, 14, GOLD, "left", "bold");
    const words = ch.title.split(" ");
    const titleLines = [""];
    ctx.font = font(20, "bold");
    for (const word of words) {
      const trial = (titleLines[titleLines.length - 1] + " " + word).trim();
      if (ctx.measureText(trial).width <= 118) titleLines[titleLines.length - 1] = trial;
      else titleLines.push(word);
    }
    titleLines.forEach((line, li) => {
      text(line, x + 244, y + 78 + li * 27, 20, INK, "left", "bold");
    });
    text(locked ? "🔒 locked" : `${ch.diffs.length} differences`, x + 244, y + 146, 16.5, "rgba(247,236,210,0.85)");
    text(locked ? "finish the one before" : `⏱ ${formatTime(ch.time)}`, x + 244, y + 170, 15, "rgba(247,236,210,0.7)");
    const earned = state.stars[i] || 0;
    for (let s = 0; s < 3; s++) {
      text(s < earned ? "★" : "☆", x + 254 + s * 28, y + 204, 22,
        s < earned ? GOLD : "rgba(247,236,210,0.3)", "center");
    }
    if (!locked) buttons.push({ x, y, w: 368, h: 240, action: () => startChapter(i) });
  });
  drawButton(550, 664, 180, 48, "←  Title", () => { state.screen = "title"; });
}

// --------------------------------------------------------------------- loop
let lastNow = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastNow) / 1000);
  lastNow = now;
  const t = state.frozen ? 2.4 : now / 1000;
  buttons = [];
  drawBackdrop(t);
  if (state.screen === "title") drawTitle(t);
  else if (state.screen === "chapters") drawChapters(t);
  else {
    if (!state.overlay && !state.frozen) {
      state.timeLeft -= dt;
      const whole = Math.ceil(state.timeLeft);
      if (whole <= 10 && whole > 0 && whole !== state.lastTickSecond) {
        state.lastTickSecond = whole;
        playTick();
      }
      if (state.timeLeft <= 0) {
        state.timeLeft = 0;
        loseChapter();
      }
    }
    drawPlay(now, t, dt);
  }
  requestAnimationFrame(frame);
}

// Screenshot poses (?shot=cover|reef|chapters|finale): real game states,
// posed mid-hunt so a still frame shows markers, counter and clock at once.
function poseShot(name) {
  const now = performance.now();
  state.frozen = true;
  state.unlocked = 5;
  if (name === "chapters") {
    state.screen = "chapters";
    state.stars = [3, 3, 2, 2, 0, 0];
    return;
  }
  if (name === "cover") {
    startChapter(1);
    for (const id of ["moon", "lantern", "sign", "bowls"]) {
      state.found.add(id);
      state.foundAt.set(id, now - 4000);
    }
    state.score = 475;
    state.streak = 4;
    state.timeLeft = 108;
    state.cursor = { x: 330, y: 446 };
    state.cursorSeen = true;
    state.toast = "Found: a bowl from the stack  +175";
    state.toastUntil = now + 60000;
    return;
  }
  if (name === "reef") {
    startChapter(3);
    for (const id of ["school", "angel", "turtleband", "starfish", "octopus"]) {
      state.found.add(id);
      state.foundAt.set(id, now - 4000);
    }
    state.score = 650;
    state.streak = 5;
    state.hearts = 4;
    state.hints = 2;
    state.hintsUsed = 1;
    state.timeLeft = 96;
    state.cursor = { x: 404, y: 478 };
    state.cursorSeen = true;
    state.hintTarget = chapter().diffs.find((d) => d.id === "coins");
    state.hintUntil = now + 2600;
    state.toast = "The lantern glows near one difference…";
    state.toastUntil = now + 60000;
    return;
  }
  if (name === "finale") {
    startChapter(5);
    for (const d of chapter().diffs) {
      state.found.add(d.id);
      state.foundAt.set(d.id, now - 4000);
    }
    state.score = 1980;
    state.timeLeft = 74;
    state.earnedStars = 3;
    state.timeBonus = 370;
    state.overlay = "win";
    state.toastUntil = 0;
  }
}

const shot = new URLSearchParams(location.search).get("shot");
if (shot) poseShot(shot);
requestAnimationFrame(frame);
