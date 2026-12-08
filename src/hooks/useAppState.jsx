import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { load, save } from './storage.js';
import { STRINGS } from '../config/strings.js';
import { LESSONS_PER_LEVEL, LEVELS } from '../config/lessons.js';

const DEFAULT_SETTINGS = { v: 1, lang: 'en', noteNames: 'letters', lessonParts: 3, voice: true, childName: '' };
const DEFAULT_PROGRESS = { v: 1, level: 1, lessonsAtLevel: 0, lessons: 0, stickers: [], stars: {} };

const Ctx = createContext(null);

export function AppStateProvider({ children }) {
  const [settings, setSettings] = useState(() => load('settings', DEFAULT_SETTINGS));
  const [progress, setProgress] = useState(() => load('progress', DEFAULT_PROGRESS));

  useEffect(() => save('settings', settings), [settings]);
  useEffect(() => save('progress', progress), [progress]);
  useEffect(() => {
    document.documentElement.lang = settings.lang;
    document.documentElement.dir = settings.lang === 'he' ? 'rtl' : 'ltr';
  }, [settings.lang]);

  const updateSettings = useCallback((patch) => setSettings((s) => ({ ...s, ...patch })), []);

  /** Best star count per activity id ("song:mary", "game:echo"). */
  const recordStars = useCallback((id, stars) => {
    setProgress((p) => ({ ...p, stars: { ...p.stars, [id]: Math.max(p.stars[id] || 0, stars) } }));
  }, []);

  /** A finished lesson: one sticker, and a level-up every few lessons. Returns the new level or null. */
  const finishLesson = useCallback((sticker) => {
    const atLevel = progress.lessonsAtLevel + 1;
    const up = atLevel >= LESSONS_PER_LEVEL && progress.level < LEVELS.length;
    setProgress((p) => ({
      ...p,
      lessons: p.lessons + 1,
      stickers: [...p.stickers, sticker],
      level: up ? p.level + 1 : p.level,
      lessonsAtLevel: up ? 0 : atLevel,
    }));
    return up ? progress.level + 1 : null;
  }, [progress.lessonsAtLevel, progress.level]);

  const setLevel = useCallback((level) => setProgress((p) => ({ ...p, level, lessonsAtLevel: 0 })), []);
  const resetProgress = useCallback(() => setProgress(DEFAULT_PROGRESS), []);

  const value = useMemo(() => ({
    settings, updateSettings, progress, recordStars, finishLesson, setLevel, resetProgress,
    t: STRINGS[settings.lang] || STRINGS.en,
  }), [settings, updateSettings, progress, recordStars, finishLesson, setLevel, resetProgress]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useAppState = () => useContext(Ctx);
