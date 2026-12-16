// Twinlight Atelier — game state, input, scoring and the render loop.
// Two canvases show the same painting; the twin carries every difference
// from scenes.js. Clicking either panel marks a find on both.

import { SCENES } from './scenes.js';
import { W, H } from './paint.js';
import { sfx, setMuted, isMuted } from './audio.js';

const $ = (id) => document.getElementById(id);
const cvL = $('cvL');
const cvR = $('cvR');
const ctxL = cvL.getContext('2d');
const ctxR = cvR.getContext('2d');
const params = new URLSearchParams(location.search);

const state = {
  sceneIndex: 0,
  found: new Set(),
  score: 0,
  campaign: 0,
  combo: 0,
  bestCombo: 0,
  misses: 0,
  hintsLeft: 3,
  timeLeft: 0,
  playing: false,
  paused: false,
  finished: false,
  hintId: null,
  hintUntil: 0,
  marks: [], // {x, y, at, kind: 'found' | 'miss'}
  lens: { x: W / 2, y: H / 2, panel: 0, visible: false },
  stars: JSON.parse(localStorage.getItem('twinlight-stars') || '{}'),
  best: Number(localStorage.getItem('twinlight-best') || 0),
};

const scene = () => SCENES[state.sceneIndex];
const remaining = () => scene().diffs.length - state.found.size;

function fmtTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

let toastTimer = 0;
function toast(text) {
  const el = $('toast');
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 1900);
}

function buildLevelBar() {
  const nav = $('levels');
  nav.querySelectorAll('.lvl').forEach((el) => el.remove());
  SCENES.forEach((sc, i) => {
    const btn = document.createElement('button');
    btn.className = 'lvl' + (i === state.sceneIndex ? ' on' : '');
    const stars = state.stars[sc.id] || 0;
    btn.innerHTML = `${i + 1}. ${sc.name}` +
      (stars ? `<span class="stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</span>` : '');
    btn.title = sc.blurb;
    btn.addEventListener('click', () => { sfx.click(); startScene(i); });
    nav.appendChild(btn);
  });
}

function buildDots() {
  const dots = $('dots');
  dots.innerHTML = '';
  scene().diffs.forEach((d) => {
    const dot = document.createElement('div');
    dot.className = 'dot' + (state.found.has(d.id) ? ' found' : '');
    dots.appendChild(dot);
  });
}

function syncHud() {
  $('remain').textContent = remaining();
  $('total').textContent = scene().diffs.length;
  $('timer').textContent = fmtTime(state.timeLeft);
  $('timerCard').classList.toggle('danger', state.playing && state.timeLeft <= 30);
  $('score').textContent = state.campaign + state.score;
  $('sceneName').textContent = scene().name;
  $('hints').textContent = state.hintsLeft;
  $('hintBtn').disabled = state.hintsLeft <= 0 || !state.playing;
  $('combo').textContent = state.combo >= 2 ? `Combo ×${state.combo} — keep the streak!` : '';
  $('bestBox').innerHTML = `Campaign best<br><b>${state.best ? state.best.toLocaleString() : '—'}</b>`;
  buildDots();
}

function startScene(index, keepCampaign = false) {
  state.sceneIndex = index;
  state.found = new Set();
  state.score = 0;
  state.combo = 0;
  state.misses = 0;
  state.hintsLeft = 3;
  state.timeLeft = scene().seconds;
  state.playing = true;
  state.paused = false;
  state.finished = false;
  state.hintId = null;
  state.marks = [];
  if (!keepCampaign) state.campaign = 0;
  $('overlay').classList.remove('show');
  $('pauseBtn').textContent = '❚❚';
  buildLevelBar();
  syncHud();
  toast(`${scene().name} — ${scene().diffs.length} differences hide in the twin`);
}

function starRating() {
  const timeRatio = state.timeLeft / scene().seconds;
  if (state.misses === 0 && timeRatio > 0.35) return 3;
  if (state.misses <= 3 && timeRatio > 0.12) return 2;
  return 1;
}

function showSheet(html) {
  $('sheet').innerHTML = html;
  $('overlay').classList.add('show');
}

