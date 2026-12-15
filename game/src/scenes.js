// scenes.js — six painted chapters. Each painter draws one picture on a
// 590x500 panel; called with an empty set it paints the left picture, called
// with the chapter's difference ids it paints the right one. A difference is
// therefore a single named change inside the painting (a colour swapped, an
// object gone, a count altered), and its click target sits on that change.

import {
  PANEL_W, PANEL_H, seeded, skyGradient, circle, ellipse, rect, roundRect,
  poly, line, glow, cloud, starField, crescent, bird, pine, roundTree,
  windows, waterShimmer, lantern, cat, awning, festoon,
} from "./paint.js";

// ---------------------------------------------------------------- chapter 1
// Harbor at Dawn: lighthouse, fishing boats, gulls over a waking port.
function paintHarbor(ctx, diff, t) {
  skyGradient(ctx, [[0, "#7fb2dd"], [0.45, "#f6c98b"], [0.72, "#f9e3b0"], [1, "#f2d492"]]);
  glow(ctx, 452, 128, 130, "rgba(255,214,130,0.75)");
  circle(ctx, 452, 128, diff.has("sun") ? 30 : 38, "#fff3c4");
  cloud(ctx, 110, 66, 1.05, "rgba(255,244,224,0.92)");
  cloud(ctx, 300, 44, 0.8, "rgba(255,240,216,0.85)");
  cloud(ctx, 520, 210, 0.7, "rgba(255,238,210,0.7)");
  // distant headland
  poly(ctx, [[0, 300], [90, 252], [210, 282], [320, 300], [320, 340], [0, 340]], "#6d87a8");
  poly(ctx, [[380, 306], [500, 268], [590, 292], [590, 340], [380, 340]], "#7d97b5");
  // sea
  const sea = ctx.createLinearGradient(0, 322, 0, PANEL_H);
  sea.addColorStop(0, "#4e86b4");
  sea.addColorStop(1, "#2c5a86");
  ctx.fillStyle = sea;
  ctx.fillRect(0, 322, PANEL_W, PANEL_H - 322);
  // sun path on the water
  const rndPath = seeded(41);
  for (let i = 0; i < 42; i++) {
    const y = 330 + rndPath() * 160;
    const spread = 14 + (y - 330) * 0.32;
    const x = 452 + (rndPath() - 0.5) * 2 * spread;
    ctx.globalAlpha = 0.25 + rndPath() * 0.5;
    line(ctx, x - 12 - rndPath() * 18, y, x + 12 + rndPath() * 18, y, "#ffd98a", 2.4);
  }
  ctx.globalAlpha = 1;
  waterShimmer(ctx, 9, 330, "#bcd9ee", 60);
  // quay
  rect(ctx, 0, 452, 250, 48, "#8a6a4e");
  rect(ctx, 0, 452, 250, 8, "#a37f5c");
  for (let i = 0; i < 6; i++) rect(ctx, 14 + i * 42, 470, 26, 4, "rgba(60,40,24,0.35)");
  // lighthouse on its rock
  poly(ctx, [[52, 452], [78, 402], [150, 402], [176, 452]], "#5d6b7c");
  poly(ctx, [[78, 402], [150, 402], [164, 452], [96, 452]], "#6e7f93");
  const stripe = diff.has("lighthouse") ? "#2e7f86" : "#c8452c";
  poly(ctx, [[96, 402], [132, 402], [128, 348], [100, 348]], "#f7f1e2");
  poly(ctx, [[100, 348], [128, 348], [125, 310], [103, 310]], stripe);
  poly(ctx, [[103, 310], [125, 310], [123, 278], [105, 278]], "#f7f1e2");
  poly(ctx, [[105, 278], [123, 278], [121, 252], [107, 252]], stripe);
  rect(ctx, 100, 240, 28, 14, "#33404f");
  roundRect(ctx, 105, 216, 18, 26, 3, "#ffd76e");
  glow(ctx, 114, 229, 42, "rgba(255,215,110,0.55)");
  poly(ctx, [[98, 216], [130, 216], [114, 196]], "#33404f");
  roundRect(ctx, 109, 326, 10, 16, 4, "#33404f");
  // keeper's cottage
  rect(ctx, 168, 398, 74, 54, "#f2e4c8");
  poly(ctx, [[160, 398], [250, 398], [205, 366]], "#a8502f");
  rect(ctx, 196, 418, 18, 34, "#6b4426");
  roundRect(ctx, 176, 410, 14, 14, 2, diff.has("cottage") ? "#5b6b7a" : "#ffd76e");
  roundRect(ctx, 220, 410, 14, 14, 2, "#ffd76e");
  // crates and barrels on the quay
  rect(ctx, 18, 420, 30, 30, "#b0814f");
  rect(ctx, 18, 420, 30, 6, "#96693c");
  rect(ctx, 50, 430, 24, 22, "#c1915c");
  ellipse(ctx, 262, 440, 13, 16, "#7a5230");
  rect(ctx, 249, 432, 26, 4, "#5d3d22");
  rect(ctx, 249, 444, 26, 4, "#5d3d22");
  // big fishing boat, centre
  const bob = Math.sin(t * 1.3) * 2.5;
  ctx.save();
  ctx.translate(0, bob);
  poly(ctx, [[268, 408], [392, 408], [368, 442], [292, 442]], "#8a3b2a");
  poly(ctx, [[268, 408], [392, 408], [386, 420], [276, 420]], "#e8dcc2");
  rect(ctx, 316, 372, 44, 36, "#f2e4c8");
  poly(ctx, [[310, 372], [366, 372], [338, 352]], "#5d6b7c");
  roundRect(ctx, 326, 382, 12, 12, 2, "#ffd76e");
  roundRect(ctx, 344, 382, 12, 12, 2, "#ffd76e");
  line(ctx, 300, 408, 300, 292, "#5a3d24", 4);
  poly(ctx, [[304, 300], [304, 398], [356, 398]], "#fdf6e3");
  if (!diff.has("sail")) poly(ctx, [[304, 338], [304, 362], [330, 362]], "#c8452c");
  poly(ctx, [[296, 306], [296, 396], [262, 396]], "#f3e2b8");
  if (!diff.has("flag")) {
    poly(ctx, [[300, 292], [330, 298], [300, 306]], "#2e7f86");
  }
  ctx.restore();
  // small rowing boat, right
  ctx.save();
  ctx.translate(0, Math.sin(t * 1.3 + 2) * 2);
  poly(ctx, [[452, 446], [540, 446], [522, 468], [470, 468]], "#2e6f7e");
  rect(ctx, 452, 446, 88, 6, "#e8dcc2");
  line(ctx, 496, 446, 496, 398, "#5a3d24", 3.5);
  poly(ctx, [[499, 402], [499, 442], [530, 442]], "#fdf6e3");
  ctx.restore();
  // buoy
  const buoy = diff.has("buoy") ? "#2e7f86" : "#e2543e";
  poly(ctx, [[408, 478], [428, 478], [418, 448]], buoy);
  rect(ctx, 404, 478, 28, 7, "#33404f");
  circle(ctx, 418, 446, 4.5, "#ffd76e");
  ellipse(ctx, 418, 490, 26, 5, "rgba(255,255,255,0.35)");
  // gulls
  bird(ctx, 196, 118, 1, "#3c4c5e");
  bird(ctx, 248, 92, 0.8, "#3c4c5e");
  bird(ctx, 150, 152, 0.7, "#54687c");
  if (diff.has("gull")) bird(ctx, 356, 150, 0.9, "#3c4c5e");
  bird(ctx, 520, 96, 0.75, "#54687c");
}

