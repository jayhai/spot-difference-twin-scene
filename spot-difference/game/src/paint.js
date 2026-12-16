// Twinlight Atelier — canvas painting primitives.
// Every scene is drawn from code: gradients, shapes and a little seeded
// scatter. No image files anywhere in the game.

export const W = 560;
export const H = 420;

// Deterministic scatter so both panels share identical texture.
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function skyGrad(c, stops) {
  const g = c.createLinearGradient(0, 0, 0, H);
  for (const [at, color] of stops) g.addColorStop(at, color);
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
}

export function circle(c, x, y, r, color) {
  c.fillStyle = color;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
}

export function ellipse(c, x, y, rx, ry, color, rot = 0) {
  c.fillStyle = color;
  c.beginPath();
  c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  c.fill();
}

export function rect(c, x, y, w, h, color) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}

export function rrect(c, x, y, w, h, r, color) {
  c.fillStyle = color;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
}

export function tri(c, x1, y1, x2, y2, x3, y3, color) {
  c.fillStyle = color;
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.lineTo(x3, y3);
  c.closePath();
  c.fill();
}

export function poly(c, points, color) {
  c.fillStyle = color;
  c.beginPath();
  c.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) c.lineTo(points[i][0], points[i][1]);
  c.closePath();
  c.fill();
}

export function stroke(c, points, color, width, cap = 'round') {
  c.strokeStyle = color;
  c.lineWidth = width;
  c.lineCap = cap;
  c.lineJoin = 'round';
  c.beginPath();
  c.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) c.lineTo(points[i][0], points[i][1]);
  c.stroke();
}

export function ring(c, x, y, r, color, width) {
  c.strokeStyle = color;
  c.lineWidth = width;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.stroke();
}

export function glow(c, x, y, r, color) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
}

export function cloud(c, x, y, s, color) {
  ellipse(c, x, y, 34 * s, 13 * s, color);
  ellipse(c, x - 24 * s, y + 4 * s, 22 * s, 10 * s, color);
  ellipse(c, x + 26 * s, y + 4 * s, 24 * s, 11 * s, color);
  ellipse(c, x + 2 * s, y - 9 * s, 22 * s, 12 * s, color);
}

export function pine(c, x, y, s, dark, light) {
  rect(c, x - 3 * s, y - 14 * s, 6 * s, 16 * s, '#5a4030');
  tri(c, x - 20 * s, y - 10 * s, x + 20 * s, y - 10 * s, x, y - 52 * s, dark);
  tri(c, x - 16 * s, y - 34 * s, x + 16 * s, y - 34 * s, x, y - 72 * s, dark);
  tri(c, x - 11 * s, y - 56 * s, x + 11 * s, y - 56 * s, x, y - 90 * s, light);
}

export function roundTree(c, x, y, s, trunk, leaf, leafHi) {
  rect(c, x - 4 * s, y - 34 * s, 8 * s, 36 * s, trunk);
  circle(c, x, y - 58 * s, 30 * s, leaf);
  circle(c, x - 24 * s, y - 42 * s, 21 * s, leaf);
  circle(c, x + 24 * s, y - 42 * s, 21 * s, leaf);
  circle(c, x - 10 * s, y - 70 * s, 13 * s, leafHi);
  circle(c, x + 14 * s, y - 54 * s, 9 * s, leafHi);
}

export function bird(c, x, y, s, color) {
  stroke(c, [[x - 10 * s, y], [x - 2 * s, y - 5 * s], [x, y]], color, 2.4 * s);
  stroke(c, [[x, y], [x + 3 * s, y - 5 * s], [x + 11 * s, y - 1 * s]], color, 2.4 * s);
}

export function star(c, x, y, r, color) {
  c.fillStyle = color;
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.closePath();
  c.fill();
}

export function lantern(c, x, y, s, body, cap) {
  glow(c, x, y, 34 * s, 'rgba(255,190,90,0.35)');
  ellipse(c, x, y, 13 * s, 16 * s, body);
  ellipse(c, x - 4 * s, y - 4 * s, 5 * s, 9 * s, 'rgba(255,255,255,0.35)');
  rect(c, x - 7 * s, y - 19 * s, 14 * s, 4 * s, cap);
  rect(c, x - 7 * s, y + 15 * s, 14 * s, 4 * s, cap);
  stroke(c, [[x, y + 19 * s], [x, y + 30 * s]], cap, 2 * s);
  circle(c, x, y + 33 * s, 3 * s, cap);
}

export function windowPane(c, x, y, w, h, lit, frame) {
  rect(c, x - 2, y - 2, w + 4, h + 4, frame);
  rect(c, x, y, w, h, lit);
  stroke(c, [[x + w / 2, y], [x + w / 2, y + h]], frame, 2);
  stroke(c, [[x, y + h / 2], [x + w, y + h / 2]], frame, 2);
}

export function flower(c, x, y, s, petal, center) {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    circle(c, x + Math.cos(a) * 6 * s, y + Math.sin(a) * 6 * s, 5 * s, petal);
  }
  circle(c, x, y, 4 * s, center);
}

export function sparkleField(c, seed, count, yMax, color, maxR = 1.8) {
  const rand = rng(seed);
  for (let i = 0; i < count; i++) {
    const x = rand() * W;
    const y = rand() * yMax;
    const r = 0.6 + rand() * maxR;
    c.globalAlpha = 0.35 + rand() * 0.65;
    circle(c, x, y, r, color);
  }
  c.globalAlpha = 1;
}

// Soft vignette baked into each panel so the pair reads as paintings.
export function vignette(c) {
  const g = c.createRadialGradient(W / 2, H / 2, H * 0.42, W / 2, H / 2, H * 0.95);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(10,6,24,0.28)');
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
}