function finishScene(won) {
  state.playing = false;
  state.finished = true;
  const isLast = state.sceneIndex === SCENES.length - 1;
  if (won) {
    const timeBonus = Math.round(state.timeLeft) * 10;
    state.score += timeBonus;
    const stars = starRating();
    if (stars > (state.stars[scene().id] || 0)) {
      state.stars[scene().id] = stars;
      localStorage.setItem('twinlight-stars', JSON.stringify(state.stars));
    }
    state.campaign += state.score;
    const sceneScore = state.score;
    state.score = 0;
    if (isLast) {
      if (state.campaign > state.best) {
        state.best = state.campaign;
        localStorage.setItem('twinlight-best', String(state.best));
      }
      sfx.campaignClear();
      showSheet(`
        <h2>✦ Gallery Complete ✦</h2>
        <p>Every twin in the atelier has given up its secrets.<br>
        Best combo ×${Math.max(state.bestCombo, 1)} · ${'★'.repeat(stars)}${'☆'.repeat(3 - stars)} on the final scene</p>
        <div class="big">${state.campaign.toLocaleString()}</div>
        <p>campaign score${state.campaign >= state.best ? ' — a new best!' : ''}</p>
        <div class="row">
          <button class="primary" id="againBtn">Walk the gallery again</button>
        </div>`);
      $('againBtn').addEventListener('click', () => startScene(0));
    } else {
      sfx.levelClear();
      showSheet(`
        <h2>${scene().name} — Solved!</h2>
        <p>${'★'.repeat(stars)}${'☆'.repeat(3 - stars)} · ${state.misses} wrong guess${state.misses === 1 ? '' : 'es'}
        · time bonus +${timeBonus.toLocaleString()}</p>
        <div class="big">${sceneScore.toLocaleString()}</div>
        <p>scene score · campaign ${state.campaign.toLocaleString()}</p>
        <div class="row">
          <button id="replayBtn">Replay scene</button>
          <button class="primary" id="nextBtn">Next: ${SCENES[state.sceneIndex + 1].name} →</button>
        </div>`);
      $('nextBtn').addEventListener('click', () => startScene(state.sceneIndex + 1, true));
      $('replayBtn').addEventListener('click', () => startScene(state.sceneIndex, true));
    }
  } else {
    sfx.timeUp();
    const left = remaining();
    showSheet(`
      <h2>The light faded…</h2>
      <p>${left} difference${left === 1 ? '' : 's'} still hide${left === 1 ? 's' : ''} in ${scene().name}.<br>
      The rings now show where they were — study them, then try again.</p>
      <div class="big">${state.found.size} / ${scene().diffs.length}</div>
      <p>found before dark</p>
      <div class="row">
        <button class="primary" id="retryBtn">Relight the lamps</button>
      </div>`);
    $('retryBtn').addEventListener('click', () => startScene(state.sceneIndex, true));
  }
  buildLevelBar();
  syncHud();
}

function guess(x, y, panel) {
  if (!state.playing || state.paused) return;
  const hit = scene().diffs.find((d) =>
    !state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r);
  if (hit) {
    state.found.add(hit.id);
    state.combo += 1;
    state.bestCombo = Math.max(state.bestCombo, state.combo);
    const gained = 200 + (state.combo - 1) * 60;
    state.score += gained;
    state.marks.push({ x: hit.x, y: hit.y, at: performance.now(), kind: 'found' });
    if (state.hintId === hit.id) state.hintId = null;
    sfx.find(state.combo - 1);
    toast(`✓ ${hit.label}  +${gained}`);
    syncHud();
    if (remaining() === 0) setTimeout(() => finishScene(true), 650);
  } else {
    const already = scene().diffs.some((d) =>
      state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r);
    if (already) { toast('Already found — keep hunting'); return; }
    state.combo = 0;
    state.misses += 1;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.score = Math.max(0, state.score - 40);
    state.marks.push({ x, y, at: performance.now(), kind: 'miss', panel });
    const frame = panel === 0 ? $('frameL') : $('frameR');
    frame.classList.remove('shake');
    void frame.offsetWidth;
    frame.classList.add('shake');
    sfx.miss();
    toast('✗ Not a difference — 5 seconds of light lost');
    syncHud();
    if (state.timeLeft <= 0) finishScene(false);
  }
}

function useHint() {
  if (!state.playing || state.paused || state.hintsLeft <= 0) return;
  const open = scene().diffs.filter((d) => !state.found.has(d.id));
  if (!open.length) return;
  const pick = open[Math.floor(Math.random() * open.length)];
  state.hintsLeft -= 1;
  state.hintId = pick.id;
  state.hintUntil = performance.now() + 2600;
  state.score = Math.max(0, state.score - 150);
  sfx.hint();
  toast('✦ The lamp glows near a hidden difference (−150)');
  syncHud();
}