// ---------------------------------------------------------------- chapter 2
// The Night Market: lanterns, stalls and one cat who owns the street.
function paintMarket(ctx, diff, t) {
  skyGradient(ctx, [[0, "#1d1b45"], [0.55, "#3a2a63"], [1, "#5b3560"]]);
  starField(ctx, 12, 90, 8, 210);
  if (diff.has("moon")) {
    circle(ctx, 508, 70, 27, "#f7ead0");
    circle(ctx, 498, 62, 5, "#e3d2ac");
    circle(ctx, 518, 82, 4, "#e3d2ac");
    glow(ctx, 508, 70, 80, "rgba(255,240,190,0.3)");
  } else {
    crescent(ctx, 508, 70, 27, "#f7ead0", "#26204e");
  }
  // rooftops behind
  poly(ctx, [[0, 250], [70, 196], [150, 250]], "#241d47");
  poly(ctx, [[120, 250], [220, 186], [320, 250]], "#2a2152");
  poly(ctx, [[300, 250], [420, 192], [540, 250]], "#241d47");
  poly(ctx, [[470, 250], [545, 202], [590, 232], [590, 250]], "#2a2152");
  windows(ctx, 176, 214, 4, 1, 26, 20, 11, 13, 5, 0.75, "#ffd76e", "#171233");
  windows(ctx, 372, 216, 4, 1, 26, 20, 11, 13, 6, 0.7, "#ffd76e", "#171233");
  // street
  const street = ctx.createLinearGradient(0, 398, 0, PANEL_H);
  street.addColorStop(0, "#4a3358");
  street.addColorStop(1, "#2e2140");
  ctx.fillStyle = street;
  ctx.fillRect(0, 398, PANEL_W, PANEL_H - 398);
  const rndCobble = seeded(23);
  for (let i = 0; i < 70; i++) {
    ellipse(ctx, rndCobble() * PANEL_W, 408 + rndCobble() * 86,
      12 + rndCobble() * 16, 4 + rndCobble() * 4, "rgba(255,220,170,0.07)");
  }
  // festoon strings overhead
  festoon(ctx, -6, 96, 300, 66, 54, 9, ["#ffd76e", "#ff9d76", "#ffe9a8"], diff.has("bulb") ? 4 : -1, 31);
  festoon(ctx, 292, 62, 596, 104, 58, 9, ["#ffd76e", "#ffb3c8", "#ffe9a8"], -1, 37);
  // left stall: noodles
  rect(ctx, 34, 300, 168, 104, "#6e4630");
  rect(ctx, 34, 300, 168, 12, "#8a5a3a");
  awning(ctx, 22, 252, 196, 34, "#c8452c", "#f2e4c8", 8);
  line(ctx, 34, 252, 34, 404, "#4a3220", 5);
  line(ctx, 202, 252, 202, 404, "#4a3220", 5);
  // steaming pot
  ellipse(ctx, 84, 356, 30, 12, "#39424f");
  rect(ctx, 54, 356, 60, 30, "#4c5866");
  ellipse(ctx, 84, 386, 30, 8, "#39424f");
  for (const dx of [-14, 0, 14]) {
    ctx.beginPath();
    ctx.arc(84 + dx, 330 + Math.sin(t * 2 + dx) * 3, 8, Math.PI * 0.15, Math.PI * 1.15);
    ctx.strokeStyle = "rgba(255,255,255,0.55)";
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  // stacked bowls — one stack loses a bowl
  const bowls = diff.has("bowls") ? 3 : 4;
  for (let i = 0; i < bowls; i++) {
    poly(ctx, [[140, 388 - i * 11], [172, 388 - i * 11], [165, 378 - i * 11], [147, 378 - i * 11]], "#e8f0f2");
    rect(ctx, 140, 386 - i * 11, 32, 3, "#2e7f86");
  }
  // hanging sign with a painted fish / star
  rect(ctx, 96, 196, 46, 58, "#f2e4c8");
  rect(ctx, 96, 196, 46, 58, "rgba(0,0,0,0)");
  ctx.strokeStyle = "#8a5a1e";
  ctx.lineWidth = 3;
  ctx.strokeRect(96, 196, 46, 58);
  if (diff.has("sign")) {
    poly(ctx, [[119, 208], [126, 224], [142, 224], [130, 234], [134, 248], [119, 239], [104, 248], [108, 234], [96, 224], [112, 224]], "#d8a03c");
  } else {
    ellipse(ctx, 119, 226, 17, 9, "#c8452c");
    poly(ctx, [[104, 226], [92, 216], [92, 236]], "#c8452c");
    circle(ctx, 128, 223, 2.6, "#f2e4c8");
  }
  // jars of pickles and a menu board inside the noodle stall
  for (let i = 0; i < 4; i++) {
    roundRect(ctx, 118 + i * 22, 322, 16, 24, 4, ["#a8c256", "#e2703a", "#f2c14a", "#d8556a"][i]);
    rect(ctx, 118 + i * 22, 318, 16, 6, "#5d4630");
  }
  rect(ctx, 44, 318, 30, 40, "#f2e4c8");
  for (let i = 0; i < 4; i++) rect(ctx, 49, 325 + i * 8, 20 - (i % 2) * 6, 3, "#8a5a3a");
  // scales and a price board at the fruit stall
  line(ctx, 526, 330, 526, 306, "#39424f", 3.5);
  line(ctx, 500, 312, 552, 312, "#39424f", 3.5);
  poly(ctx, [[488, 330], [512, 330], [500, 316]], "#d8a03c");
  poly(ctx, [[540, 330], [564, 330], [552, 316]], "#d8a03c");
  rect(ctx, 404, 322, 34, 26, "#f2e4c8");
  for (let i = 0; i < 3; i++) rect(ctx, 409, 328 + i * 7, 24 - (i % 2) * 7, 3, "#8a5a3a");
  // centre lantern pole
  line(ctx, 295, 404, 295, 150, "#33261a", 6);
  line(ctx, 252, 158, 338, 158, "#33261a", 5);
  const sway = Math.sin(t * 1.6) * 3;
  lantern(ctx, 262 + sway, 196, 24, diff.has("lantern") ? "#2e9e8f" : "#e2543e", "#7e2418", "rgba(255,150,90,0.4)");
  lantern(ctx, 328 - sway, 196, 24, "#f2b04a", "#8a5a1e", "rgba(255,205,110,0.4)");
  lantern(ctx, 295, 252, 19, "#ff8fab", "#8a3a54", "rgba(255,160,190,0.35)");
  // right stall: fruit
  rect(ctx, 392, 306, 168, 98, "#5d4030");
  rect(ctx, 392, 306, 168, 12, "#7a5238");
  awning(ctx, 380, 258, 196, 34, diff.has("awning") ? "#2e7f86" : "#3f7a4a", "#f2e4c8", 8);
  line(ctx, 392, 258, 392, 404, "#4a3220", 5);
  line(ctx, 560, 258, 560, 404, "#4a3220", 5);
  // fruit crates
  const crate = (x, y, fruit, seed) => {
    rect(ctx, x, y, 66, 30, "#9a6c40");
    rect(ctx, x, y, 66, 6, "#7a5230");
    const rnd = seeded(seed);
    for (let i = 0; i < 8; i++) {
      circle(ctx, x + 9 + (i % 4) * 16 + rnd() * 4, y - 4 - Math.floor(i / 4) * 13, 8.5, fruit);
      circle(ctx, x + 6 + (i % 4) * 16, y - 8 - Math.floor(i / 4) * 13, 2.4, "rgba(255,255,255,0.5)");
    }
  };
  crate(402, 352, "#f28c3c", 51);
  crate(480, 352, "#c8452c", 53);
  crate(440, 392, "#a8c256", 57);
  // paper parasol leaning on the stall
  poly(ctx, [[556, 404], [512, 330], [572, 322]], diff.has("parasol") ? "#e88bb0" : "#e8dcc2");
  line(ctx, 556, 404, 542, 326, "#6b4426", 4);
  // the cat, unless it has wandered off
  if (!diff.has("cat")) cat(ctx, 330, 448, 1.15, "#1c1830");
  // stools and a spilled basket
  rect(ctx, 232, 438, 34, 8, "#8a5a3a");
  rect(ctx, 238, 446, 6, 20, "#6e4630");
  rect(ctx, 254, 446, 6, 20, "#6e4630");
  poly(ctx, [[96, 472], [138, 472], [130, 446], [104, 446]], "#b0814f");
  circle(ctx, 110, 442, 8, "#f28c3c");
  circle(ctx, 126, 442, 8, "#f28c3c");
  circle(ctx, 150, 478, 8, "#f28c3c");
}

// ---------------------------------------------------------------- chapter 3
// The Alpine Observatory: domes, pines and a sky full of small print.
function paintObservatory(ctx, diff, t) {
  skyGradient(ctx, [[0, "#0e1440"], [0.6, "#23306e"], [1, "#3d4a8a"]]);
  starField(ctx, 71, 170, 6, 300);
  // milky way band
  const rndWay = seeded(73);
  for (let i = 0; i < 130; i++) {
    const u = rndWay();
    const x = 60 + u * 430;
    const y = 250 - u * 205 + (rndWay() - 0.5) * 52;
    ctx.globalAlpha = 0.1 + rndWay() * 0.5;
    circle(ctx, x, y, 0.7 + rndWay() * 1.6, "#dfe8ff");
  }
  ctx.globalAlpha = 1;
  crescent(ctx, 84, 76, 25, "#f7ead0", "#141b4a");
  // shooting star appears only on one side
  if (diff.has("meteor")) {
    line(ctx, 392, 58, 452, 96, "rgba(255,255,255,0.9)", 2.6);
    line(ctx, 404, 66, 452, 96, "rgba(180,205,255,0.55)", 4.5);
    circle(ctx, 454, 97, 3.4, "#ffffff");
    glow(ctx, 454, 97, 22, "rgba(200,220,255,0.6)");
  }
  // far peaks
  poly(ctx, [[0, 330], [110, 208], [210, 330]], "#2c3a72");
  poly(ctx, [[86, 238], [110, 208], [136, 240], [122, 232], [110, 244], [98, 232]], "#e8eefc");
  poly(ctx, [[150, 330], [300, 176], [450, 330]], "#33437e");
  poly(ctx, [[268, 212], [300, 176], [334, 214], [316, 204], [300, 220], [284, 204]], "#f2f6ff");
  poly(ctx, [[400, 330], [510, 224], [590, 300], [590, 330]], "#2c3a72");
  poly(ctx, [[488, 248], [510, 224], [534, 250], [520, 242], [508, 254], [498, 242]], "#e8eefc");
  // snowy ground
  const ground = ctx.createLinearGradient(0, 330, 0, PANEL_H);
  ground.addColorStop(0, "#cdd9f2");
  ground.addColorStop(1, "#93a8d4");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 330, PANEL_W, PANEL_H - 330);
  ellipse(ctx, 120, 430, 190, 46, "rgba(255,255,255,0.35)");
  ellipse(ctx, 480, 466, 200, 40, "rgba(255,255,255,0.3)");
  // pine forest edges
  const pines = [[26, 392, 96], [64, 404, 76], [540, 398, 104], [574, 412, 80], [104, 416, 58], [500, 420, 62]];
  for (const [x, y, h] of pines) pine(ctx, x, y, h, "#1e3a4a", "#2c5468");
  if (!diff.has("pine")) pine(ctx, 452, 438, 70, "#1e3a4a", "#2c5468");
  // main observatory
  rect(ctx, 196, 330, 150, 96, "#e6ddca");
  rect(ctx, 196, 330, 150, 10, "#cbbfa4");
  for (let i = 0; i < 5; i++) rect(ctx, 208 + i * 30, 344, 4, 82, "rgba(120,104,76,0.35)");
  // dome with its slit; the slit faces the other way on the right
  ctx.beginPath();
  ctx.arc(271, 330, 82, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = "#8fa3c4";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(271, 330, 82, Math.PI, Math.PI * 1.5);
  ctx.lineTo(271, 330);
  ctx.closePath();
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.fill();
  const slitX = diff.has("dome") ? 300 : 232;
  poly(ctx, [[slitX, 330], [slitX + 20, 330], [slitX + 12, 258], [slitX - 2, 262]], "#141b3a");
  // telescope poking out
  const scopeFlip = diff.has("dome") ? 1 : -1;
  ctx.save();
  ctx.translate(slitX + 10, 286);
  ctx.rotate(scopeFlip * -0.62);
  roundRect(ctx, -8, -52, 17, 62, 6, "#d8dee9");
  roundRect(ctx, -10, -58, 21, 12, 4, "#39424f");
  ctx.restore();
  circle(ctx, 271, 246, 5, "#ffd76e");
  glow(ctx, 271, 246, 20, "rgba(255,215,110,0.6)");
  // door and windows
  roundRect(ctx, 256, 378, 30, 48, 12, "#5d4630");
  circle(ctx, 278, 404, 3, "#ffd76e");
  roundRect(ctx, 214, 362, 20, 26, 3, "#ffd76e");
  roundRect(ctx, 308, 362, 20, 26, 3, diff.has("window") ? "#33406e" : "#ffd76e");
  line(ctx, 224, 362, 224, 388, "#8a5a1e", 2.5);
  line(ctx, 318, 362, 318, 388, "#8a5a1e", 2.5);
  // small side dome
  rect(ctx, 368, 368, 84, 58, "#ddd2ba");
  ctx.beginPath();
  ctx.arc(410, 368, 46, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = diff.has("smalldome") ? "#b06a4a" : "#7e94ba";
  ctx.fill();
  roundRect(ctx, 398, 388, 22, 38, 9, "#5d4630");
  roundRect(ctx, 376, 382, 14, 18, 2, "#ffd76e");
  // path of lanterns to the door
  const lanterns = diff.has("path") ? 3 : 4;
  for (let i = 0; i < lanterns; i++) {
    const x = 246 - i * 34;
    const y = 438 + i * 15;
    line(ctx, x, y, x, y - 22, "#39424f", 3.5);
    glow(ctx, x, y - 28, 24, "rgba(255,205,110,0.5)");
    roundRect(ctx, x - 6, y - 36, 12, 15, 3, "#ffd76e");
  }
  // astronomer's sled and skis
  poly(ctx, [[452, 462], [516, 462], [504, 476], [462, 476]], "#a8502f");
  line(ctx, 458, 482, 522, 482, "#5d4630", 4);
  line(ctx, 466, 462, 466, 482, "#5d4630", 3.5);
  line(ctx, 500, 462, 500, 482, "#5d4630", 3.5);
  roundRect(ctx, 472, 442, 30, 20, 4, "#2e7f86");
  // snowman with a scarf that changes colour
  circle(ctx, 140, 452, 26, "#f4f8ff");
  circle(ctx, 140, 412, 18, "#fbfdff");
  circle(ctx, 134, 408, 2.6, "#1c2440");
  circle(ctx, 146, 408, 2.6, "#1c2440");
  poly(ctx, [[140, 414], [158, 418], [140, 420]], "#f28c3c");
  rect(ctx, 122, 424, 36, 9, diff.has("scarf") ? "#2e9e8f" : "#c8452c");
  rect(ctx, 148, 430, 10, 24, diff.has("scarf") ? "#2e9e8f" : "#c8452c");
  line(ctx, 118, 444, 92, 424, "#5d4630", 4);
  line(ctx, 162, 444, 188, 428, "#5d4630", 4);
  circle(ctx, 140, 446, 3.2, "#1c2440");
  circle(ctx, 140, 460, 3.2, "#1c2440");
  // flag on the small dome
  line(ctx, 410, 322, 410, 292, "#39424f", 3);
  if (!diff.has("flag")) poly(ctx, [[410, 292], [436, 298], [410, 306]], "#ffd76e");
  // owl on a branch
  line(ctx, 36, 330, 96, 318, "#3a2c20", 6);
  ellipse(ctx, 66, 306, 13, 16, "#8a6a4e");
  circle(ctx, 61, 300, 5.5, "#f2e4c8");
  circle(ctx, 71, 300, 5.5, "#f2e4c8");
  if (diff.has("owl")) {
    line(ctx, 57, 300, 65, 300, "#1c1830", 2.4);
    line(ctx, 67, 300, 75, 300, "#1c1830", 2.4);
  } else {
    circle(ctx, 61, 300, 2.4, "#1c1830");
    circle(ctx, 71, 300, 2.4, "#1c1830");
  }
  poly(ctx, [[63, 306], [69, 306], [66, 311]], "#f28c3c");
  void t;
}

// ---------------------------------------------------------------- chapter 4
// The Coral Garden: a reef at noon, busy with tenants.
function fish(ctx, x, y, s, body, fin, flip = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip * s, s);
  ellipse(ctx, 0, 0, 22, 11, body);
  poly(ctx, [[-18, 0], [-34, -13], [-34, 13]], fin);
  poly(ctx, [[-2, -9], [8, -19], [12, -8]], fin);
  circle(ctx, 13, -3, 3.2, "#10222e");
  circle(ctx, 14, -4, 1.2, "#ffffff");
  ctx.beginPath();
  ctx.arc(4, 0, 9, -1.1, 1.1);
  ctx.strokeStyle = fin;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();
}

function paintReef(ctx, diff, t) {
  const water = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  water.addColorStop(0, "#3fa8c9");
  water.addColorStop(0.6, "#1f7ea8");
  water.addColorStop(1, "#155e84");
  ctx.fillStyle = water;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  // god rays
  for (let i = 0; i < 6; i++) {
    const x = 40 + i * 96 + Math.sin(t * 0.4 + i) * 8;
    poly(ctx, [[x, 0], [x + 34, 0], [x + 96, 360], [x + 30, 360]], "rgba(255,255,220,0.07)");
  }
  // distant reef silhouettes
  poly(ctx, [[0, 360], [80, 300], [170, 352], [260, 316], [360, 360], [470, 306], [590, 356], [590, 500], [0, 500]], "rgba(16,74,104,0.55)");
  // sand
  const sand = ctx.createLinearGradient(0, 420, 0, PANEL_H);
  sand.addColorStop(0, "#e8d9a8");
  sand.addColorStop(1, "#cbb37e");
  ctx.fillStyle = sand;
  ctx.beginPath();
  ctx.moveTo(0, 446);
  ctx.quadraticCurveTo(160, 418, 320, 440);
  ctx.quadraticCurveTo(470, 460, 590, 436);
  ctx.lineTo(590, 500);
  ctx.lineTo(0, 500);
  ctx.closePath();
  ctx.fill();
  // branching coral, left
  const branch = (x, y, len, angle, w, colour, depth) => {
    if (depth === 0 || len < 7) { circle(ctx, x, y, w * 0.9, colour); return; }
    const x2 = x + Math.cos(angle) * len;
    const y2 = y + Math.sin(angle) * len;
    line(ctx, x, y, x2, y2, colour, w);
    branch(x2, y2, len * 0.74, angle - 0.42, w * 0.72, colour, depth - 1);
    branch(x2, y2, len * 0.7, angle + 0.38, w * 0.72, colour, depth - 1);
  };
  branch(86, 452, 44, -Math.PI / 2, 11, "#e2703a", 4);
  branch(150, 458, 34, -Math.PI / 2 + 0.2, 9, "#d8556a", 4);
  // brain coral dome
  ellipse(ctx, 486, 448, 62, 40, "#c96f9e");
  const rndBrain = seeded(97);
  for (let i = 0; i < 26; i++) {
    const a = rndBrain() * Math.PI;
    const d = rndBrain() * 48;
    ctx.beginPath();
    ctx.arc(486 + Math.cos(a) * d, 448 - Math.sin(a) * d * 0.55, 5 + rndBrain() * 8, 0, Math.PI * 1.4);
    ctx.strokeStyle = "rgba(120,44,84,0.55)";
    ctx.lineWidth = 2.4;
    ctx.stroke();
  }
  // sea fans
  const fan = (x, y, r, colour) => {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.arc(x, y, r, Math.PI * 1.08, Math.PI * 1.92);
    ctx.closePath();
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = colour;
    ctx.fill();
    ctx.globalAlpha = 1;
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * (1.08 + i * 0.105);
      line(ctx, x, y, x + Math.cos(a) * r, y + Math.sin(a) * r, colour, 1.6);
    }
  };
  fan(238, 452, 58, "#9e6fd8");
  fan(556, 446, 46, "#e88bb0");
  // kelp strands
  const kelp = (x, h, colour, phase) => {
    ctx.beginPath();
    ctx.moveTo(x, 462);
    for (let i = 1; i <= 10; i++) {
      const y = 462 - (h * i) / 10;
      ctx.lineTo(x + Math.sin(t * 1.2 + phase + i * 0.7) * 7 * (i / 10), y);
    }
    ctx.strokeStyle = colour;
    ctx.lineWidth = 9;
    ctx.lineCap = "round";
    ctx.stroke();
  };
  kelp(30, 190, "#2e8f6e", 0);
  kelp(52, 150, "#37a87e", 2);
  kelp(352, 128, "#2e8f6e", 4);
  if (!diff.has("kelp")) kelp(376, 104, "#37a87e", 1);
  // anemone with a clownfish tenant
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI - Math.PI;
    line(ctx, 300 + Math.cos(a) * 16, 448 + Math.sin(a) * 6,
      300 + Math.cos(a) * 30, 448 + Math.sin(a) * 22 - 12, "#ff9ec4", 5);
  }
  ellipse(ctx, 300, 452, 30, 13, "#e87aa8");
  fish(ctx, 306, 420, 0.72, "#f28c3c", "#ffffff");
  // turtle cruising through
  const tx = 420 + Math.sin(t * 0.5) * 8;
  ellipse(ctx, tx, 150, 52, 34, "#4a8f5e");
  ellipse(ctx, tx, 146, 40, 26, "#5fa873");
  const rndShell = seeded(103);
  for (let i = 0; i < 9; i++) {
    ellipse(ctx, tx - 30 + rndShell() * 60, 128 + rndShell() * 34, 9, 7, "rgba(30,80,48,0.5)");
  }
  circle(ctx, tx + 58, 142, 13, "#6fae7e");
  circle(ctx, tx + 62, 138, 2.6, "#10222e");
  ellipse(ctx, tx - 34, 182, 20, 9, "#5fa873", 0.6);
  ellipse(ctx, tx + 30, 184, 20, 9, "#5fa873", -0.5);
  if (!diff.has("turtleband")) {
    ctx.beginPath();
    ctx.arc(tx + 58, 142, 13, -0.7, 0.9);
    ctx.strokeStyle = "#ffd76e";
    ctx.lineWidth = 4;
    ctx.stroke();
  }
  // school of small fish
  const school = [[120, 120], [160, 104], [196, 126], [140, 152], [186, 158], [228, 108]];
  school.forEach(([x, y], i) => {
    if (diff.has("school") && i === 3) return;
    fish(ctx, x + Math.sin(t * 1.4 + i) * 4, y, 0.55, "#ffd76e", "#e8a83c");
  });
  // angelfish pair
  fish(ctx, 96, 262, 1.05, "#3c6fd8", "#ffd76e");
  fish(ctx, 170, 300, 0.9, diff.has("angel") ? "#d8556a" : "#3c6fd8", "#ffd76e", -1);
  // seahorse by the fan
  ctx.save();
  ctx.translate(268, 372);
  ctx.beginPath();
  ctx.arc(0, 0, 17, Math.PI * 0.2, Math.PI * 1.55);
  ctx.strokeStyle = diff.has("seahorse") ? "#e88bb0" : "#f2b04a";
  ctx.lineWidth = 10;
  ctx.lineCap = "round";
  ctx.stroke();
  circle(ctx, 12, -20, 9, "#f2b04a");
  poly(ctx, [[18, -24], [34, -20], [18, -15]], "#e89a30");
  circle(ctx, 14, -22, 2.2, "#10222e");
  poly(ctx, [[-4, -16], [-20, -28], [-14, -6]], "#e89a30");
  ctx.restore();
  // starfish: one changes colour, one vanishes
  const star = (x, y, r, colour) => {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const d = i % 2 ? r * 0.45 : r;
      const px = x + Math.cos(a) * d;
      const py = y + Math.sin(a) * d;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = colour;
    ctx.fill();
    circle(ctx, x, y, r * 0.18, "rgba(255,255,255,0.6)");
  };
  star(196, 472, 20, diff.has("starfish") ? "#7e6fd8" : "#e2703a");
  if (!diff.has("starfish2")) star(404, 478, 15, "#d8556a");
  // treasure chest, half buried
  rect(ctx, 452, 452, 64, 34, "#6e4630");
  ctx.beginPath();
  ctx.arc(484, 452, 32, Math.PI, 0);
  ctx.fillStyle = "#7d5236";
  ctx.fill();
  rect(ctx, 452, 448, 64, 7, "#4a3220");
  roundRect(ctx, 476, 444, 16, 20, 3, "#d8a03c");
  circle(ctx, 484, 454, 3.4, "#4a3220");
  if (diff.has("coins")) {
    circle(ctx, 440, 482, 7, "#ffd76e");
    circle(ctx, 456, 488, 7, "#f2c14a");
    circle(ctx, 528, 484, 7, "#ffd76e");
  }
  // bubbles
  const rndBub = seeded(109);
  for (let i = 0; i < 34; i++) {
    const x = rndBub() * PANEL_W;
    const y = (rndBub() * PANEL_H + t * (14 + rndBub() * 20)) % PANEL_H;
    const r = 1.6 + rndBub() * 4;
    ctx.beginPath();
    ctx.arc(x, PANEL_H - y, r, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255,255,255,0.55)";
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }
  // octopus peeking from a pot
  poly(ctx, [[322, 486], [372, 486], [364, 448], [330, 448]], "#a85a3a");
  ellipse(ctx, 347, 442, 19, 17, diff.has("octopus") ? "#7e6fd8" : "#d86a9e");
  circle(ctx, 340, 440, 3, "#10222e");
  circle(ctx, 354, 440, 3, "#10222e");
  ctx.beginPath();
  ctx.arc(347, 448, 6, 0.2, Math.PI - 0.2);
  ctx.strokeStyle = "#8a3a5e";
  ctx.lineWidth = 2.2;
  ctx.stroke();
  // crab on the sand
  ellipse(ctx, 96, 482, 17, 11, "#e2543e");
  if (!diff.has("crab")) circle(ctx, 72, 470, 9, "#e2543e");
  circle(ctx, 120, 470, 9, "#e2543e");
  circle(ctx, 90, 474, 2.6, "#10222e");
  circle(ctx, 102, 474, 2.6, "#10222e");
  for (const s of [-1, 1]) {
    line(ctx, 96 + s * 14, 486, 96 + s * 30, 494, "#c8452c", 3.5);
    line(ctx, 96 + s * 14, 480, 96 + s * 32, 482, "#c8452c", 3.5);
  }
}

