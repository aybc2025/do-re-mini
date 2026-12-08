import { useCallback, useEffect, useRef, useState } from 'react';
import { RHYTHM_CARDS, RHYTHM_PATTERNS, TEMPO_MS } from '../config/lessons.js';
import { playClap, playDrum } from '../audio/toneEngine.js';
import { useTimers } from './useTimers.js';
import { pick, starsFor } from './useCheer.js';

const ROUNDS = 4;

/** Onsets (in beats) and which card each belongs to. */
function onsets(cards) {
  const out = [];
  let t = 0;
  cards.forEach((c, ci) => RHYTHM_CARDS[c].beats.forEach((b) => { out.push({ t, ci }); t += b; }));
  return out;
}

/** Same number of taps, and gaps roughly in proportion (kids' timing is loose). */
function matches(taps, expected) {
  if (taps.length !== expected.length) return false;
  if (taps.length < 3) return true;
  const gaps = (arr) => arr.slice(1).map((v, i) => v - arr[i]);
  const g1 = gaps(taps); const g2 = gaps(expected.map((o) => o.t));
  const m1 = g1.reduce((a, b) => a + b) / g1.length; const m2 = g2.reduce((a, b) => a + b) / g2.length;
  return g1.every((g, i) => Math.abs(g / m1 - g2[i] / m2) <= 0.55);
}

export function useRhythm(level, { onRoundWin, onFinish, onRetry }) {
  const patterns = RHYTHM_PATTERNS[level] || RHYTHM_PATTERNS[1];
  const { later, clearAll } = useTimers();
  const [round, setRound] = useState(0);
  const [cards, setCards] = useState(() => [...pick(patterns)]);
  const [phase, setPhase] = useState('listen');
  const [activeCard, setActiveCard] = useState(-1);
  const [tapCount, setTapCount] = useState(0);
  const taps = useRef([]);
  const idle = useRef(null);
  const misses = useRef(0);
  const expected = onsets(cards);

  const demo = useCallback(() => {
    clearAll();
    setPhase('listen');
    taps.current = []; setTapCount(0);
    expected.forEach(({ t, ci }) => later(() => { playClap(); setActiveCard(ci); }, 700 + t * TEMPO_MS));
    const end = 700 + (expected.at(-1).t + 1.2) * TEMPO_MS;
    later(() => { setActiveCard(-1); setPhase('play'); }, end);
  }, [expected, later, clearAll]);

  useEffect(() => { demo(); }, [cards]); // eslint-disable-line react-hooks/exhaustive-deps

  const judge = useCallback(() => {
    const ok = matches(taps.current, expected);
    setPhase('wait');
    if (!ok) {
      misses.current += 1;
      onRetry?.();
      later(demo, 1000);
      return;
    }
    onRoundWin?.();
    if (round + 1 >= ROUNDS) later(() => onFinish(starsFor(misses.current, 1, 3)), 1400);
    else later(() => { setRound(round + 1); setCards([...pick(patterns)]); }, 1500);
  }, [expected, round, patterns, later, demo, onRetry, onRoundWin, onFinish]);

  const tap = useCallback(() => {
    playDrum();
    if (phase !== 'play') return;
    taps.current.push(performance.now() / TEMPO_MS);
    setTapCount(taps.current.length);
    clearTimeout(idle.current);
    if (taps.current.length >= expected.length) judge();
    else idle.current = setTimeout(judge, 2500);
  }, [phase, expected.length, judge]);

  useEffect(() => () => clearTimeout(idle.current), []);
  return { round, rounds: ROUNDS, cards, phase, activeCard, tapCount, total: expected.length, tap, replay: demo };
}