function togglePause() {
  if (!state.playing) return;
  state.paused = !state.paused;
  $('pauseBtn').textContent = state.paused ? '▶' : '❚❚';
  if (state.paused) {
    showSheet(`<h2>Paused</h2><p>The paintings wait, patiently.</p>
      <div class="row"><button class="primary" id="resumeBtn">Resume</button></div>`);
    $('resumeBtn').addEventListener('click', togglePause);
  } else {
    $('overlay').classList.remove('show');
  }
}

/* ------------------------------ drawing ------------------------------ */

function drawMarkers(c, now) {
  for (const d of scene().diffs) {
    const found = state.found.has(d.id);
    const reveal = state.finished && !found;
    if (!found && !reveal) continue;
    const pulse = 1 + Math.sin(now / 280) * 0.045;
    const r = Math.max(20, d.r * 0.72) * pulse;
    c.strokeStyle = found ? '#5fe3b3' : '#ff7a8a';
    c.lineWidth = 4;
    c.beginPath();
    c.arc(d.x, d.y, r, 0, Math.PI * 2);
    c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.85)';
    c.lineWidth = 1.6;
    c.beginPath();
    c.arc(d.x, d.y, r + 3.5, 0, Math.PI * 2);
    c.stroke();
    if (found) {
      c.strokeStyle = '#5fe3b3';
      c.lineWidth = 4;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(d.x - 8, d.y + 1);
      c.lineTo(d.x - 2, d.y + 8);
      c.lineTo(d.x + 10, d.y - 8);
      c.stroke();
    }
  }
  // Hint glow: a breathing ring around one unfound difference.
  if (state.hintId && now < state.hintUntil) {
    const d = scene().diffs.find((item) => item.id === state.hintId);
    if (d && !state.found.has(d.id)) {
      const r = 34 + Math.sin(now / 130) * 9;
      const g = c.createRadialGradient(d.x, d.y, 4, d.x, d.y, r + 22);
      g.addColorStop(0, 'rgba(242,184,75,0.30)');
      g.addColorStop(1, 'rgba(242,184,75,0)');
      c.fillStyle = g;
      c.beginPath();
      c.arc(d.x, d.y, r + 22, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = '#f2b84b';
      c.lineWidth = 3;
      c.setLineDash([8, 7]);
      c.beginPath();
      c.arc(d.x, d.y, r, 0, Math.PI * 2);
      c.stroke();
      c.setLineDash([]);
    }
  }
  // Fresh marks bloom and fade: a ring for finds, a cross for misses.
  state.marks = state.marks.filter((m) => now - m.at < 700);
  for (const m of state.marks) {
    const t = (now - m.at) / 700;
    c.globalAlpha = 1 - t;
    if (m.kind === 'found') {
      c.strokeStyle = '#ffe9a8';
      c.lineWidth = 3;
      c.beginPath();
      c.arc(m.x, m.y, 16 + t * 46, 0, Math.PI * 2);
      c.stroke();
    } else {
      c.strokeStyle = '#ff7a8a';
      c.lineWidth = 4;
      c.lineCap = 'round';
      const s = 11;
      c.beginPath();
      c.moveTo(m.x - s, m.y - s); c.lineTo(m.x + s, m.y + s);
      c.moveTo(m.x + s, m.y - s); c.lineTo(m.x - s, m.y + s);
      c.stroke();
    }
    c.globalAlpha = 1;
  }
}

function drawLens(c, panel) {
  if (!state.lens.visible || state.lens.panel !== panel) return;
  const { x, y } = state.lens;
  c.strokeStyle = 'rgba(255,233,168,0.95)';
  c.lineWidth = 2.4;
  c.beginPath();
  c.arc(x, y, 21, 0, Math.PI * 2);
  c.stroke();
  c.beginPath();
  c.moveTo(x - 30, y); c.lineTo(x - 12, y);
  c.moveTo(x + 12, y); c.lineTo(x + 30, y);
  c.moveTo(x, y - 30); c.lineTo(x, y - 12);
  c.moveTo(x, y + 12); c.lineTo(x, y + 30);
  c.stroke();
  c.fillStyle = '#ffe9a8';
  c.beginPath();
  c.arc(x, y, 2.6, 0, Math.PI * 2);
  c.fill();
}

function render(now) {
  const all = new Set(scene().diffs.map((d) => d.id));
  scene().paint(ctxL, new Set());
  scene().paint(ctxR, all);
  drawMarkers(ctxL, now);
  drawMarkers(ctxR, now);
  drawLens(ctxL, 0);
  drawLens(ctxR, 1);
}

