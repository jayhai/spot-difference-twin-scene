// Twinlight Atelier — the four gallery scenes.
// Each painter draws one panel; `alt` is the set of difference ids that
// are changed in this panel. The original panel gets an empty set, the
// twin gets every id, so the pair can never drift apart anywhere else.

import {
  W, H, rng, skyGrad, circle, ellipse, rect, rrect, tri, poly, stroke,
  ring, glow, cloud, pine, roundTree, bird, star, lantern, windowPane,
  flower, sparkleField, vignette,
} from './paint.js';

/* ------------------------------------------------------------------ */
/* Scene 1 — Harbor at First Light                                     */
/* ------------------------------------------------------------------ */

function paintHarbor(c, alt) {
  skyGrad(c, [[0, '#2c3e70'], [0.42, '#7a5a8e'], [0.68, '#e8906f'], [0.78, '#f7c873']]);
  // Sun low over the water; the twin wears a halo ring.
  glow(c, 246, 158, 110, 'rgba(255,190,100,0.5)');
  circle(c, 246, 158, 31, alt.has('sun') ? '#ffd9a0' : '#ffca7a');
  if (alt.has('sun')) ring(c, 246, 158, 43, 'rgba(255,240,200,0.9)', 5);
  cloud(c, 210, 66, 1.15, 'rgba(255,214,190,0.85)');
  cloud(c, 420, 44, 0.9, 'rgba(255,200,180,0.7)');
  cloud(c, 66, 118, 0.8, 'rgba(240,190,190,0.65)');
  bird(c, 300, 92, 1.1, '#2c2a4a');
  bird(c, 340, 112, 0.85, '#2c2a4a');
  bird(c, 262, 120, 0.7, '#3a3660');
  if (alt.has('bird')) bird(c, 392, 70, 1.0, '#2c2a4a');
  // Far headland and sea.
  poly(c, [[0, 268], [150, 238], [330, 262], [560, 244], [560, 300], [0, 300]], '#4a4470');
  const sea = c.createLinearGradient(0, 292, 0, H);
  sea.addColorStop(0, '#e8975f');
  sea.addColorStop(0.25, '#7a5a86');
  sea.addColorStop(1, '#2e3a68');
  c.fillStyle = sea;
  c.fillRect(0, 292, W, H - 292);
  // Sun path glitter, identical in both panels.
  const rand = rng(41);
  for (let i = 0; i < 90; i++) {
    const y = 298 + rand() * 112;
    const spread = 14 + (y - 298) * 0.55;
    const x = 246 + (rand() - 0.5) * 2 * spread;
    c.globalAlpha = 0.25 + rand() * 0.55;
    rect(c, x, y, 6 + rand() * 16, 2, '#ffd9a0');
  }
  c.globalAlpha = 1;
  // Lighthouse on its rock.
  poly(c, [[428, 420], [452, 322], [516, 322], [544, 420]], '#3a3358');
  poly(c, [[452, 322], [516, 322], [528, 360], [442, 360]], '#4a4270');
  const towerX = 470;
  poly(c, [[towerX, 322], [towerX + 6, 168], [towerX + 34, 168], [towerX + 40, 322]], '#f2e7d5');
  const band = alt.has('lighthouse') ? '#1f8a8c' : '#d94f4f';
  poly(c, [[towerX + 3, 262], [towerX + 37, 262], [towerX + 38, 296], [towerX + 2, 296]], band);
  poly(c, [[towerX + 5, 196], [towerX + 35, 196], [towerX + 36, 228], [towerX + 4, 228]], band);
  rect(c, towerX + 2, 156, 36, 12, '#33304f');
  rect(c, towerX + 9, 132, 22, 24, '#ffe9a8');
  stroke(c, [[towerX + 20, 132], [towerX + 20, 156]], '#33304f', 3);
  tri(c, towerX + 2, 132, towerX + 38, 132, towerX + 20, 108, '#33304f');
  glow(c, towerX + 20, 144, 46, 'rgba(255,233,168,0.55)');
  windowPane(c, towerX + 14, 238, 12, 16, '#ffe9a8', '#33304f');
  // Harbor houses on the left quay.
  rect(c, 0, 300, 250, 14, '#5a4632');
  const houses = [
    { x: 18, w: 62, h: 74, wall: '#e8b4a0', roof: '#8c4a56' },
    { x: 88, w: 70, h: 92, wall: '#f2ddba', roof: '#5a6e8c' },
    { x: 166, w: 58, h: 66, wall: '#b8d0c0', roof: '#7a4a3a' },
  ];
  for (const hs of houses) {
    rect(c, hs.x, 300 - hs.h, hs.w, hs.h, hs.wall);
    tri(c, hs.x - 5, 300 - hs.h, hs.x + hs.w + 5, 300 - hs.h, hs.x + hs.w / 2, 300 - hs.h - 30, hs.roof);
    rect(c, hs.x + hs.w / 2 - 8, 300 - 30, 16, 30, '#5a4030');
  }
  windowPane(c, 34, 244, 14, 18, '#ffe9a8', '#6a4a3a');
  windowPane(c, 104, 226, 14, 18, alt.has('window') ? '#3a4066' : '#ffe9a8', '#6a4a3a');
  windowPane(c, 128, 226, 14, 18, '#ffe9a8', '#6a4a3a');
  windowPane(c, 184, 252, 14, 18, '#ffe9a8', '#6a4a3a');
  // Pennant on the middle house — only the twin flies one.
  stroke(c, [[123, 178], [123, 146]], '#33304f', 3);
  if (alt.has('flag')) tri(c, 123, 146, 123, 160, 148, 153, '#1f8a8c');
  // Fishing boat with a striped-or-plain sail.
  const bx = 292;
  const by = 336;
  stroke(c, [[bx, by - 88], [bx, by + 6]], '#4a3428', 5);
  if (alt.has('sail')) {
    poly(c, [[bx + 4, by - 84], [bx + 4, by - 8], [bx + 58, by - 8]], '#f6ead2');
    poly(c, [[bx + 4, by - 62], [bx + 4, by - 44], [bx + 40, by - 44], [bx + 30, by - 62]], '#d94f4f');
    poly(c, [[bx + 4, by - 26], [bx + 4, by - 8], [bx + 58, by - 8], [bx + 50, by - 26]], '#d94f4f');
  } else {
    poly(c, [[bx + 4, by - 84], [bx + 4, by - 8], [bx + 58, by - 8]], '#f6ead2');
  }
  poly(c, [[bx - 4, by - 70], [bx - 4, by - 8], [bx - 38, by - 8]], '#e8d8b8');
  poly(c, [[bx - 52, by], [bx + 66, by], [bx + 46, by + 26], [bx - 34, by + 26]], '#8c4a3a');
  rect(c, bx - 52, by - 4, 118, 7, '#a85f47');
  ellipse(c, bx + 6, by + 34, 58, 6, 'rgba(20,16,44,0.35)');
  // Small rowboat and buoy.
  poly(c, [[168, 366], [232, 366], [218, 384], [182, 384]], '#5a6e8c');
  rect(c, 168, 362, 64, 6, '#7288a8');
  circle(c, 392, 372, 11, alt.has('buoy') ? '#f2b84b' : '#d94f4f');
  rect(c, 381, 368, 22, 6, '#f6ead2');
  ellipse(c, 392, 386, 20, 4, 'rgba(20,16,44,0.35)');
  // Dock planks and barrels at the bottom right.
  rect(c, 356, 398, 204, 10, '#6a4e34');
  for (let x = 364; x < 556; x += 24) rect(c, x, 398, 3, 22, '#543c28');
  const barrel = (x, y) => {
    rrect(c, x, y, 26, 34, 6, '#9a6a42');
    rect(c, x, y + 7, 26, 4, '#6a4e34');
    rect(c, x, y + 23, 26, 4, '#6a4e34');
  };
  barrel(404, 364);
  barrel(434, 364);
  if (alt.has('barrel')) barrel(419, 334);
  // Crates on the quay.
  rrect(c, 196, 272, 30, 28, 3, '#b08254');
  stroke(c, [[196, 272], [226, 300]], '#8a6238', 3);
  stroke(c, [[226, 272], [196, 300]], '#8a6238', 3);
  vignette(c);
}

