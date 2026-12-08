import { useCallback, useState } from 'react';
import { useSynth } from './useSynth.js';
import { useTimers } from './useTimers.js';
import { starsFor } from './useCheer.js';

// Song state machine: 'ready' → 'listen' (app plays, keys light) → 'play' (child follows the glow) → 'done'.
export function useSongPlayer(song, { onFinish, onCorrect }) {
  const { playSequence } = useSynth();
  const { later, clearAll } = useTimers();
  const [mode, setMode] = useState('ready');
  const [cursor, setCursor] = useState(0);
  const [misses, setMisses] = useState(0);

  const listen = useCallback(() => {
    clearAll();
    setMode('listen');
    setCursor(0);
    playSequence(song.notes, later, (i) => {
      if (i < 0) { setMode('ready'); setCursor(0); } else setCursor(i);
    });
  }, [song, playSequence, later, clearAll]);

  const playAlong = useCallback(() => {
    clearAll();
    setMode('play');
    setCursor(0);
    setMisses(0);
  }, [clearAll]);

  const press = useCallback((note) => {
    if (mode !== 'play') return;
    if (note === song.notes[cursor][0]) {
      const next = cursor + 1;
      if (next >= song.notes.length) {
        setMode('done');
        later(() => onFinish(starsFor(misses, 2, 6)), 1300);
      } else {
        setCursor(next);
        onCorrect?.(next);
      }
    } else {
      setMisses((m) => m + 1);
    }
  }, [mode, cursor, song, misses, later, onFinish, onCorrect]);

  const target = mode === 'play' ? song.notes[cursor][0] : mode === 'listen' ? song.notes[cursor][0] : null;
  return { mode, cursor, target, listen, playAlong, press };
}