// ---------------------------------------------------------------- chapter 5
// The Clockwork Greenhouse: glass, gears and very punctual plants.
function gear(ctx, x, y, r, teeth, colour, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = colour;
  for (let i = 0; i < teeth; i++) {
    ctx.save();
    ctx.rotate((i / teeth) * Math.PI * 2);
    ctx.fillRect(-r * 0.13, -r * 1.18, r * 0.26, r * 0.34);
    ctx.restore();
  }
  circle(ctx, 0, 0, r, colour);
  circle(ctx, 0, 0, r * 0.62, "rgba(0,0,0,0.18)");
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    circle(ctx, Math.cos(a) * r * 0.42, Math.sin(a) * r * 0.42, r * 0.17, "rgba(20,30,26,0.55)");
  }
  circle(ctx, 0, 0, r * 0.2, "#39424f");
  ctx.restore();
}

function paintGreenhouse(ctx, diff, t) {
  skyGradient(ctx, [[0, "#bfe3d8"], [0.55, "#e6f2d8"], [1, "#f7ecc8"]]);
  glow(ctx, 92, 84, 110, "rgba(255,236,170,0.8)");
  circle(ctx, 92, 84, 34, "#fff3c4");
  cloud(ctx, 300, 62, 0.95, "rgba(255,255,255,0.9)");
  cloud(ctx, 500, 104, 0.75, "rgba(255,255,255,0.8)");
  // glass dome arcs
  ctx.strokeStyle = "rgba(70,120,110,0.5)";
  ctx.lineWidth = 3;
  for (const r of [150, 230, 310, 390]) {
    ctx.beginPath();
    ctx.arc(295, 500, r, Math.PI, 0);
    ctx.stroke();
  }
  for (let i = 0; i <= 6; i++) {
    const a = Math.PI + (i / 6) * Math.PI;
    line(ctx, 295, 500, 295 + Math.cos(a) * 400, 500 + Math.sin(a) * 400, "rgba(70,120,110,0.35)", 2.4);
  }
  // floor tiles
  rect(ctx, 0, 428, PANEL_W, 72, "#8a9a7a");
  for (let i = 0; i < 10; i++) {
    poly(ctx, [[i * 66 - 30, 500], [i * 66 + 6, 428], [i * 66 + 40, 428], [i * 66 + 36, 500]],
      i % 2 ? "rgba(255,255,240,0.14)" : "rgba(30,50,36,0.12)");
  }
  // great clock on the back wall; its hands tell a different time
  circle(ctx, 295, 168, 74, "#f7f1e2");
  ctx.beginPath();
  ctx.arc(295, 168, 74, 0, Math.PI * 2);
  ctx.strokeStyle = "#8a6a3a";
  ctx.lineWidth = 9;
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(ctx, 295 + Math.cos(a) * 58, 168 + Math.sin(a) * 58,
      295 + Math.cos(a) * 66, 168 + Math.sin(a) * 66, "#5d4630", i % 3 ? 2.4 : 4.4);
  }
  const hourA = diff.has("clock") ? -Math.PI / 2 + 2.6 : -Math.PI / 2 + 1.05;
  const minA = diff.has("clock") ? -Math.PI / 2 + 0.5 : -Math.PI / 2 + 3.7;
  line(ctx, 295, 168, 295 + Math.cos(hourA) * 38, 168 + Math.sin(hourA) * 38, "#33404f", 7);
  line(ctx, 295, 168, 295 + Math.cos(minA) * 56, 168 + Math.sin(minA) * 56, "#33404f", 4.5);
  circle(ctx, 295, 168, 7, "#b08a3e");
  // gears flanking the clock, turning
  gear(ctx, 128, 196, 44, 10, "#b08a3e", t * 0.35);
  gear(ctx, 196, 140, 30, 9, "#8a9a7a", -t * 0.5);
  gear(ctx, 462, 196, 44, 10, "#b08a3e", -t * 0.35);
  gear(ctx, 394, 140, 30, 9, "#8a9a7a", t * 0.5);
  if (!diff.has("gear")) gear(ctx, 462, 282, 26, 8, "#c9a45c", t * 0.6);
  // hanging planters
  const planter = (x, y, flower) => {
    line(ctx, x, y - 86, x, y - 14, "#5d6b5a", 2.4);
    poly(ctx, [[x - 30, y - 14], [x + 30, y - 14], [x + 20, y + 16], [x - 20, y + 16]], "#a85a3a");
    const rnd = seeded(x);
    for (let i = 0; i < 12; i++) {
      const a = rnd() * Math.PI * 2;
      const d = 8 + rnd() * 26;
      circle(ctx, x + Math.cos(a) * d, y - 20 + Math.sin(a) * d * 0.45, 8 + rnd() * 6, "#3f7a4a");
    }
    for (let i = 0; i < 6; i++) {
      const a = rnd() * Math.PI * 2;
      circle(ctx, x + Math.cos(a) * 24, y - 22 + Math.sin(a) * 11, 5.5, flower);
    }
    // trailing vines
    for (const dx of [-22, 0, 22]) {
      ctx.beginPath();
      ctx.moveTo(x + dx, y + 8);
      ctx.quadraticCurveTo(x + dx + 8, y + 34, x + dx - 4, y + 58);
      ctx.strokeStyle = "#3f7a4a";
      ctx.lineWidth = 3.4;
      ctx.stroke();
      circle(ctx, x + dx - 4, y + 58, 5, "#4c8a56");
    }
  };
  planter(88, 300, "#e88bb0");
  planter(502, 300, diff.has("planter") ? "#7e6fd8" : "#f2b04a");
  // topiary spirals
  const topiary = (x, y, h) => {
    poly(ctx, [[x - 26, y], [x + 26, y], [x + 18, y - 34], [x - 18, y - 34]], "#8a5a3a");
    rect(ctx, x - 28, y - 40, 56, 9, "#6e4630");
    for (let i = 0; i < 7; i++) {
      const u = i / 6;
      ellipse(ctx, x + Math.sin(u * 5.2) * 13 * (1 - u * 0.5), y - 52 - u * h,
        30 * (1 - u * 0.55), 15, i % 2 ? "#35663e" : "#417a4a");
    }
  };
  topiary(176, 452, 118);
  topiary(414, 452, 118);
  if (diff.has("topiary")) {
    for (const [fx, fy] of [[396, 372], [428, 356], [408, 332], [436, 392], [392, 404]]) {
      circle(ctx, fx, fy, 6, "#e88bb0");
      circle(ctx, fx, fy, 2.4, "#ffd76e");
    }
  }
  // fountain with a brass swan
  ellipse(ctx, 295, 452, 92, 24, "#7d94a8");
  ellipse(ctx, 295, 446, 92, 24, "#a8c8d8");
  ellipse(ctx, 295, 444, 76, 18, "#c4e2ee");
  rect(ctx, 286, 396, 18, 50, "#8a9a7a");
  ellipse(ctx, 295, 396, 34, 10, "#a8c8d8");
  // swan
  ellipse(ctx, 295, 378, 24, 13, "#f2c14a");
  ctx.beginPath();
  ctx.arc(312, 362, 15, Math.PI * 0.9, Math.PI * 2.05);
  ctx.strokeStyle = "#f2c14a";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.stroke();
  circle(ctx, 326, 352, 7.5, "#f2c14a");
  poly(ctx, [[332, 350], [344, 354], [332, 358]], "#e2703a");
  circle(ctx, 328, 350, 2, "#33404f");
  if (!diff.has("swanwing")) {
    ellipse(ctx, 288, 374, 16, 9, "#d8a03c", -0.4);
  }
  // water arcs from the swan
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(295, 366);
    ctx.quadraticCurveTo(295 + s * 52, 392, 295 + s * 66, 440);
    ctx.strokeStyle = "rgba(150,205,235,0.85)";
    ctx.lineWidth = 3.4;
    ctx.stroke();
  }
  // watering can and tools
  const canColour = diff.has("can") ? "#c8452c" : "#2e7f86";
  roundRect(ctx, 66, 452, 44, 34, 6, canColour);
  poly(ctx, [[66, 462], [34, 440], [40, 432], [68, 452]], canColour);
  circle(ctx, 36, 436, 8, canColour);
  ctx.beginPath();
  ctx.arc(88, 452, 17, Math.PI, 0);
  ctx.strokeStyle = canColour;
  ctx.lineWidth = 5;
  ctx.stroke();
  // seedling tray: count the sprouts
  rect(ctx, 452, 466, 104, 20, "#6e4630");
  const sprouts = diff.has("sprouts") ? 4 : 5;
  for (let i = 0; i < sprouts; i++) {
    const x = 468 + i * 21;
    line(ctx, x, 466, x, 448, "#3f7a4a", 3.4);
    ellipse(ctx, x - 7, 446, 8, 4.5, "#4c8a56", -0.6);
    ellipse(ctx, x + 7, 446, 8, 4.5, "#5fa873", 0.6);
  }
  // butterfly, unless it has flown
  if (!diff.has("butterfly")) {
    const bx = 196 + Math.sin(t * 1.7) * 14;
    const by = 252 + Math.cos(t * 2.3) * 9;
    const flap = 0.55 + Math.abs(Math.sin(t * 9)) * 0.45;
    ellipse(ctx, bx - 11 * flap, by - 5, 12 * flap, 8, "#e88bb0", -0.5);
    ellipse(ctx, bx + 11 * flap, by - 5, 12 * flap, 8, "#e88bb0", 0.5);
    ellipse(ctx, bx - 9 * flap, by + 6, 9 * flap, 6.5, "#c96f9e", 0.5);
    ellipse(ctx, bx + 9 * flap, by + 6, 9 * flap, 6.5, "#c96f9e", -0.5);
    ellipse(ctx, bx, by, 3.4, 10, "#33404f");
  }
  // brass plaque whose engraving changes
  roundRect(ctx, 258, 482, 74, 15, 4, "#b08a3e");
  ctx.fillStyle = "#4a3a1a";
  ctx.font = "bold 10px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText(diff.has("plaque") ? "EST. 1897" : "EST. 1879", 295, 493);
  // sunflowers by the glass
  const sunflower = (x, y, h, petals) => {
    line(ctx, x, y, x, y - h, "#3f7a4a", 5);
    ellipse(ctx, x - 13, y - h * 0.45, 14, 6, "#4c8a56", -0.7);
    ellipse(ctx, x + 13, y - h * 0.62, 14, 6, "#4c8a56", 0.7);
    for (let i = 0; i < petals; i++) {
      const a = (i / petals) * Math.PI * 2;
      ellipse(ctx, x + Math.cos(a) * 19, y - h + Math.sin(a) * 19, 11, 5.5, "#f2c14a", a);
    }
    circle(ctx, x, y - h, 14, "#6e4630");
    circle(ctx, x, y - h, 9, "#8a5a3a");
  };
  sunflower(34, 470, 132, 12);
  sunflower(556, 470, 118, diff.has("sunflower") ? 9 : 12);
  // cat asleep on the warm tiles
  if (diff.has("cat")) cat(ctx, 150, 486, 0.95, "#4a4038");
}

