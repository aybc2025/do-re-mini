import { useCallback, useEffect, useState } from 'react';
import { ECHO, ROUNDS } from '../config/lessons.js';
import { useSynth } from './useSynth.js';
import { useTimers } from './useTimers.js';
import { pick, starsFor } from './useCheer.js';

const makePattern = ({ pool, len }) => Array.from({ length: len }, () => pick(pool));

// App plays a short tune; the child plays it back. A slip just replays the tune.
export function useEchoGame(level, { onRoundWin, onFinish, onRetry }) {
  const cfg = ECHO[level] || ECHO[1];
  const { playSequence } = useSynth();
  const { later, clearAll } = useTimers();
  const [round, setRound] = useState(0);
  const [pattern, setPattern] = useState(() => makePattern(cfg));
  const [phase, setPhase] = useState('listen');
  const [heard, setHeard] = useState(-1);
  const [input, setInput] = useState(0);
  const [misses, setMisses] = useState(0);

  const playIt = useCallback((pat) => {
    clearAll();
    setPhase('listen');
    setInput(0);
    later(() => playSequence(pat.map((n) => [n, 1]), later, (i) => {
      if (i < 0) { setHeard(-1); setPhase('play'); } else setHeard(i);
    }, 700), 600);
  }, [clearAll, later, playSequence]);

  useEffect(() => { playIt(pattern); }, [pattern, playIt]);

  const press = useCallback((note) => {
    if (phase !== 'play') return;
    if (note !== pattern[input]) {
      setMisses((m) => m + 1);
      onRetry?.();
      later(() => playIt(pattern), 900);
      setPhase('wait');
      return;
    }
    if (input + 1 < pattern.length) { setInput(input + 1); return; }
    setPhase('wait');
    onRoundWin?.();
    if (round + 1 >= ROUNDS) {
      later(() => onFinish(starsFor(misses, 1, 4)), 1400);
    } else {
      later(() => { setRound(round + 1); setPattern(makePattern(cfg)); }, 1500);
    }
  }, [phase, pattern, input, round, misses, cfg, later, playIt, onRetry, onRoundWin, onFinish]);

  return { cfg, round, pattern, phase, heard, input, press, replay: () => playIt(pattern) };
}
