import NoteShape from '../keyboard/NoteShape.jsx';
import { NOTE_STYLE } from '../../config/notes.js';

// A sticker is a note colour + its shape, on a white die-cut edge.
export const randomSticker = () => {
  const letters = Object.keys(NOTE_STYLE);
  return letters[Math.floor(Math.random() * letters.length)];
};

export default function Sticker({ letter, size = 64 }) {
  const st = NOTE_STYLE[letter] || NOTE_STYLE.C;
  return (
    <span style={{
      width: size, height: size, borderRadius: '50%', background: st.color, display: 'inline-grid', placeItems: 'center',
      boxShadow: `0 0 0 ${Math.round(size / 14)}px var(--paper), 0 ${Math.round(size / 16)}px 0 ${Math.round(size / 14)}px rgba(0,0,0,.18)`,
      color: 'var(--paper)', flex: 'none',
    }}>
      <NoteShape shape={st.shape} size={size * 0.55} />
    </span>
  );
}