// ---------------------------------------------------------------- chapter 6
// The Kite Festival: rooftops, laundry and a sky argued over by kites.
function kite(ctx, x, y, s, colourA, colourB, t, phase) {
  const sway = Math.sin(t * 1.4 + phase) * 6;
  ctx.save();
  ctx.translate(x + sway, y + Math.cos(t * 1.1 + phase) * 4);
  ctx.rotate(Math.sin(t * 1.4 + phase) * 0.12);
  poly(ctx, [[0, -34 * s], [24 * s, 0], [0, 40 * s], [-24 * s, 0]], colourA);
  poly(ctx, [[0, -34 * s], [24 * s, 0], [0, 0]], colourB);
  poly(ctx, [[0, 40 * s], [-24 * s, 0], [0, 0]], colourB);
  line(ctx, 0, -34 * s, 0, 40 * s, "rgba(40,30,20,0.5)", 1.6);
  line(ctx, -24 * s, 0, 24 * s, 0, "rgba(40,30,20,0.5)", 1.6);
  ctx.beginPath();
  ctx.moveTo(0, 40 * s);
  for (let i = 1; i <= 6; i++) {
    ctx.lineTo(Math.sin(t * 2 + phase + i) * 9 * s, 40 * s + i * 15 * s);
  }
  ctx.strokeStyle = "rgba(60,44,30,0.8)";
  ctx.lineWidth = 1.8;
  ctx.stroke();
  for (let i = 1; i <= 4; i++) {
    const bx = Math.sin(t * 2 + phase + i * 1.4) * 9 * s;
    const by = 40 * s + i * 21 * s;
    poly(ctx, [[bx, by], [bx - 9 * s, by - 5 * s], [bx - 9 * s, by + 5 * s]], colourB);
    poly(ctx, [[bx, by], [bx + 9 * s, by - 5 * s], [bx + 9 * s, by + 5 * s]], colourA);
  }
  ctx.restore();
}

