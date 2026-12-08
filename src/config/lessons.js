// What each level practises. A lesson = one warm-up, one game, one song (or a 2nd game).
// Echo/rhythm difficulty also comes from here, so games stay data-driven.
export const LEVELS = [
  { n: 1, title: { en: 'Meet the piano', he: 'מכירים את הפסנתר' },
    warmups: ['rhythm', 'highlow'], games: ['highlow', 'echo'], songs: [] },
  { n: 2, title: { en: 'Twins and triplets', he: 'תאומים ושלישיות' },
    warmups: ['rhythm', 'highlow'], games: ['groups', 'echo'], songs: ['raindrops'] },
  { n: 3, title: { en: 'Finger friends', he: 'חברים אצבעות' },
    warmups: ['fingers', 'rhythm'], games: ['echo', 'groups'], songs: ['buns', 'raindrops'] },
  { n: 4, title: { en: 'Find C', he: 'מוצאים את דו' },
    warmups: ['fingers', 'rhythm'], games: ['findc', 'echo'], songs: ['mary', 'buns'] },
  { n: 5, title: { en: 'Five friends', he: 'חמישה חברים' },
    warmups: ['fingers', 'rhythm'], games: ['echo', 'findc'], songs: ['ode', 'twinkle', 'jacques'] },
  { n: 6, title: { en: 'The whole piano', he: 'כל הפסנתר' },
    warmups: ['rhythm', 'fingers'], games: ['echo', 'highlow'], songs: ['row', 'macdonald', 'jingle', 'birthday', 'twinkle'] },
];

export const LESSONS_PER_LEVEL = 3;

export const ECHO = {
  1: { pool: ['F#4', 'G#4', 'A#4'], len: 1 },
  2: { pool: ['F#4', 'G#4', 'A#4'], len: 2 },
  3: { pool: ['C4', 'D4', 'E4'], len: 2 },
  4: { pool: ['C4', 'D4', 'E4'], len: 3 },
  5: { pool: ['C4', 'D4', 'E4', 'F4', 'G4'], len: 2 },
  6: { pool: ['C4', 'D4', 'E4', 'F4', 'G4'], len: 3 },
};

// Kodály rhythm syllables. Beats: ta = 1, ti-ti = two halves, too-oo = 2.
export const RHYTHM_CARDS = {
  ta: { beats: [1], label: 'ta' },
  titi: { beats: [0.5, 0.5], label: 'ti-ti' },
  too: { beats: [2], label: 'too-oo' },
};
export const RHYTHM_PATTERNS = {
  1: [['ta', 'ta', 'ta', 'ta']],
  2: [['ta', 'ta', 'ta', 'ta'], ['ta', 'ta', 'too']],
  3: [['ta', 'ta', 'too'], ['too', 'ta', 'ta'], ['ta', 'ta', 'ta', 'ta']],
  4: [['ta', 'titi', 'ta', 'ta'], ['titi', 'titi', 'ta', 'ta'], ['ta', 'ta', 'titi', 'ta']],
  5: [['titi', 'ta', 'titi', 'ta'], ['ta', 'titi', 'too'], ['titi', 'titi', 'too']],
  6: [['titi', 'ta', 'ta', 'titi'], ['too', 'titi', 'ta'], ['ta', 'titi', 'titi', 'ta']],
};

export const ROUNDS = 5;            // rounds per game
export const TEMPO_MS = 600;        // one beat