/* ------------------------------------------------------------------ */
/* Scene 2 — The Glasshouse                                            */
/* ------------------------------------------------------------------ */

function paintGlasshouse(c, alt) {
  skyGrad(c, [[0, '#bfe3d8'], [0.55, '#e6f0d2'], [1, '#f7ecc8']]);
  glow(c, 486, 62, 90, 'rgba(255,240,180,0.7)');
  circle(c, 486, 62, 30, '#fff3c4');
  // Glass dome ribs behind everything.
  c.strokeStyle = 'rgba(90,140,130,0.45)';
  c.lineWidth = 4;
  for (let i = -3; i <= 3; i++) {
    c.beginPath();
    c.ellipse(280, 430, 120 + Math.abs(i) * 62, 400, 0, Math.PI, Math.PI * 2);
    c.stroke();
  }
  for (const r of [150, 235, 320]) {
    c.beginPath();
    c.ellipse(280, 430, r * 1.35, r, 0, Math.PI, Math.PI * 2);
    c.stroke();
  }
  // Stone floor with tile seams.
  rect(c, 0, 348, W, 72, '#c9b18c');
  for (let x = 0; x <= W; x += 56) stroke(c, [[x, 348], [x - 18, 420]], 'rgba(120,95,60,0.5)', 2);
  stroke(c, [[0, 382], [W, 382]], 'rgba(120,95,60,0.5)', 2);
  // Back shelf with jars and small pots.
  rect(c, 36, 196, 200, 8, '#8a6238');
  rect(c, 44, 204, 8, 60, '#75522e');
  rect(c, 220, 204, 8, 60, '#75522e');
  const jar = (x, color) => {
    rrect(c, x, 168, 22, 28, 5, color);
    rect(c, x + 3, 162, 16, 7, '#8a6238');
    ellipse(c, x + 7, 178, 4, 8, 'rgba(255,255,255,0.4)');
  };
  jar(52, '#7fb8a8');
  jar(84, alt.has('jar') ? '#e87a8a' : '#f2b84b');
  jar(116, '#8aa8d8');
  flower(c, 168, 176, 1.1, '#e87a8a', '#f7d774');
  poly(c, [[156, 196], [180, 196], [175, 182], [161, 182]], '#b85c48');
  flower(c, 204, 172, 0.95, '#a88ad8', '#fff3c4');
  poly(c, [[193, 196], [215, 196], [210, 182], [198, 182]], '#5a8a7a');
  // Hanging lamp — lit in one panel, dark in the other.
  stroke(c, [[330, 0], [330, 66]], '#5a6e62', 3);
  tri(c, 306, 96, 354, 96, 330, 62, '#3f6e5e');
  if (alt.has('lamp')) {
    glow(c, 330, 104, 58, 'rgba(255,220,140,0.75)');
    circle(c, 330, 102, 11, '#ffe9a8');
  } else {
    circle(c, 330, 102, 11, '#9db8ac');
  }
  // Tall sunflower on the right; the twin's bloom turned coral.
  stroke(c, [[492, 352], [486, 238]], '#4a7a4a', 6);
  ellipse(c, 468, 300, 20, 9, '#5a9a5a', -0.6);
  ellipse(c, 508, 272, 20, 9, '#5a9a5a', 0.6);
  const petal = alt.has('sunflower') ? '#f28a6a' : '#f7c948';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ellipse(c, 486 + Math.cos(a) * 26, 212 + Math.sin(a) * 26, 15, 8, petal, a);
  }
  circle(c, 486, 212, 20, '#7a5230');
  circle(c, 479, 205, 3, '#5e3d22');
  circle(c, 494, 218, 3, '#5e3d22');
  circle(c, 490, 202, 2.5, '#5e3d22');
  // Big monstera-style plant in a striped-or-plain pot, center left.
  const leaf = (x, y, s, rot, color) => ellipse(c, x, y, 34 * s, 17 * s, color, rot);
  stroke(c, [[150, 330], [120, 262]], '#3f7a4a', 5);
  stroke(c, [[150, 330], [182, 254]], '#3f7a4a', 5);
  stroke(c, [[150, 330], [150, 238]], '#3f7a4a', 5);
  leaf(104, 248, 1.1, -0.7, '#3f9a5e');
  leaf(198, 240, 1.1, 0.7, '#3f9a5e');
  leaf(150, 222, 1.15, 0, '#4fae6a');
  if (!alt.has('leaf')) leaf(112, 292, 0.85, -0.35, '#35854f');
  leaf(192, 292, 0.85, 0.35, '#35854f');
  poly(c, [[112, 330], [188, 330], [176, 388], [124, 388]], '#c96a4a');
  rect(c, 108, 322, 84, 13, '#a85438');
  if (alt.has('pot')) {
    rect(c, 118, 348, 64, 8, '#f2ddba');
    rect(c, 122, 366, 56, 8, '#f2ddba');
  }
  // Fern in a blue pot, center.
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.34;
    const x2 = 300 + Math.cos(a) * 74;
    const y2 = 330 + Math.sin(a) * 74;
    stroke(c, [[300, 332], [(300 + x2) / 2, (332 + y2) / 2 - 14], [x2, y2]], '#4a9a62', 4);
    circle(c, x2, y2, 5, '#63b878');
  }
  poly(c, [[268, 330], [332, 330], [322, 384], [278, 384]], '#5a7ab8');
  rect(c, 264, 322, 72, 13, '#48639c');
  // Watering can; the twin's is teal instead of copper.
  const can = alt.has('can') ? '#1f8a8c' : '#c97a4a';
  rrect(c, 386, 336, 52, 44, 8, can);
  poly(c, [[438, 348], [472, 330], [478, 340], [440, 362]], can);
  circle(c, 476, 334, 8, can);
  c.strokeStyle = can;
  c.lineWidth = 7;
  c.beginPath();
  c.arc(412, 336, 20, Math.PI, Math.PI * 2);
  c.stroke();
  // Sleeping cat on a cushion; only the twin's tail curls up.
  ellipse(c, 84, 392, 52, 15, '#a88ad8');
  ellipse(c, 84, 386, 46, 13, '#bda2e4');
  ellipse(c, 78, 378, 34, 16, '#e8a86a');
  circle(c, 112, 372, 15, '#e8a86a');
  tri(c, 102, 362, 106, 348, 112, 360, '#e8a86a');
  tri(c, 116, 360, 124, 349, 126, 363, '#e8a86a');
  stroke(c, [[104, 374], [110, 374]], '#7a5230', 2.5);
  stroke(c, [[116, 374], [122, 374]], '#7a5230', 2.5);
  if (alt.has('cat')) {
    c.strokeStyle = '#e8a86a';
    c.lineWidth = 8;
    c.lineCap = 'round';
    c.beginPath();
    c.arc(40, 372, 16, Math.PI * 0.9, Math.PI * 1.9);
    c.stroke();
    circle(c, 50, 352, 6, '#f6ead2');
  } else {
    stroke(c, [[46, 384], [24, 390]], '#e8a86a', 8);
  }
  // Butterfly drifting top-left; wings change color in the twin.
  const wing = alt.has('butterfly') ? '#e87a8a' : '#7a9ae8';
  ellipse(c, 238, 104, 15, 10, wing, -0.6);
  ellipse(c, 264, 104, 15, 10, wing, 0.6);
  ellipse(c, 242, 120, 11, 8, wing, 0.5);
  ellipse(c, 260, 120, 11, 8, wing, -0.5);
  ellipse(c, 251, 112, 4, 14, '#33304f');
  circle(c, 251, 96, 5, '#33304f');
  // Small flowers along the floor.
  const rand = rng(7);
  for (let i = 0; i < 16; i++) {
    const x = 20 + rand() * 520;
    if (x > 96 && x < 210) continue;
    flower(c, x, 402 + rand() * 12, 0.55, ['#e87a8a', '#f7d774', '#a88ad8'][i % 3], '#fff3c4');
  }
  vignette(c);
}

