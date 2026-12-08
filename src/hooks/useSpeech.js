import { useCallback, useEffect } from 'react';
import { useAppState } from './useAppState.jsx';

// Reads prompts aloud for pre-readers, using the device's own (offline) voices.
export function useSpeech() {
  const { settings } = useAppState();
  const say = useCallback((text) => {
    if (!settings.voice || !text || !('speechSynthesis' in window)) return;
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = settings.lang === 'he' ? 'he-IL' : 'en-US';
    u.rate = 0.95;
    u.pitch = 1.15;
    synth.speak(u);
  }, [settings.voice, settings.lang]);

  useEffect(() => () => window.speechSynthesis?.cancel(), []);
  return say;
}
