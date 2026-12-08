import { useCallback, useState } from 'react';
import { ROUNDS } from '../config/lessons.js';
import { useTimers } from './useTimers.js';
import { starsFor } from './useCheer.js';

// Shared shape for "answer one question per round" games (fingers, high/low).
export function useSimpleRounds(makeQuestion, { onRoundWin, onMiss, onFinish }) {
  const { later } = useTimers();
  const [round, setRound] = useState(0);
  const [question, setQuestion] = useState(() => makeQuestion(null));
  const [misses, setMisses] = useState(0);
  const [locked, setLocked] = useState(false);

  const answer = useCallback((value) => {
    if (locked) return;
    if (value !== question.answer) { setMisses((m) => m + 1); onMiss?.(value); return; }
    setLocked(true);
    onRoundWin?.(value);
    if (round + 1 >= ROUNDS) later(() => onFinish(starsFor(misses)), 1400);
    else later(() => { setRound(round + 1); setQuestion((q) => makeQuestion(q)); setLocked(false); }, 1400);
  }, [locked, question, round, misses, later, makeQuestion, onRoundWin, onMiss, onFinish]);

  return { round, rounds: ROUNDS, question, answer, locked };
}
