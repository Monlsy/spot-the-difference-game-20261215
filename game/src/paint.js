// paint.js — the brush box. Every scene is painted with these small vector
// primitives on a 590x500 panel, so the left and right pictures are the same
// painting with a handful of deliberate changes, never two raster images.

export const PANEL_W = 590;
export const PANEL_H = 500;

// Deterministic pseudo-random stream, so a scene's stars, windows and waves
// land in exactly the same place on both panels and on every frame.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function skyGradient(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function poly(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, stroke, width = 2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.stroke();
}

// A soft radial glow, used for suns, moons, lamps and lanterns.
export function glow(ctx, x, y, r, colour) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, colour);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

export function cloud(ctx, x, y, scale, fill) {
  ellipse(ctx, x, y, 46 * scale, 17 * scale, fill);
  ellipse(ctx, x - 30 * scale, y + 5 * scale, 32 * scale, 13 * scale, fill);
  ellipse(ctx, x + 32 * scale, y + 5 * scale, 34 * scale, 14 * scale, fill);
  ellipse(ctx, x + 2 * scale, y - 11 * scale, 30 * scale, 15 * scale, fill);
}

export function starField(ctx, seed, count, top, bottom, colour = "#ffffff") {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * PANEL_W;
    const y = top + rnd() * (bottom - top);
    const r = 0.8 + rnd() * 1.7;
    ctx.globalAlpha = 0.35 + rnd() * 0.65;
    circle(ctx, x, y, r, colour);
    if (r > 2.1) {
      line(ctx, x - 5, y, x + 5, y, colour, 1);
      line(ctx, x, y - 5, x, y + 5, colour, 1);
    }
  }
  ctx.globalAlpha = 1;
}

// A crescent moon: a lit disc with a sky-coloured disc bitten out of it.
export function crescent(ctx, x, y, r, lit, bite, biteDx = 0.42) {
  glow(ctx, x, y, r * 3.1, "rgba(255,240,190,0.28)");
  circle(ctx, x, y, r, lit);
  circle(ctx, x + r * biteDx, y - r * 0.18, r * 0.86, bite);
}

export function bird(ctx, x, y, scale, stroke) {
  ctx.beginPath();
  ctx.arc(x - 9 * scale, y, 9 * scale, Math.PI * 1.08, Math.PI * 1.92);
  ctx.arc(x + 9 * scale, y, 9 * scale, Math.PI * 1.08, Math.PI * 1.92);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2.2 * scale;
  ctx.lineCap = "round";
  ctx.stroke();
}

// One pine: trunk plus three stacked, slightly drooping tiers.
export function pine(ctx, x, y, h, dark, light) {
  rect(ctx, x - h * 0.03, y - h * 0.16, h * 0.06, h * 0.16, "#4a3220");
  const tiers = [[0.34, 0.18], [0.27, 0.42], [0.19, 0.64]];
  for (const [halfW, base] of tiers) {
    poly(ctx, [
      [x - h * halfW, y - h * base],
      [x + h * halfW, y - h * base],
      [x, y - h * (base + 0.38)],
    ], dark);
    poly(ctx, [
      [x, y - h * base],
      [x + h * halfW, y - h * base],
      [x, y - h * (base + 0.38)],
    ], light);
  }
}

// A round-canopied tree with a few highlight blobs.
export function roundTree(ctx, x, y, h, dark, light, seed = 7) {
  rect(ctx, x - 4, y - h * 0.42, 8, h * 0.42, "#5a3d24");
  line(ctx, x, y - h * 0.36, x - h * 0.2, y - h * 0.58, "#5a3d24", 5);
  line(ctx, x, y - h * 0.4, x + h * 0.18, y - h * 0.62, "#5a3d24", 5);
  const rnd = seeded(seed);
  circle(ctx, x, y - h * 0.72, h * 0.3, dark);
  circle(ctx, x - h * 0.22, y - h * 0.58, h * 0.2, dark);
  circle(ctx, x + h * 0.22, y - h * 0.58, h * 0.2, dark);
  for (let i = 0; i < 9; i++) {
    const a = rnd() * Math.PI * 2;
    const d = rnd() * h * 0.24;
    circle(ctx, x + Math.cos(a) * d, y - h * 0.68 + Math.sin(a) * d * 0.7, h * 0.07, light);
  }
}

