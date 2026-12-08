import { useCallback, useState } from 'react';
import { starsFor } from './useCheer.js';
import { isBlack, letter, keyRange } from '../config/notes.js';

// "Twins & triplets": tap each group of 2 (then 3) black keys.
// "Find Do": tap every key of one note (Do, then Mi, then Sol).
export const GROUPS_RANGE = ['C4', 'B5'];
export const FIND_RANGE = ['C4', 'C6'];
const TWIN = new Set(['C#', 'D#']);
const groupOf = (note) => {
  const octave = note.slice(-1);
  const name = note.slice(0, -1);
  return TWIN.has(name) ? ['C#', 'D#'].map((n) => n + octave) : ['F#', 'G#', 'A#'].map((n) => n + octave);
};

export function useGroupsGame(kind, { onStep, onFinish }) {
  const targets = kind === 'findc' ? ['C', 'E', 'G'] : ['twins', 'triplets'];
  const [step, setStep] = useState(0);
  const [found, setFound] = useState([]);
  const [misses, setMisses] = useState(0);
  const [slips, setSlips] = useState(0); // wrong taps since the last good one
  const [hint, setHint] = useState(false);
  const target = targets[step];

  const wanted = kind === 'findc'
    ? keyRange(...FIND_RANGE).filter((k) => !isBlack(k) && letter(k) === target)
    : keyRange(...GROUPS_RANGE).filter((k) => isBlack(k) && (target === 'twins') === TWIN.has(k.slice(0, -1)));

  const press = useCallback((note) => {
    if (!target) return;
    const hit = wanted.includes(note) && !found.includes(note);
    if (!hit) {
      if (found.includes(note)) return;
      setMisses((m) => m + 1);
      // Stuck? After two slips, light up where the answers are for a moment.
      if (slips + 1 >= 2) { setSlips(0); setHint(true); setTimeout(() => setHint(false), 1600); } else setSlips(slips + 1);
      return;
    }
    setSlips(0);
    const add = kind === 'findc' ? [note] : groupOf(note);
    const nextFound = [...found, ...add];
    if (wanted.every((k) => nextFound.includes(k))) {
      setFound(nextFound);
      onStep?.(true);
      setTimeout(() => {
        if (step + 1 >= targets.length) onFinish(starsFor(misses));
        else { setStep(step + 1); setFound([]); }
      }, 2000);
    } else {
      setFound(nextFound);
      onStep?.(false);
    }
  }, [target, wanted, found, kind, step, targets.length, misses, slips, onStep, onFinish]);

  return { target, step, steps: targets.length, found, press, hint: hint ? wanted.filter((k) => !found.includes(k)) : [] };
}
