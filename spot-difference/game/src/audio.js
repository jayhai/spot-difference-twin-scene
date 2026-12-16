// Twinlight Atelier — every sound is synthesized live with WebAudio.
// No audio files, no network: small oscillators and filtered noise only.

let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function setMuted(value) {
  muted = value;
  return muted;
}

export function isMuted() {
  return muted;
}

// One soft plucked note: triangle body plus a quiet sine octave above it.
function pluck(freq, at, dur, gain) {
  const ac = ensure();
  if (!ac || muted) return;
  const t0 = ac.currentTime + at;
  const out = ac.createGain();
  out.gain.setValueAtTime(0, t0);
  out.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  out.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  out.connect(ac.destination);
  for (const [type, mult, level] of [['triangle', 1, 1], ['sine', 2, 0.35]]) {
    const osc = ac.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq * mult, t0);
    const g = ac.createGain();
    g.gain.value = level;
    osc.connect(g).connect(out);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }
}

// A short breath of filtered noise, for brush strokes and paper sounds.
function hush(at, dur, gain, cutoff) {
  const ac = ensure();
  if (!ac || muted) return;
  const t0 = ac.currentTime + at;
  const len = Math.max(1, Math.floor(ac.sampleRate * dur));
  const buffer = ac.createBuffer(1, len, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource();
  src.buffer = buffer;
  const filter = ac.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = cutoff;
  const g = ac.createGain();
  g.gain.value = gain;
  src.connect(filter).connect(g).connect(ac.destination);
  src.start(t0);
}

// Pentatonic ladder so a streak of finds climbs like a little melody.
const LADDER = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98];

export const sfx = {
  find(combo = 0) {
    const note = LADDER[Math.min(combo, LADDER.length - 1)];
    pluck(note, 0, 0.55, 0.22);
    pluck(note * 1.5, 0.07, 0.5, 0.12);
    hush(0, 0.12, 0.05, 5200);
  },
  miss() {
    pluck(196.0, 0, 0.28, 0.16);
    pluck(185.0, 0.09, 0.34, 0.14);
    hush(0, 0.18, 0.07, 900);
  },
  hint() {
    pluck(1567.98, 0, 0.4, 0.1);
    pluck(2093.0, 0.12, 0.5, 0.08);
  },
  tick() {
    pluck(1174.66, 0, 0.09, 0.05);
  },
  levelClear() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => pluck(f, i * 0.13, 0.8, 0.2));
    hush(0.1, 0.5, 0.04, 6000);
  },
  campaignClear() {
    [392.0, 523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, i) =>
      pluck(f, i * 0.16, 1.1, 0.2));
    pluck(261.63, 0, 1.6, 0.12);
    pluck(329.63, 0.02, 1.6, 0.1);
  },
  timeUp() {
    [440.0, 349.23, 293.66].forEach((f, i) => pluck(f, i * 0.22, 0.7, 0.16));
  },
  click() {
    pluck(880.0, 0, 0.12, 0.07);
  },
};
