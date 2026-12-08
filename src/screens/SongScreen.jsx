import { useEffect } from 'react';
import Keyboard from '../components/keyboard/Keyboard.jsx';
import NotePath from '../components/song/NotePath.jsx';
import { BigButton, Cheer, RotateGate, RoundButton, TopBar } from '../components/common/ui.jsx';
import { useAppState } from '../hooks/useAppState.jsx';
import { useSongPlayer } from '../hooks/useSongPlayer.js';
import { useCheer } from '../hooks/useCheer.js';
import { useSpeech } from '../hooks/useSpeech.js';
import { rangeFor } from '../config/notes.js';
import s from './screens.module.css';

export default function SongScreen({ song, onDone, onHome }) {
  const { t, settings, recordStars } = useAppState();
  const say = useSpeech();
  const [cheerEvent, cheer] = useCheer();
  const [low, high] = rangeFor(song.notes.map(([n]) => n), 8);
  const player = useSongPlayer(song, {
    onFinish: (stars) => { recordStars(`song:${song.id}`, stars); onDone(stars); },
  });

  useEffect(() => { say(song.title[settings.lang]); }, [song, say, settings.lang]);
  useEffect(() => {
    if (player.mode !== 'done') return undefined;
    const id = setTimeout(() => cheer(true), 750); // let the last note ring first
    return () => clearTimeout(id);
  }, [player.mode, cheer]);

  const glow = player.target && player.mode !== 'done' ? [player.target] : [];
  return (
    <div className="screen">
      <RotateGate />
      <TopBar title={song.title[settings.lang]} onHome={onHome}
        right={player.mode === 'play' ? <RoundButton icon="ear" label={t.listen} onClick={player.listen} /> : null} />
      <NotePath notes={song.notes} cursor={player.cursor} active={player.mode !== 'ready'} />
      {player.mode === 'ready' && (
        <div className={s.controls}>
          <BigButton icon="ear" light onClick={player.listen}>{t.listenFirst}</BigButton>
          <BigButton icon="play" onClick={player.playAlong}>{t.playAlong}</BigButton>
        </div>
      )}
      <div className={s.stage}>
        <Keyboard low={low} high={high} glow={glow} onPress={player.press} silent={player.mode === 'listen'} />
      </div>
      <Cheer event={cheerEvent} />
    </div>
  );
}
