import { useMemo } from 'react';
import { LEVELS } from '../config/lessons.js';
import { pick } from './useCheer.js';

// Today's lesson: warm-up → game → song (→ game → song for the long version).
// Same shape every day, because routine helps young children settle in.
export function useLessonPlan(level, parts) {
  return useMemo(() => {
    const L = LEVELS[level - 1] || LEVELS[0];
    const games = [...L.games].sort(() => Math.random() - 0.5);
    const songs = [...L.songs].sort(() => Math.random() - 0.5);
    const song = (i) => (songs[i] ? `song:${songs[i]}` : games[(i + 1) % games.length]);
    const plan = [pick(L.warmups), games[0], song(0)];
    if (parts > 3) plan.push(games[1] || games[0], song(1));
    return plan.filter((id, i) => id !== plan[i - 1]);
  }, [level, parts]);
}
