import Icon from '../components/common/Icon.jsx';
import { Stars, TopBar } from '../components/common/ui.jsx';
import { useAppState } from '../hooks/useAppState.jsx';
import { SONGS } from '../config/songs.js';
import { NOTE_STYLE, letter } from '../config/notes.js';
import st from './SongListScreen.module.css';

export default function SongListScreen({ onPick, onHome }) {
  const { t, settings, progress } = useAppState();
  return (
    <div className="screen">
      <TopBar title={t.songs} onHome={onHome} />
      <div className={st.list}>
        {SONGS.map((song) => {
          const locked = song.level > progress.level;
          return (
            <button key={song.id} type="button" className={`${st.song} ${locked ? st.locked : ''}`}
              onClick={() => !locked && onPick(song.id)} aria-disabled={locked}>
              <b>{song.title[settings.lang]}</b>
              <span className={st.balls}>
                {song.notes.slice(0, 7).map(([n], i) => (
                  <i key={i} style={{ '--k': n.includes('#') ? 'var(--lacquer)' : NOTE_STYLE[letter(n)].color }} />
                ))}
              </span>
              <span className={st.foot}>
                {locked
                  ? <span className={st.lockNote}><Icon name="lock" size={16} />{t.level(song.level)}</span>
                  : <Stars n={progress.stars[`song:${song.id}`] || 0} size={20} />}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