/* ------------------------------------------------------------------ */
/* Scene 3 — Lantern Market                                            */
/* ------------------------------------------------------------------ */

function paintMarket(c, alt) {
  skyGrad(c, [[0, '#141b3d'], [0.55, '#2c2a5e'], [1, '#4a3268']]);
  sparkleField(c, 99, 90, 210, '#ffeecf', 1.6);
  // Moon: crescent in the original, full in the twin.
  glow(c, 492, 58, 74, 'rgba(255,240,200,0.4)');
  circle(c, 492, 58, 27, '#f7ecc8');
  if (!alt.has('moon')) circle(c, 506, 50, 23, '#1b2150');
  // Rooftops silhouette.
  poly(c, [[0, 210], [70, 168], [140, 210], [210, 176], [290, 210], [370, 164], [450, 210], [520, 180], [560, 206], [560, 420], [0, 420]], '#1e1a42');
  windowPane(c, 58, 196, 13, 17, '#ffe9a8', '#14122e');
  windowPane(c, 238, 192, 13, 17, '#ffe9a8', '#14122e');
  windowPane(c, 404, 190, 13, 17, '#ffe9a8', '#14122e');
  // Two strings of lanterns sagging across the street.
  const stringOf = (y0, sag, colors, flipIndex) => {
    c.strokeStyle = 'rgba(240,220,190,0.55)';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-6, y0);
    c.quadraticCurveTo(280, y0 + sag * 2, 566, y0 - 8);
    c.stroke();
    for (let i = 0; i < 7; i++) {
      const t = (i + 0.5) / 7;
      const x = -6 + t * 572;
      const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + sag * 2) + t * t * (y0 - 8);
      let color = colors[i % colors.length];
      if (alt.has('lantern') && i === flipIndex) color = '#5fe3b3';
      stroke(c, [[x, y], [x, y + 9]], 'rgba(240,220,190,0.7)', 2);
      lantern(c, x, y + 26, 0.92, color, '#7a3a4a');
    }
  };
  stringOf(52, 34, ['#e8574f', '#f2b84b', '#e87a8a'], 3);
  stringOf(122, 26, ['#f2b84b', '#e87a8a', '#7a9ae8'], -1);
  // Left stall with striped awning; stripes turn teal in the twin.
  rect(c, 30, 286, 196, 96, '#5a4030');
  rect(c, 30, 286, 196, 12, '#75522e');
  const awnA = alt.has('awning') ? '#1f8a8c' : '#d94f4f';
  for (let i = 0; i < 7; i++) {
    poly(c, [[18 + i * 32, 252], [50 + i * 32, 252], [44 + i * 32, 288], [24 + i * 32, 288]],
      i % 2 === 0 ? awnA : '#f6ead2');
  }
  rect(c, 40, 298, 8, 84, '#4a3428');
  rect(c, 208, 298, 8, 84, '#4a3428');
  // Fruit crates on the left counter; one pile changes fruit.
  const crate = (x, y, fruit) => {
    rrect(c, x, y, 52, 26, 3, '#9a6a42');
    for (let i = 0; i < 5; i++) circle(c, x + 9 + i * 9, y - 3 - (i % 2) * 6, 7, fruit);
    stroke(c, [[x, y + 13], [x + 52, y + 13]], '#75522e', 3);
  };
  crate(46, 318, '#e8574f');
  crate(106, 318, alt.has('fruit') ? '#a8d86a' : '#f28a3a');
  crate(166, 318, '#a88ad8');
  crate(76, 354, '#f7d774');
  crate(140, 354, '#e87a8a');
  // Right stall: pottery and hanging sign with a star.
  rect(c, 340, 292, 190, 90, '#4a3a5e');
  rect(c, 340, 292, 190, 12, '#5e4a78');
  for (let i = 0; i < 6; i++) {
    poly(c, [[330 + i * 36, 258], [366 + i * 36, 258], [360 + i * 36, 294], [336 + i * 36, 294]],
      i % 2 === 0 ? '#5a6eb8' : '#f6ead2');
  }
  const pot = (x, y, s, color) => {
    ellipse(c, x, y, 15 * s, 18 * s, color);
    rect(c, x - 7 * s, y - 24 * s, 14 * s, 8 * s, color);
    ellipse(c, x - 5 * s, y - 6 * s, 4 * s, 9 * s, 'rgba(255,255,255,0.35)');
  };
  pot(376, 344, 1, '#c96a4a');
  pot(416, 350, 0.8, '#1f8a8c');
  pot(452, 342, 1.05, '#e8b84b');
  pot(492, 350, 0.75, '#a88ad8');
  // Sign board between the stalls.
  stroke(c, [[280, 226], [280, 250]], '#8a6238', 4);
  rrect(c, 244, 250, 72, 46, 7, '#7a5230');
  rrect(c, 250, 256, 60, 34, 5, '#f2ddba');
  if (!alt.has('sign')) star(c, 280, 273, 13, '#d94f4f');
  else circle(c, 280, 273, 6, '#d94f4f');
  // Bunting flags under the sign; one flag recolors in the twin.
  c.strokeStyle = 'rgba(240,220,190,0.6)';
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(226, 308);
  c.quadraticCurveTo(280, 332, 334, 308);
  c.stroke();
  const flagColors = ['#e8574f', '#f2b84b', '#5fe3b3', '#7a9ae8', '#e87a8a'];
  for (let i = 0; i < 5; i++) {
    const t = (i + 0.5) / 5;
    const x = 226 + t * 108;
    const y = (1 - t) * (1 - t) * 308 + 2 * (1 - t) * t * 332 + t * t * 308;
    let color = flagColors[i];
    if (alt.has('bunting') && i === 2) color = '#f6ead2';
    tri(c, x - 10, y, x + 10, y, x, y + 20, color);
  }
  // Street, puddle reflections and a cat that only visits the twin.
  rect(c, 0, 382, W, 38, '#241d4a');
  ellipse(c, 150, 402, 90, 9, 'rgba(242,184,75,0.20)');
  ellipse(c, 420, 404, 100, 9, 'rgba(232,122,138,0.18)');
  ellipse(c, 280, 396, 56, 7, 'rgba(122,154,232,0.20)');
  if (alt.has('cat')) {
    ellipse(c, 292, 392, 17, 11, '#191430');
    circle(c, 308, 384, 9, '#191430');
    tri(c, 301, 379, 303, 369, 308, 377, '#191430');
    tri(c, 311, 377, 316, 368, 317, 379, '#191430');
    circle(c, 305, 384, 1.8, '#f7d774');
    circle(c, 312, 384, 1.8, '#f7d774');
    c.strokeStyle = '#191430';
    c.lineWidth = 5;
    c.lineCap = 'round';
    c.beginPath();
    c.arc(272, 384, 11, Math.PI * 0.8, Math.PI * 1.8);
    c.stroke();
  }
  // Barrels and sacks flanking the street.
  rrect(c, 8, 352, 30, 38, 6, '#7a5230');
  rect(c, 8, 362, 30, 4, '#543c28');
  rect(c, 8, 378, 30, 4, '#543c28');
  ellipse(c, 532, 378, 24, 17, '#8a7a5e');
  ellipse(c, 516, 386, 19, 13, '#9a8a6e');
  vignette(c);
}