// Rows of lit and dark windows on a building face.
export function windows(ctx, x, y, cols, rows, dx, dy, w, h, seed, litRatio, lit, dark) {
  const rnd = seeded(seed);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const on = rnd() < litRatio;
      roundRect(ctx, x + c * dx, y + r * dy, w, h, 2, on ? lit : dark);
    }
  }
}

// Horizontal shimmer dashes on water, denser near the light source.
export function waterShimmer(ctx, seed, top, colour, count = 90) {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const y = top + rnd() * (PANEL_H - top - 6);
    const x = rnd() * PANEL_W;
    const len = 8 + rnd() * 30;
    ctx.globalAlpha = 0.12 + rnd() * 0.4;
    line(ctx, x, y, x + len, y, colour, 2);
  }
  ctx.globalAlpha = 1;
}

// A hanging paper lantern with ribs and a tassel.
export function lantern(ctx, x, y, r, body, rib, glowColour) {
  glow(ctx, x, y, r * 2.6, glowColour);
  ellipse(ctx, x, y, r * 0.82, r, body);
  ctx.strokeStyle = rib;
  ctx.lineWidth = 1.4;
  for (const t of [-0.55, -0.28, 0, 0.28, 0.55]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(t) * r * 1.45 + 1.5, r, 0, 0, Math.PI * 2);
    ctx.globalAlpha = 0.5;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  rect(ctx, x - r * 0.34, y - r - 4, r * 0.68, 6, "#8a5a1e");
  rect(ctx, x - r * 0.34, y + r - 2, r * 0.68, 6, "#8a5a1e");
  line(ctx, x, y + r + 4, x, y + r + 16, "#d8a03c", 2.5);
  circle(ctx, x, y + r + 19, 3.4, "#d8a03c");
}

// A simple sitting cat silhouette with ears and a curled tail.
export function cat(ctx, x, y, s, fill) {
  ellipse(ctx, x, y, 15 * s, 11 * s, fill);
  circle(ctx, x + 10 * s, y - 13 * s, 9 * s, fill);
  poly(ctx, [[x + 3 * s, y - 19 * s], [x + 6 * s, y - 28 * s], [x + 10 * s, y - 20 * s]], fill);
  poly(ctx, [[x + 12 * s, y - 20 * s], [x + 17 * s, y - 28 * s], [x + 18 * s, y - 18 * s]], fill);
  ctx.beginPath();
  ctx.arc(x - 15 * s, y - 2 * s, 10 * s, Math.PI * 0.4, Math.PI * 1.5);
  ctx.strokeStyle = fill;
  ctx.lineWidth = 4.5 * s;
  ctx.lineCap = "round";
  ctx.stroke();
}

// A striped awning: alternating bands with a scalloped hem.
export function awning(ctx, x, y, w, h, colourA, colourB, bands = 8) {
  const bw = w / bands;
  for (let i = 0; i < bands; i++) {
    poly(ctx, [
      [x + i * bw, y], [x + (i + 1) * bw, y],
      [x + (i + 1) * bw + 7, y + h], [x + i * bw + 7, y + h],
    ], i % 2 ? colourB : colourA);
    circle(ctx, x + i * bw + bw / 2 + 7, y + h, bw / 2, i % 2 ? colourB : colourA);
  }
}

// A string of festoon bulbs sagging between two points; `outAt` darkens one.
export function festoon(ctx, x1, y1, x2, y2, sag, count, palette, outAt = -1, seed = 3) {
  const rnd = seeded(seed);
  ctx.beginPath();
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const x = x1 + (x2 - x1) * t;
    const y = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = "rgba(20,14,30,0.85)";
  ctx.lineWidth = 2;
  ctx.stroke();
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const x = x1 + (x2 - x1) * t;
    const y = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag;
    const colour = palette[Math.floor(rnd() * palette.length)];
    line(ctx, x, y, x, y + 7, "rgba(20,14,30,0.9)", 2);
    if (i === outAt) {
      circle(ctx, x, y + 13, 6, "#3a3550");
    } else {
      glow(ctx, x, y + 13, 17, "rgba(255,205,110,0.35)");
      circle(ctx, x, y + 13, 6, colour);
      circle(ctx, x - 2, y + 11, 2, "rgba(255,255,255,0.85)");
    }
  }
}
