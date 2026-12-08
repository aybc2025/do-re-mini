import { useEffect } from 'react';
import Keyboard from '../components/keyboard/Keyboard.jsx';
import NoteShape from '../components/keyboard/NoteShape.jsx';
import { Cheer, RoundButton, Prompt, RotateGate, RoundDots, TopBar } from '../components/common/ui.jsx';
import { useAppState } from '../hooks/useAppState.jsx';
import { useEchoGame } from '../hooks/useEchoGame.js';
import { useCheer } from '../hooks/useCheer.js';
import { useSpeech } from '../hooks/useSpeech.js';
import { NOTE_STYLE, isBlack, letter, rangeFor } from '../config/notes.js';
import { ROUNDS } from '../config/lessons.js';
import s from './screens.module.css';

export default function EchoScreen({ onDone, onHome }) {
  const { t, progress } = useAppState();
  const say = useSpeech();
  const [cheerEvent, cheer] = useCheer();
  const game = useEchoGame(progress.level, { onRoundWin: () => cheer(), onFinish: onDone, onRetry: () => say(t.echoAgain) });
  const [low, high] = rangeFor(game.cfg.pool, 8);

  useEffect(() => { if (game.phase === 'play' && game.input === 0) say(t.echoPlay); }, [game.phase, game.input, say, t]);

  const prompt = game.phase === 'listen' ? t.echoListen : game.phase === 'play' ? t.echoPlay : '';
  return (
    <div className="screen">
      <RotateGate />
      <TopBar title={t.echo} onHome={onHome}
        right={<RoundButton icon="again" label={t.again} onClick={game.replay} disabled={game.phase !== 'play'} />} />
      <RoundDots total={ROUNDS} done={game.round} />
      <Prompt>{prompt}</Prompt>
      <div className={s.balls}>
        {game.pattern.map((note, i) => {
          const revealed = game.phase === 'listen' ? i <= game.heard : i < game.input || game.phase === 'wait';
          const L = letter(note);
          const cls = `${s.ball} ${!revealed ? s.blank : isBlack(note) ? s.black : ''}`;
          return (
            <span key={i} className={cls} style={{ '--k': NOTE_STYLE[L].color }}>
              {revealed && !isBlack(note) ? <NoteShape shape={NOTE_STYLE[L].shape} size={22} /> : !revealed && '?'}
            </span>
          );
        })}
      </div>
      <div className={s.stage}>
        <Keyboard low={low} high={high} onPress={game.press}
          glow={game.phase === 'listen' && game.heard >= 0 ? [game.pattern[game.heard]] : []}
          silent={game.phase === 'listen'} />
      </div>
      <Cheer event={cheerEvent} />
    </div>
  );
}
