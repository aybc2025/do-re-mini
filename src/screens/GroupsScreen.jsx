import { useEffect } from 'react';
import Keyboard from '../components/keyboard/Keyboard.jsx';
import NoteShape from '../components/keyboard/NoteShape.jsx';
import { Cheer, Prompt, RotateGate, RoundDots, TopBar } from '../components/common/ui.jsx';
import { useAppState } from '../hooks/useAppState.jsx';
import { FIND_RANGE, GROUPS_RANGE, useGroupsGame } from '../hooks/useGroupsGame.js';
import { useCheer } from '../hooks/useCheer.js';
import { useSpeech } from '../hooks/useSpeech.js';
import { NOTE_STYLE } from '../config/notes.js';
import { playTone } from '../audio/toneEngine.js';
import s from './screens.module.css';

/** kind: 'groups' (twins & triplets) or 'findc' (find every Do / Mi / Sol). */
export default function GroupsScreen({ kind, onDone, onHome }) {
  const { t, settings } = useAppState();
  const say = useSpeech();
  const [cheerEvent, cheer] = useCheer();
  const game = useGroupsGame(kind, {
    onStep: (complete) => (complete ? setTimeout(() => cheer(), 600) : playTone(1046.5, { length: 0.2, at: 0.35 })),
    onFinish: onDone,
  });
  const name = (L) => (settings.noteNames === 'letters' ? L : NOTE_STYLE[L].solfege[settings.lang]);
  const prompt = kind === 'findc'
    ? t.findNote(name(game.target || 'C'))
    : game.target === 'triplets' ? t.findTriplets : t.findTwins;

  useEffect(() => { say(prompt); }, [prompt, say]);

  const [low, high] = kind === 'findc' ? FIND_RANGE : GROUPS_RANGE;
  return (
    <div className="screen">
      <RotateGate />
      <TopBar title={kind === 'findc' ? t.findc : t.groups} onHome={onHome} />
      <RoundDots total={game.steps} done={game.step} />
      <div className={s.balls}>
        {kind === 'findc' && game.target && (
          <span className={s.ball} style={{ '--k': NOTE_STYLE[game.target].color }}>
            <NoteShape shape={NOTE_STYLE[game.target].shape} size={26} />
          </span>
        )}
        {kind === 'groups' && Array.from({ length: game.target === 'triplets' ? 3 : 2 }, (_, i) => (
          <span key={i} className={`${s.ball} ${s.black}`} style={{ borderRadius: '6px', width: '30px' }} />
        ))}
      </div>
      <Prompt>{prompt}</Prompt>
      <div className={s.stage}>
        <Keyboard low={low} high={high} onPress={game.press} found={game.found} glow={game.hint} />
      </div>
      <Cheer event={cheerEvent} />
    </div>
  );
}
