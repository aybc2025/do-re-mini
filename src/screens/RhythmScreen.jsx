import { useEffect } from 'react';
import { Cheer, RoundButton, Prompt, RoundDots, TopBar } from '../components/common/ui.jsx';
import { useAppState } from '../hooks/useAppState.jsx';
import { useRhythm } from '../hooks/useRhythm.js';
import { useCheer } from '../hooks/useCheer.js';
import { useSpeech } from '../hooks/useSpeech.js';
import { RHYTHM_CARDS } from '../config/lessons.js';
import st from './RhythmScreen.module.css';

// Kodály stick notation: ta = one stem, ti-ti = two beamed stems, too-oo = open note.
function Stick({ card }) {
  const c = 'currentColor';
  if (card === 'titi') return <svg width="44" height="44" viewBox="0 0 44 44"><path d="M12 8v30M32 8v30M12 9h20" stroke={c} strokeWidth="4" strokeLinecap="round" /></svg>;
  if (card === 'too') return <svg width="44" height="44" viewBox="0 0 44 44"><ellipse cx="18" cy="34" rx="8" ry="6" fill="none" stroke={c} strokeWidth="3.5" /><path d="M26 33V6" stroke={c} strokeWidth="4" strokeLinecap="round" /></svg>;
  return <svg width="44" height="44" viewBox="0 0 44 44"><path d="M22 8v30" stroke={c} strokeWidth="4" strokeLinecap="round" /></svg>;
}

export default function RhythmScreen({ onDone, onHome }) {
  const { t, progress } = useAppState();
  const say = useSpeech();
  const [cheerEvent, cheer] = useCheer();
  const game = useRhythm(progress.level, { onRoundWin: () => setTimeout(() => cheer(), 450), onFinish: onDone, onRetry: () => say(t.echoAgain) });

  useEffect(() => { say(game.phase === 'play' ? t.rhythmPlay : game.phase === 'listen' ? t.rhythmListen : ''); }, [game.phase, say, t]);

  return (
    <div className="screen">
      <TopBar title={t.rhythm} onHome={onHome}
        right={<RoundButton icon="again" label={t.again} onClick={game.replay} disabled={game.phase !== 'play'} />} />
      <RoundDots total={game.rounds} done={game.round} />
      <Prompt>{game.phase === 'play' ? t.rhythmPlay : game.phase === 'listen' ? t.rhythmListen : ''}</Prompt>
      <div className={st.cards}>
        {game.cards.map((c, i) => (
          <div key={i} className={`${st.card} ${game.activeCard === i ? st.on : ''}`}>
            <Stick card={c} /><span>{RHYTHM_CARDS[c].label}</span>
          </div>
        ))}
      </div>
      <div className={st.drumWrap}>
        <button type="button" className={st.drum} onPointerDown={(e) => { e.preventDefault(); game.tap(); }} aria-label="Drum">
          <span className={st.count}>{Array.from({ length: game.total }, (_, i) => <i key={i} className={i < game.tapCount ? st.on : ''} />)}</span>
        </button>
      </div>
      <Cheer event={cheerEvent} />
    </div>
  );
}