/* ------------------------------------------------------------------ */
/* Scene 4 — Observatory in the Snow                                   */
/* ------------------------------------------------------------------ */

function paintObservatory(c, alt) {
  skyGrad(c, [[0, '#0e1a3d'], [0.5, '#1d3260'], [0.78, '#3a5a86'], [1, '#7a9ab8']]);
  sparkleField(c, 1234, 130, 250, '#eaf2ff', 1.7);
  if (alt.has('star')) {
    glow(c, 96, 62, 34, 'rgba(255,240,190,0.8)');
    star(c, 96, 62, 13, '#ffeecf');
  }
  // Aurora ribbons; the twin gains a violet band.
  const ribbon = (yBase, amp, color) => {
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(0, yBase);
    for (let x = 0; x <= W; x += 20) {
      c.lineTo(x, yBase + Math.sin(x / 90) * amp);
    }
    for (let x = W; x >= 0; x -= 20) {
      c.lineTo(x, yBase + 42 + Math.sin(x / 90 + 0.7) * amp);
    }
    c.closePath();
    c.fill();
  };
  ribbon(38, 16, 'rgba(95,227,179,0.30)');
  ribbon(74, 13, 'rgba(95,200,227,0.22)');
  if (alt.has('aurora')) ribbon(112, 11, 'rgba(190,130,255,0.30)');
  // Moon and far peaks.
  glow(c, 66, 128, 56, 'rgba(230,240,255,0.4)');
  circle(c, 66, 128, 21, '#eef3ff');
  circle(c, 58, 122, 4, '#cfdaf2');
  circle(c, 74, 136, 3, '#cfdaf2');
  poly(c, [[-10, 300], [110, 176], [230, 300]], '#5a76a8');
  poly(c, [[84, 206], [110, 176], [138, 208], [122, 200], [110, 212], [98, 200]], '#eef3ff');
  poly(c, [[150, 300], [300, 158], [450, 300]], '#4a6596');
  poly(c, [[268, 190], [300, 158], [334, 192], [316, 182], [300, 196], [284, 184]], '#f4f8ff');
  poly(c, [[380, 300], [486, 196], [570, 300]], '#5a76a8');
  poly(c, [[462, 220], [486, 196], [512, 222], [498, 214], [486, 226], [474, 214]], '#eef3ff');
  // Snowfield.
  const snow = c.createLinearGradient(0, 292, 0, H);
  snow.addColorStop(0, '#dfeaf8');
  snow.addColorStop(1, '#aebfde');
  c.fillStyle = snow;
  c.beginPath();
  c.moveTo(0, 308);
  c.quadraticCurveTo(180, 288, 360, 304);
  c.quadraticCurveTo(480, 314, 560, 300);
  c.lineTo(560, 420);
  c.lineTo(0, 420);
  c.closePath();
  c.fill();
  // Observatory dome and telescope on the right rise.
  rect(c, 402, 300, 104, 62, '#8a94b8');
  rect(c, 402, 300, 104, 10, '#6e78a0');
  c.fillStyle = '#d7deef';
  c.beginPath();
  c.arc(454, 302, 54, Math.PI, Math.PI * 2);
  c.closePath();
  c.fill();
  rect(c, 446, 240, 17, 64, '#2c3a5e');
  const tube = alt.has('telescope') ? '#c96a4a' : '#e8b84b';
  c.save();
  c.translate(454, 252);
  c.rotate(-0.62);
  rrect(c, -9, -64, 18, 74, 7, tube);
  rrect(c, -12, -72, 24, 14, 5, '#33304f');
  c.restore();
  windowPane(c, 424, 322, 15, 19, '#ffe9a8', '#4a5578');
  windowPane(c, 468, 322, alt.has('domeWindow') ? 15 : 15, 19,
    alt.has('domeWindow') ? '#33406e' : '#ffe9a8', '#4a5578');
  rect(c, 446, 330, 17, 32, '#4a3a30');
  // Cabin on the left with smoking chimney.
  rect(c, 66, 306, 132, 72, '#7a5238');
  for (let y = 318; y < 378; y += 14) stroke(c, [[66, y], [198, y]], 'rgba(70,45,28,0.55)', 3);
  poly(c, [[54, 308], [210, 308], [182, 264], [82, 264]], '#5e3d2a');
  poly(c, [[54, 308], [210, 308], [196, 290], [68, 290]], '#eef3ff');
  rect(c, 162, 238, 20, 34, '#8a6a58');
  rect(c, 158, 232, 28, 9, '#6e5244');
  const puffs = alt.has('smoke') ? 4 : 3;
  for (let i = 0; i < puffs; i++) {
    c.globalAlpha = 0.75 - i * 0.15;
    circle(c, 172 + i * 13, 218 - i * 19, 10 + i * 4, '#e8eef8');
  }
  c.globalAlpha = 1;
  windowPane(c, 84, 326, 20, 24, '#ffe9a8', '#4a3428');
  rect(c, 136, 324, 28, 54, '#5e4030');
  circle(c, 158, 352, 3, '#f2b84b');
  if (alt.has('wreath')) {
    ring(c, 150, 338, 10, '#2e7a4a', 6);
    circle(c, 150, 329, 3.4, '#d94f4f');
    circle(c, 141, 343, 3, '#d94f4f');
    circle(c, 159, 343, 3, '#d94f4f');
  }
  // Pines, one wearing a snow cap only in the twin.
  pine(c, 238, 372, 1.05, '#24503e', '#2e6e52');
  pine(c, 282, 386, 0.8, '#24503e', '#2e6e52');
  pine(c, 34, 392, 0.9, '#24503e', '#2e6e52');
  pine(c, 528, 388, 0.95, '#24503e', '#2e6e52');
  if (alt.has('pineSnow')) {
    ellipse(c, 238, 296, 17, 8, '#f4f8ff');
    ellipse(c, 226, 322, 20, 8, '#e8f0fc');
    ellipse(c, 252, 322, 18, 8, '#e8f0fc');
  }
  // Snowman center stage; scarf recolors in the twin.
  ellipse(c, 348, 402, 40, 9, 'rgba(90,110,160,0.35)');
  circle(c, 348, 378, 27, '#f7faff');
  circle(c, 348, 340, 20, '#f7faff');
  circle(c, 348, 314, 15, '#ffffff');
  circle(c, 342, 311, 2.4, '#22243a');
  circle(c, 354, 311, 2.4, '#22243a');
  tri(c, 348, 315, 348, 320, 366, 318, '#f28a3a');
  circle(c, 348, 336, 2.6, '#22243a');
  circle(c, 348, 348, 2.6, '#22243a');
  const scarf = alt.has('snowman') ? '#5a6eb8' : '#d94f4f';
  rrect(c, 332, 324, 33, 10, 5, scarf);
  rrect(c, 354, 330, 10, 24, 4, scarf);
  stroke(c, [[330, 342], [302, 324]], '#6e4a30', 5);
  stroke(c, [[366, 342], [392, 322]], '#6e4a30', 5);
  // Wooden sled leaning by the cabin; runners recolor in the twin.
  const sled = alt.has('sled') ? '#1f8a8c' : '#b85c48';
  for (let i = 0; i < 4; i++) rect(c, 214 + i * 4, 384 - i * 7, 58, 5, sled);
  stroke(c, [[212, 404], [282, 404], [292, 394]], '#6e4a30', 5);
  stroke(c, [[226, 390], [226, 404]], '#6e4a30', 4);
  stroke(c, [[262, 376], [262, 404]], '#6e4a30', 4);
  // Footprints wandering to the dome.
  const rand = rng(55);
  for (let i = 0; i < 9; i++) {
    ellipse(c, 216 + i * 24 + (rand() - 0.5) * 6, 408 - i * 3 + (i % 2) * 7, 6, 3.4,
      'rgba(120,145,190,0.55)', 0.3);
  }
  vignette(c);
}

