import { useCallback, useRef, useState } from 'react';
import styles from './Keyboard.module.css';
import NoteShape from './NoteShape.jsx';
import { DARK_TEXT, NOTE_STYLE, isBlack, keyRange, letter, noteLabel } from '../../config/notes.js';
import { useAppState } from '../../hooks/useAppState.jsx';
import { useSynth } from '../../hooks/useSynth.js';

/**
 * The on-screen piano. Multi-touch, plays its own sound, then reports the note.
 * glow: notes to light up; found: notes marked done; dim: notes greyed (not used now).
 */
export default function Keyboard({ low, high, onPress, glow = [], found = [], dim = [], silent = false }) {
  const { settings } = useAppState();
  const { play } = useSynth();
  const keys = keyRange(low, high);
  const whites = keys.filter((k) => !isBlack(k));
  const [down, setDown] = useState(() => new Set());
  const pointers = useRef(new Map());

  const press = useCallback((note, e) => {
    e.preventDefault();
    pointers.current.set(e.pointerId, note);
    setDown((d) => new Set(d).add(note));
    if (!silent) play(note);
    onPress?.(note);
  }, [onPress, play, silent]);

  const release = useCallback((e) => {
    const note = pointers.current.get(e.pointerId);
    if (!note) return;
    pointers.current.delete(e.pointerId);
    setDown((d) => { const n = new Set(d); n.delete(note); return n; });
  }, []);

  const wPct = 100 / whites.length;
  const cls = (note, base) => [
    base, down.has(note) && styles.down, glow.includes(note) && styles.glow,
    found.includes(note) && styles.found, dim.includes(note) && styles.dim,
  ].filter(Boolean).join(' ');

  const handlers = (note) => ({
    onPointerDown: (e) => press(note, e),
    onPointerUp: release, onPointerCancel: release, onPointerLeave: release,
    onContextMenu: (e) => e.preventDefault(),
  });

  return (
    <div className={styles.board} role="group" aria-label="Piano">
      {whites.map((note) => {
        const L = letter(note);
        const st = NOTE_STYLE[L];
        return (
          <button key={note} type="button" className={cls(note, styles.white)} style={{ '--k': st.color }}
            aria-label={note} data-note={note} {...handlers(note)}>
            <span className={`${styles.band} ${DARK_TEXT.has(L) ? styles.dark : ''}`}>
              <NoteShape shape={st.shape} className={styles.shape} />
              <span>{noteLabel(note, settings.noteNames, settings.lang)}</span>
            </span>
          </button>
        );
      })}
      {keys.map((note, i) => {
        if (!isBlack(note)) return null;
        const whiteBefore = keys.slice(0, i).filter((k) => !isBlack(k)).length;
        const left = `calc(6px + (100% - 12px) * ${(whiteBefore * wPct) / 100} - (100% - 12px) * ${(wPct * 0.3) / 100})`;
        return (
          <button key={note} type="button" className={cls(note, styles.black)}
            style={{ left, width: `calc((100% - 12px) * ${(wPct * 0.6) / 100})` }}
            aria-label={note} data-note={note} {...handlers(note)} />
        );
      })}
    </div>
  );
}
