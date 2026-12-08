// Web Audio synth: a bright, quickly decaying "toy piano" tone plus a few effects.
// No audio files, so everything works offline and stays tiny.
let ctx = null;
let master = null;

export function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    ctx = new AC();
    master = ctx.createDynamicsCompressor();
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function voice(f, when, dur, type, gain) {
  const c = audio();
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, when);
  g.gain.exponentialRampToValueAtTime(gain, when + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
  o.connect(g).connect(master);
  o.start(when);
  o.stop(when + dur + 0.05);
}

/** Toy piano note: fundamental + slightly inharmonic metallic partial. */
export function playTone(f, { at = 0, length = 1 } = {}) {
  const c = audio();
  const t = c.currentTime + at;
  const dur = Math.min(2.2, 0.9 + length * 0.4);
  voice(f, t, dur, 'triangle', 0.5);
  voice(f * 2, t, dur * 0.6, 'sine', 0.18);
  voice(f * 3.9, t, 0.25, 'sine', 0.08);
  // Phone speakers barely play below ~250 Hz: give low notes strong upper partials
  // so the ear still hears their pitch (and hears them as clearly low).
  if (f < 250) {
    voice(f * 2, t, dur * 0.8, 'triangle', 0.35);
    voice(f * 3, t, dur * 0.5, 'sine', 0.18);
    voice(f * 4, t, dur * 0.3, 'sine', 0.1);
  }
}

export function playClap({ at = 0 } = {}) {
  const c = audio();
  const t = c.currentTime + at;
  const len = 0.12;
  const buf = c.createBuffer(1, Math.floor(c.sampleRate * len), c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3;
  const src = c.createBufferSource();
  const bp = c.createBiquadFilter();
  bp.type = 'bandpass'; bp.frequency.value = 1400; bp.Q.value = 0.8;
  const g = c.createGain(); g.gain.value = 0.9;
  src.buffer = buf;
  src.connect(bp).connect(g).connect(master);
  src.start(t);
}

export function playDrum({ at = 0 } = {}) {
  const c = audio();
  const t = c.currentTime + at;
  const o = c.createOscillator();
  const g = c.createGain();
  o.frequency.setValueAtTime(180, t);
  o.frequency.exponentialRampToValueAtTime(60, t + 0.25);
  g.gain.setValueAtTime(0.9, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
  o.connect(g).connect(master);
  o.start(t); o.stop(t + 0.4);
}

/** Happy rising arpeggio for a correct answer or a finished game. */
export function playCheer(big = false) {
  const base = [523.25, 659.25, 783.99, 1046.5];
  const notes = big ? [...base, 1318.5] : base.slice(0, 3);
  notes.forEach((f, i) => playTone(f, { at: i * 0.09, length: 0.3 }));
}