/* ------------------------------------------------------------------ */
/* Scene table                                                         */
/* ------------------------------------------------------------------ */

export const SCENES = [
  {
    id: 'harbor',
    name: 'Harbor at First Light',
    blurb: 'A fishing harbor wakes under a striped lighthouse.',
    seconds: 180,
    paint: paintHarbor,
    diffs: [
      { id: 'sun', x: 246, y: 158, r: 50, label: 'The sun grew a halo' },
      { id: 'lighthouse', x: 490, y: 246, r: 34, label: 'Lighthouse stripes turned teal' },
      { id: 'sail', x: 322, y: 292, r: 38, label: 'The sail gained red stripes' },
      { id: 'flag', x: 135, y: 153, r: 26, label: 'A teal pennant appeared' },
      { id: 'window', x: 111, y: 235, r: 24, label: 'One window went dark' },
      { id: 'bird', x: 392, y: 70, r: 26, label: 'An extra gull joined' },
      { id: 'buoy', x: 392, y: 372, r: 26, label: 'The buoy turned gold' },
      { id: 'barrel', x: 432, y: 350, r: 30, label: 'A third barrel was stacked' },
    ],
  },
  {
    id: 'glasshouse',
    name: 'The Glasshouse',
    blurb: 'Sunlight, ferns and one very sleepy cat.',
    seconds: 180,
    paint: paintGlasshouse,
    diffs: [
      { id: 'butterfly', x: 251, y: 110, r: 34, label: 'The butterfly blushed pink' },
      { id: 'jar', x: 95, y: 180, r: 26, label: 'A shelf jar changed color' },
      { id: 'lamp', x: 330, y: 92, r: 36, label: 'The hanging lamp lit up' },
      { id: 'sunflower', x: 486, y: 212, r: 44, label: 'The sunflower turned coral' },
      { id: 'leaf', x: 112, y: 292, r: 34, label: 'A monstera leaf went missing' },
      { id: 'pot', x: 150, y: 358, r: 38, label: 'The big pot gained stripes' },
      { id: 'can', x: 420, y: 356, r: 40, label: 'The watering can turned teal' },
      { id: 'cat', x: 44, y: 366, r: 34, label: "The cat's tail curled up" },
    ],
  },
  {
    id: 'market',
    name: 'Lantern Market',
    blurb: 'Night stalls, string lanterns and warm puddles.',
    seconds: 210,
    paint: paintMarket,
    diffs: [
      { id: 'moon', x: 492, y: 58, r: 38, label: 'The moon became full' },
      { id: 'lantern', x: 280, y: 110, r: 34, label: 'One lantern turned mint' },
      { id: 'awning', x: 128, y: 270, r: 44, label: 'The awning stripes turned teal' },
      { id: 'fruit', x: 132, y: 322, r: 34, label: 'Oranges became green apples' },
      { id: 'sign', x: 280, y: 273, r: 34, label: 'The sign lost its star' },
      { id: 'bunting', x: 280, y: 330, r: 30, label: 'A bunting flag turned cream' },
      { id: 'cat', x: 294, y: 386, r: 34, label: 'A black cat slipped in' },
    ],
  },
  {
    id: 'observatory',
    name: 'Observatory in the Snow',
    blurb: 'Aurora light over a cabin, a dome and a snowman.',
    seconds: 210,
    paint: paintObservatory,
    diffs: [
      { id: 'aurora', x: 300, y: 128, r: 52, label: 'A violet aurora band appeared' },
      { id: 'star', x: 96, y: 62, r: 32, label: 'A bright star flared' },
      { id: 'telescope', x: 472, y: 222, r: 42, label: 'The telescope turned copper' },
      { id: 'smoke', x: 196, y: 178, r: 40, label: 'The chimney puffed once more' },
      { id: 'wreath', x: 150, y: 338, r: 26, label: 'A wreath appeared on the door' },
      { id: 'pineSnow', x: 238, y: 312, r: 40, label: 'Snow settled on the tall pine' },
      { id: 'snowman', x: 348, y: 338, r: 40, label: "The snowman's scarf turned blue" },
      { id: 'sled', x: 246, y: 386, r: 40, label: 'The sled turned teal' },
      { id: 'domeWindow', x: 475, y: 331, r: 26, label: 'A dome window went dark' },
    ],
  },
];