function paintKites(ctx, diff, t) {
  skyGradient(ctx, [[0, "#5a7fd6"], [0.5, "#e8a87c"], [0.78, "#f7c98b"], [1, "#f9dfae"]]);
  glow(ctx, 295, 330, 190, "rgba(255,190,110,0.65)");
  circle(ctx, 295, 330, 44, "#fff0c0");
  cloud(ctx, 104, 84, 1, "rgba(255,226,200,0.9)");
  cloud(ctx, 470, 62, 0.85, "rgba(255,220,196,0.85)");
  cloud(ctx, 330, 140, 0.65, "rgba(255,230,205,0.7)");
  bird(ctx, 150, 170, 0.85, "#4a3a52");
  bird(ctx, 452, 186, 0.75, "#4a3a52");
  if (diff.has("bird")) bird(ctx, 216, 128, 0.8, "#4a3a52");
  // kites
  kite(ctx, 120, 150, 1.05, "#c8452c", "#f2e4c8", t, 0);
  kite(ctx, 268, 96, 0.85, "#2e7f86", "#ffd76e", t, 2);
  kite(ctx, 430, 138, 1.15, diff.has("kite") ? "#7e6fd8" : "#e2703a", "#f7f1e2", t, 4);
  kite(ctx, 528, 232, 0.72, "#3f7a4a", "#ffb3c8", t, 1);
  if (!diff.has("kite2")) kite(ctx, 196, 248, 0.62, "#d8556a", "#ffe9a8", t, 3);
  // far rooftops
  poly(ctx, [[0, 372], [90, 322], [190, 372]], "#7a5a72");
  poly(ctx, [[150, 372], [280, 310], [410, 372]], "#86627c");
  poly(ctx, [[370, 372], [480, 320], [590, 366], [590, 372]], "#7a5a72");
  // near rooftops row
  const house = (x, w, wall, roof, seed) => {
    rect(ctx, x, 398, w, 102, wall);
    poly(ctx, [[x - 10, 398], [x + w + 10, 398], [x + w / 2, 398 - w * 0.34]], roof);
    windows(ctx, x + 14, 416, Math.max(2, Math.floor(w / 42)), 2, 40, 38, 17, 22, seed, 0.72, "#ffd76e", "#4a3a52");
  };
  house(6, 128, "#e8c9a8", "#a8502f", 131);
  house(150, 118, "#d8b8c8", "#6e4a72", 137);
  house(326, 118, "#c8d8b8", "#4a6e52", 139);
  house(460, 124, "#f0dcb0", "#a8502f", 149);
  // centre tower with a bell
  rect(ctx, 272, 330, 48, 170, "#e6d3ae");
  poly(ctx, [[262, 330], [330, 330], [296, 272]], "#8a3b2a");
  roundRect(ctx, 282, 344, 28, 42, 13, "#3a2c44");
  if (!diff.has("bell")) {
    poly(ctx, [[296, 352], [306, 376], [286, 376]], "#d8a03c");
    circle(ctx, 296, 380, 4.5, "#b08a3e");
  }
  roundRect(ctx, 286, 412, 20, 30, 3, "#ffd76e");
  roundRect(ctx, 286, 458, 20, 42, 9, "#5d4630");
  line(ctx, 296, 272, 296, 244, "#39424f", 3);
  poly(ctx, [[296, 244], [324, 251], [296, 260]], diff.has("towerflag") ? "#2e7f86" : "#c8452c");
  // chimneys and smoke
  rect(ctx, 44, 336, 20, 34, "#9a6a58");
  rect(ctx, 496, 340, 20, 32, "#9a6a58");
  const smoke = (x, y, seed) => {
    const rnd = seeded(seed);
    for (let i = 0; i < 5; i++) {
      const u = ((t * 0.14 + i / 5 + rnd() * 0.05) % 1);
      ctx.globalAlpha = 0.5 * (1 - u);
      circle(ctx, x + u * 34, y - u * 62, 7 + u * 13, "#f7ead8");
    }
    ctx.globalAlpha = 1;
  };
  smoke(54, 332, 151);
  if (!diff.has("smoke")) smoke(506, 336, 157);
  // laundry line between houses
  festoon(ctx, 134, 408, 272, 392, 20, 0, [], -1, 3);
  const laundry = [
    [152, "#f2e4c8", 30, 36], [190, "#7fb2dd", 26, 30],
    [222, diff.has("laundry") ? "#e88bb0" : "#a8c256", 30, 34],
  ];
  for (const [x, colour, w, h] of laundry) {
    const y = 404 + Math.sin((x - 134) / 138 * Math.PI) * 16;
    poly(ctx, [[x, y], [x + w, y - 2], [x + w - 3, y + h], [x + 3, y + h]], colour);
    line(ctx, x + 4, y, x + 4, y - 6, "#5d4630", 2.4);
    line(ctx, x + w - 4, y - 2, x + w - 4, y - 8, "#5d4630", 2.4);
  }
  // antenna with a perched pigeon
  line(ctx, 386, 360, 386, 296, "#39424f", 3.4);
  line(ctx, 362, 312, 410, 312, "#39424f", 2.6);
  line(ctx, 368, 330, 404, 330, "#39424f", 2.6);
  if (!diff.has("pigeon")) {
    ellipse(ctx, 398, 304, 11, 8, "#7d8aa0");
    circle(ctx, 408, 298, 5.5, "#5d6b84");
    poly(ctx, [[386, 306], [374, 312], [388, 312]], "#5d6b84");
    circle(ctx, 410, 297, 1.6, "#10222e");
  }
  // window boxes with flowers
  const flowerBox = (x, y, colour) => {
    rect(ctx, x, y, 44, 11, "#6e4630");
    const rnd = seeded(x * 3);
    for (let i = 0; i < 7; i++) {
      circle(ctx, x + 5 + i * 6, y - 3 - rnd() * 5, 5.5, "#3f7a4a");
      circle(ctx, x + 5 + i * 6, y - 6 - rnd() * 5, 3.6, colour);
    }
  };
  flowerBox(28, 446, "#e88bb0");
  flowerBox(478, 446, diff.has("flowers") ? "#ffd76e" : "#e88bb0");
  // street lamps coming on
  const lamp = (x, lit) => {
    line(ctx, x, 500, x, 428, "#33404f", 4.5);
    line(ctx, x, 428, x + 18, 420, "#33404f", 4);
    if (lit) glow(ctx, x + 22, 428, 34, "rgba(255,205,110,0.55)");
    circle(ctx, x + 22, 428, 8, lit ? "#ffd76e" : "#5d6b7a");
  };
  lamp(118, true);
  lamp(428, !diff.has("lamp"));
  // cat on the centre-left roof ridge
  if (!diff.has("cat")) cat(ctx, 208, 366, 0.9, "#2c2438");
  // bunting across the street
  festoon(ctx, 6, 452, 296, 436, 26, 8, ["#c8452c", "#ffd76e", "#2e7f86", "#e88bb0"], -1, 163);
  festoon(ctx, 296, 436, 584, 452, 26, 8, ["#ffd76e", "#3f7a4a", "#e2703a", "#7fb2dd"], diff.has("bunting") ? 5 : -1, 167);
}

