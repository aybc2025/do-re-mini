import { useCallback, useState } from 'react';
import { useAppState } from './useAppState.jsx';
import { useSpeech } from './useSpeech.js';
import { playCheer } from '../audio/toneEngine.js';

// Typed "something good happened" event: { text, nonce }. Screens render <Cheer event={…} />.
export function useCheer() {
  const { t } = useAppState();
  const say = useSpeech();
  const [event, setEvent] = useState(null);
  const cheer = useCallback((big = false) => {
    const text = t.great[Math.floor(Math.random() * t.great.length)];
    playCheer(big);
    setTimeout(() => say(text), big ? 450 : 300);
    setEvent({ text, nonce: Date.now() });
  }, [t, say]);
  return [event, cheer];
}

/** Stars from mistakes: never fewer than one, because trying counts. */
export const starsFor = (misses, ok = 2, fair = 5) => (misses <= ok ? 3 : misses <= fair ? 2 : 1);
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
