import Icon from '../components/common/Icon.jsx';
import { useAppState } from '../hooks/useAppState.jsx';
import { useHold } from '../hooks/useHold.js';
import { LEVELS } from '../config/lessons.js';
import st from './HomeScreen.module.css';

const TILES = [
  { id: 'songs', icon: 'note', k: 'var(--note-c)' },
  { id: 'echo', icon: 'echo', k: 'var(--note-g)' },
  { id: 'free', icon: 'keys', k: 'var(--note-f)' },
  { id: 'groups', icon: 'twins', k: 'var(--note-a)' },
  { id: 'rhythm', icon: 'drum', k: 'var(--note-d)', dark: true },
  { id: 'fingers', icon: 'hand', k: 'var(--note-b)' },
  { id: 'highlow', icon: 'updown', k: 'var(--note-g)' },
  { id: 'findc', icon: 'findc', k: 'var(--note-e)', dark: true },
];

export default function HomeScreen({ go, onParents, update }) {
  const { t, settings, progress } = useAppState();
  const hold = useHold(onParents);
  const level = LEVELS[progress.level - 1];
  return (
    <div className="screen">
      <div className={st.head}>
        <div className={st.hi}>{t.hi(settings.childName)}</div>
        {update && <button type="button" className={`${st.pill} ${st.update}`} onClick={update}>{t.reload}</button>}
        <button type="button" className={st.pill} onClick={() => go('stickers')}>
          <Icon name="star" size={20} />{t.stickers(progress.stickers.length)}
        </button>
        <button type="button" className={`${st.pill} ${hold.holding ? st.hold : ''}`} {...hold.handlers} aria-label={`${t.parents}: ${t.holdForParents}`} title={t.holdForParents}>
          <Icon name="lock" size={18} />{t.parents}
        </button>
      </div>
      <div className={st.grid}>
        <button type="button" className={`${st.tile} ${st.lesson}`} onClick={() => go('lesson')}>
          <span>{t.todaysLesson}<br /><small>{t.level(progress.level)} · {level.title[settings.lang]}</small></span>
          <span className={st.go}><Icon name="play" size={34} />{t.start}</span>
        </button>
        {TILES.map((tile) => (
          <button key={tile.id} type="button" className={`${st.tile} ${tile.dark ? st.dark : ''}`} style={{ '--k': tile.k }} onClick={() => go(tile.id)}>
            <span>{t[tile.id]}</span>
            <Icon name={tile.icon} size={34} />
          </button>
        ))}
      </div>
    </div>
  );
}