/* ------------------------------ main loop ------------------------------ */

let lastTick = performance.now();
let lastWholeSecond = -1;
function loop(now) {
  const dt = Math.min(0.1, (now - lastTick) / 1000);
  lastTick = now;
  if (state.playing && !state.paused && !params.has('shot')) {
    state.timeLeft -= dt;
    const whole = Math.ceil(state.timeLeft);
    if (whole !== lastWholeSecond) {
      lastWholeSecond = whole;
      if (whole <= 10 && whole > 0) sfx.tick();
      syncHud();
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      finishScene(false);
    }
  }
  render(now);
  requestAnimationFrame(loop);
}

/* ------------------------------ input ------------------------------ */

function canvasPoint(canvas, event) {
  const box = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - box.left) / box.width) * W,
    y: ((event.clientY - box.top) / box.height) * H,
  };
}

for (const [canvas, panel] of [[cvL, 0], [cvR, 1]]) {
  canvas.addEventListener('pointerdown', (event) => {
    const p = canvasPoint(canvas, event);
    state.lens = { x: p.x, y: p.y, panel, visible: false };
    guess(p.x, p.y, panel);
  });
  canvas.addEventListener('pointermove', (event) => {
    const p = canvasPoint(canvas, event);
    if (state.lens.visible) state.lens = { x: p.x, y: p.y, panel, visible: true };
  });
}

$('hintBtn').addEventListener('click', useHint);
$('pauseBtn').addEventListener('click', togglePause);
$('restartBtn').addEventListener('click', () => { sfx.click(); startScene(state.sceneIndex, true); });
$('muteBtn').addEventListener('click', () => {
  $('muteBtn').textContent = setMuted(!isMuted()) ? '✕' : '♪';
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  const step = event.shiftKey ? 42 : 16;
  if (key.startsWith('arrow')) {
    event.preventDefault();
    state.lens.visible = true;
    if (key === 'arrowleft') state.lens.x -= step;
    if (key === 'arrowright') state.lens.x += step;
    if (key === 'arrowup') state.lens.y -= step;
    if (key === 'arrowdown') state.lens.y += step;
    if (state.lens.x < 0) { state.lens.panel = 0; state.lens.x = W; }
    if (state.lens.x > W) { state.lens.panel = 1; state.lens.x = 0; }
    state.lens.x = Math.max(0, Math.min(W, state.lens.x));
    state.lens.y = Math.max(0, Math.min(H, state.lens.y));
  } else if (key === 'enter' || key === ' ') {
    event.preventDefault();
    state.lens.visible = true;
    guess(state.lens.x, state.lens.y, state.lens.panel);
  } else if (key === 'tab') {
    event.preventDefault();
    state.lens.visible = true;
    state.lens.panel = state.lens.panel === 0 ? 1 : 0;
  } else if (key === 'h') useHint();
  else if (key === 'p' || key === 'escape') togglePause();
  else if (key === 'r') startScene(state.sceneIndex, true);
  else if (key === 'm') $('muteBtn').click();
  else if (['1', '2', '3', '4'].includes(key)) startScene(Number(key) - 1);
});

/* ------------------------------ boot ------------------------------ */

// Screenshot states (?shot=play|market|clear) stage a real mid-game
// moment so the gallery photographs show the hunt in progress.
function stageShot(kind) {
  if (kind === 'market') {
    startScene(2);
    for (const id of ['moon', 'awning', 'fruit']) state.found.add(id);
    state.combo = 3;
    state.score = 780;
    state.timeLeft = 154;
  } else if (kind === 'observatory') {
    startScene(3);
    for (const id of ['aurora', 'snowman', 'wreath', 'sled']) state.found.add(id);
    state.combo = 4;
    state.score = 1040;
    state.timeLeft = 121;
    state.hintId = 'telescope';
    state.hintUntil = performance.now() + 600000;
  } else if (kind === 'clear') {
    startScene(1);
    for (const d of scene().diffs) state.found.add(d.id);
    state.score = 1960;
    state.timeLeft = 74;
    state.misses = 1;
    finishScene(true);
  } else {
    startScene(0);
    for (const id of ['sail', 'window', 'buoy']) state.found.add(id);
    state.combo = 3;
    state.bestCombo = 3;
    state.score = 780;
    state.timeLeft = 137;
  }
  syncHud();
}

if (params.has('shot')) stageShot(params.get('shot'));
else startScene(0);
requestAnimationFrame(loop);

// Exposed for local play-testing in the console.
window.twinlight = { state, guess, useHint, startScene, SCENES };
