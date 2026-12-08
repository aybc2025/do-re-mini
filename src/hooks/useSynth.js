import { useCallback } from 'react';
import { freq } from '../config/notes.js';
import { playTone } from '../audio/toneEngine.js';

export function useSynth() {
  const play = useCallback((note, opts) => playTone(freq(note), opts), []);
  /** Play a list of [note, beats]; calls onStep(i) as each note sounds. Returns total ms. */
  const playSequence = useCallback((steps, later, onStep, beatMs = 550) => {
    let t = 0;
    steps.forEach(([note, beats], i) => {
      later(() => { playTone(freq(note), { length: beats }); onStep?.(i); }, t);
      t += beats * beatMs;
    });
    later(() => onStep?.(-1), t);
    return t;
  }, []);
  return { play, playSequence };
}
