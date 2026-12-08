// Public-domain melodies. Each step is [note, beats].
const p = (s) => s.trim().split(/\s+/).map((t) => {
  const [n, b] = t.split(':');
  return [n, b ? Number(b) : 1];
});

export const SONGS = [
  { id: 'raindrops', level: 2, title: { en: 'Raindrops', he: 'טיפות גשם' }, blackKeys: true,
    notes: p('A#4 G#4 F#4:2 A#4 G#4 F#4:2 F#4:.5 F#4:.5 F#4:.5 F#4:.5 G#4:.5 G#4:.5 G#4:.5 G#4:.5 A#4 G#4 F#4:2') },
  { id: 'buns', level: 3, title: { en: 'Hot Cross Buns', he: 'לחמניות חמות' },
    notes: p('E4 D4 C4:2 E4 D4 C4:2 C4:.5 C4:.5 C4:.5 C4:.5 D4:.5 D4:.5 D4:.5 D4:.5 E4 D4 C4:2') },
  { id: 'mary', level: 4, title: { en: 'Mary Had a Little Lamb', he: 'למרי היה כבש קטן' },
    notes: p('E4 D4 C4 D4 E4 E4 E4:2 D4 D4 D4:2 E4 G4 G4:2 E4 D4 C4 D4 E4 E4 E4 E4 D4 D4 E4 D4 C4:4') },
  { id: 'ode', level: 5, title: { en: 'Ode to Joy', he: 'האודה לשמחה' },
    notes: p('E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4:1.5 D4:.5 D4:2 E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4:1.5 C4:.5 C4:2') },
  { id: 'twinkle', level: 5, title: { en: 'Twinkle Twinkle Little Star', he: 'נצנץ נצנץ כוכב קטן' },
    notes: p('C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2 G4 G4 F4 F4 E4 E4 D4:2 G4 G4 F4 F4 E4 E4 D4:2 C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2') },
  { id: 'jacques', level: 5, title: { en: 'Frère Jacques', he: 'אחי יעקב' },
    notes: p('C4 D4 E4 C4 C4 D4 E4 C4 E4 F4 G4:2 E4 F4 G4:2 G4:.5 A4:.5 G4:.5 F4:.5 E4 C4 G4:.5 A4:.5 G4:.5 F4:.5 E4 C4 C4 G3 C4:2 C4 G3 C4:2') },
  { id: 'row', level: 6, title: { en: 'Row, Row, Row Your Boat', he: 'שוט שוט סירה' },
    notes: p('C4:1.5 C4:1.5 C4 D4:.5 E4:1.5 E4 D4:.5 E4 F4:.5 G4:3 C5:.5 C5:.5 C5:.5 G4:.5 G4:.5 G4:.5 E4:.5 E4:.5 E4:.5 C4:.5 C4:.5 C4:.5 G4 F4:.5 E4 D4:.5 C4:3') },
  { id: 'macdonald', level: 6, title: { en: 'Old MacDonald', he: 'לדוד משה הייתה חווה' },
    notes: p('C4 C4 C4 G3 A3 A3 G3:2 E4 E4 D4 D4 C4:3 G3 C4 C4 C4 G3 A3 A3 G3:2 E4 E4 D4 D4 C4:4') },
  { id: 'jingle', level: 6, title: { en: 'Jingle Bells', he: 'ג׳ינגל בלס' },
    notes: p('E4 E4 E4:2 E4 E4 E4:2 E4 G4 C4:1.5 D4:.5 E4:4 F4 F4 F4:1.5 F4:.5 F4 E4 E4 E4:.5 E4:.5 E4 D4 D4 E4 D4:2 G4:2') },
  { id: 'birthday', level: 6, title: { en: 'Happy Birthday', he: 'יום הולדת שמח' },
    notes: p('G3:.75 G3:.25 A3 G3 C4 B3:2 G3:.75 G3:.25 A3 G3 D4 C4:2 G3:.75 G3:.25 G4 E4 C4 B3 A3:2 F4:.75 F4:.25 E4 C4 D4 C4:2') },
];

export const songById = (id) => SONGS.find((s) => s.id === id);
