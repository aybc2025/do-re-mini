import styles from './NotePath.module.css';
import NoteShape from '../keyboard/NoteShape.jsx';
import { DARK_TEXT, NOTE_STYLE, isBlack, letter } from '../../config/notes.js';

// The row of coloured balls: what's coming next. Long notes are wider balls.
export default function NotePath({ notes, cursor, active }) {
  const start = Math.max(0, cursor - 2);
  const shown = notes.slice(start, start + 12);
  return (
    <div className={styles.path} aria-hidden="true">
      {shown.map(([note, beats], j) => {
        const i = start + j;
        const L = letter(note);
        const black = isBlack(note);
        const cls = [styles.ball, black ? styles.black : '', DARK_TEXT.has(L) && !black ? styles.dark : '',
          active && i < cursor ? styles.done : '', active && i === cursor ? styles.now : ''].join(' ');
        return (
          <span key={i} className={cls} style={{ '--k': NOTE_STYLE[L].color, width: `${Math.max(44, Math.min(beats, 3) * 44)}px` }}>
            {!black && <NoteShape shape={NOTE_STYLE[L].shape} size={20} />}
          </span>
        );
      })}
    </div>
  );
}
