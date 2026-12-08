// Note model. A note is a string like "C4" or "F#4" (sharps only).
const SEMIS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export const NOTE_STYLE = {
  C: { color: 'var(--note-c)', shape: 'circle', solfege: { en: 'Do', he: 'דו' } },
  D: { color: 'var(--note-d)', shape: 'triangle', solfege: { en: 'Re', he: 'רה' } },
  E: { color: 'var(--note-e)', shape: 'square', solfege: { en: 'Mi', he: 'מי' } },
  F: { color: 'var(--note-f)', shape: 'heart', solfege: { en: 'Fa', he: 'פה' } },
  G: { color: 'var(--note-g)', shape: 'star', solfege: { en: 'Sol', he: 'סול' } },
  A: { color: 'var(--note-a)', shape: 'diamond', solfege: { en: 'La', he: 'לה' } },
  B: { color: 'var(--note-b)', shape: 'moon', solfege: { en: 'Ti', he: 'סי' } },
};

// Yellow and orange are too light for white text: those balls use dark text.
export const DARK_TEXT = new Set(['E', 'D']);

export function midi(note) {
  const m = /^([A-G])(#?)(\d)$/.exec(note);
  if (!m) throw new Error(`Bad note ${note}`);
  return 12 * (Number(m[3]) + 1) + SEMIS[m[1]] + (m[2] ? 1 : 0);
}

export function fromMidi(n) {
  return `${NAMES[n % 12]}${Math.floor(n / 12) - 1}`;
}

export const freq = (note) => 440 * 2 ** ((midi(note) - 69) / 12);
export const letter = (note) => note[0];
export const isBlack = (note) => note[1] === '#';

/** Every key from `low` to `high` inclusive, in order. */
export function keyRange(low, high) {
  const out = [];
  for (let n = midi(low); n <= midi(high); n++) out.push(fromMidi(n));
  return out;
}

/** Label for a white key, per the "note names" setting. */
export function noteLabel(note, mode, lang) {
  if (isBlack(note) || mode === 'colors') return '';
  return mode === 'solfege' ? NOTE_STYLE[letter(note)].solfege[lang] : letter(note);
}

/** Pad a set of notes out to a comfortable keyboard: whole white keys either side. */
export function rangeFor(notes, minWhite = 8) {
  let lo = Math.min(...notes.map(midi));
  let hi = Math.max(...notes.map(midi));
  const white = (n) => !isBlack(fromMidi(n));
  lo -= 1; hi += 1;
  while (!white(lo)) lo -= 1;
  while (!white(hi)) hi += 1;
  const countWhite = () => keyRange(fromMidi(lo), fromMidi(hi)).filter((k) => !isBlack(k)).length;
  let toggle = true;
  while (countWhite() < minWhite) {
    if (toggle) { do hi += 1; while (!white(hi)); } else { do lo -= 1; while (!white(lo)); }
    toggle = !toggle;
  }
  return [fromMidi(lo), fromMidi(hi)];
}

export const FULL_RANGE = ['C4', 'B5'];