// ---------------------------------------------------------------- the book
// diffs: id, click centre in panel coordinates, generous radius, and the
// words the game uses when the find is celebrated.
export const CHAPTERS = [
  {
    title: "Harbor at Dawn",
    subtitle: "Chapter one · the port wakes up",
    time: 150,
    paint: paintHarbor,
    diffs: [
      { id: "lighthouse", x: 114, y: 330, r: 34, label: "the lighthouse stripes" },
      { id: "sail", x: 317, y: 350, r: 30, label: "the red sail band" },
      { id: "flag", x: 314, y: 298, r: 26, label: "the harbour flag" },
      { id: "gull", x: 356, y: 150, r: 30, label: "one extra gull" },
      { id: "buoy", x: 418, y: 466, r: 30, label: "the buoy's colour" },
      { id: "cottage", x: 183, y: 417, r: 26, label: "a cottage window gone dark" },
      { id: "sun", x: 452, y: 128, r: 44, label: "the sun shrank" },
    ],
  },
  {
    title: "The Night Market",
    subtitle: "Chapter two · lanterns and noodles",
    time: 165,
    paint: paintMarket,
    diffs: [
      { id: "moon", x: 508, y: 70, r: 40, label: "the moon filled in" },
      { id: "lantern", x: 262, y: 196, r: 36, label: "a lantern turned teal" },
      { id: "sign", x: 119, y: 225, r: 36, label: "the sign's painted fish" },
      { id: "bowls", x: 156, y: 368, r: 32, label: "a bowl from the stack" },
      { id: "cat", x: 330, y: 446, r: 34, label: "the market cat wandered off" },
      { id: "awning", x: 478, y: 276, r: 44, label: "the fruit stall awning" },
      { id: "bulb", x: 140, y: 122, r: 32, label: "one festoon bulb out" },
      { id: "parasol", x: 542, y: 362, r: 42, label: "the paper parasol" },
    ],
  },
  {
    title: "The Alpine Observatory",
    subtitle: "Chapter three · small print in the sky",
    time: 180,
    paint: paintObservatory,
    diffs: [
      { id: "dome", x: 262, y: 292, r: 52, label: "the dome slit swung round" },
      { id: "meteor", x: 424, y: 78, r: 44, label: "a shooting star" },
      { id: "scarf", x: 140, y: 434, r: 36, label: "the snowman's scarf" },
      { id: "window", x: 318, y: 375, r: 28, label: "a dark observatory window" },
      { id: "smalldome", x: 410, y: 348, r: 40, label: "the small dome repainted" },
      { id: "path", x: 144, y: 462, r: 36, label: "a path lantern missing" },
      { id: "pine", x: 452, y: 410, r: 38, label: "a pine felled" },
      { id: "flag", x: 422, y: 298, r: 28, label: "the dome flag" },
      { id: "owl", x: 66, y: 306, r: 32, label: "the owl fell asleep" },
    ],
  },
  {
    title: "The Coral Garden",
    subtitle: "Chapter four · tenants of the reef",
    time: 195,
    paint: paintReef,
    diffs: [
      { id: "school", x: 140, y: 152, r: 32, label: "one fish left the school" },
      { id: "angel", x: 170, y: 300, r: 40, label: "the angelfish blushed" },
      { id: "turtleband", x: 478, y: 142, r: 32, label: "the turtle's gold band" },
      { id: "starfish", x: 196, y: 472, r: 30, label: "a violet starfish" },
      { id: "starfish2", x: 404, y: 478, r: 28, label: "a starfish crawled away" },
      { id: "coins", x: 484, y: 484, r: 44, label: "spilled treasure coins" },
      { id: "octopus", x: 347, y: 442, r: 32, label: "the octopus changed colour" },
      { id: "kelp", x: 376, y: 412, r: 40, label: "a kelp strand cut" },
      { id: "seahorse", x: 268, y: 366, r: 38, label: "the seahorse turned pink" },
      { id: "crab", x: 84, y: 478, r: 36, label: "the crab lost a claw" },
    ],
  },
  {
    title: "The Clockwork Greenhouse",
    subtitle: "Chapter five · very punctual plants",
    time: 210,
    paint: paintGreenhouse,
    diffs: [
      { id: "clock", x: 295, y: 168, r: 62, label: "the clock tells another time" },
      { id: "gear", x: 462, y: 282, r: 36, label: "a gear removed" },
      { id: "planter", x: 502, y: 278, r: 44, label: "the hanging flowers" },
      { id: "swanwing", x: 288, y: 374, r: 34, label: "the swan's wing" },
      { id: "can", x: 76, y: 466, r: 40, label: "the watering can repainted" },
      { id: "sprouts", x: 504, y: 456, r: 40, label: "one sprout short" },
      { id: "butterfly", x: 196, y: 252, r: 38, label: "the butterfly flew off" },
      { id: "plaque", x: 295, y: 490, r: 42, label: "the plaque's year" },
      { id: "sunflower", x: 556, y: 352, r: 38, label: "petals off the sunflower" },
      { id: "cat", x: 150, y: 484, r: 34, label: "a cat asleep on the tiles" },
      { id: "topiary", x: 414, y: 372, r: 48, label: "flowers on the topiary" },
    ],
  },
  {
    title: "The Kite Festival",
    subtitle: "Chapter six · the sky, argued over",
    time: 225,
    paint: paintKites,
    diffs: [
      { id: "kite", x: 430, y: 138, r: 48, label: "the big kite recoloured" },
      { id: "kite2", x: 196, y: 248, r: 40, label: "a kite brought down" },
      { id: "bell", x: 296, y: 366, r: 34, label: "the tower bell" },
      { id: "towerflag", x: 308, y: 252, r: 30, label: "the tower flag" },
      { id: "smoke", x: 520, y: 306, r: 44, label: "a chimney gone cold" },
      { id: "laundry", x: 237, y: 424, r: 36, label: "the laundry changed" },
      { id: "pigeon", x: 398, y: 304, r: 32, label: "the pigeon left its perch" },
      { id: "flowers", x: 500, y: 440, r: 38, label: "the window-box flowers" },
      { id: "lamp", x: 450, y: 428, r: 34, label: "a street lamp unlit" },
      { id: "bunting", x: 438, y: 462, r: 40, label: "one bunting bulb out" },
      { id: "bird", x: 216, y: 128, r: 32, label: "one more bird" },
      { id: "cat", x: 208, y: 362, r: 34, label: "the roof cat slipped away" },
    ],
  },
];

export { PANEL_W, PANEL_H };
