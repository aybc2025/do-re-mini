import Sticker from '../components/common/Sticker.jsx';
import { TopBar } from '../components/common/ui.jsx';
import { useAppState } from '../hooks/useAppState.jsx';

export default function StickerBookScreen({ onHome }) {
  const { t, progress } = useAppState();
  return (
    <div className="screen">
      <TopBar title={t.stickerBook} onHome={onHome} />
      {progress.stickers.length === 0 ? (
        <p style={{ textAlign: 'center', fontSize: 'var(--fs-heading)', marginTop: 'var(--s7)' }}>{t.noStickers}</p>
      ) : (
        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexWrap: 'wrap', gap: 'var(--s5)', justifyContent: 'center', alignContent: 'flex-start', padding: 'var(--s4)' }}>
          {progress.stickers.map((s, i) => <Sticker key={i} letter={s} size={72} />)}
        </div>
      )}
    </div>
  );
}
