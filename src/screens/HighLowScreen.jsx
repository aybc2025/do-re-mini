import { useCallback, useEffect, useState } from 'react';
import { Cheer, RoundButton, Prompt, RoundDots, TopBar } from '../components/common/ui.jsx';
import { Bear, Bird } from '../components/common/Critters.jsx';
import { useAppState } from '../hooks/useAppState.jsx';
import { useSimpleRounds } from '../hooks/useSimpleRounds.js';
import { useCheer, pick } from '../hooks/useCheer.js';
import { useSpeech } from '../hooks/useSpeech.js';
import { useSynth } from '../hooks/useSynth.js';
import { useTimers } from '../hooks/useTimers.js';
import st from './HighLowScreen.module.css';

// Three octaves apart, same rhythm, so only the pitch differs — and the difference is huge.
const TUNES = {
  high: [['C6', 'E6', 'G6'], ['G6', 'E6', 'C6'], ['C6', 'C6', 'G6'], ['E6', 'G6', 'C7']],
  low: [['C3', 'E3', 'G3'], ['G3', 'E3', 'C3'], ['C3', 'C3', 'G3'], ['E3', 'G3', 'C3']],
};
const STEP_MS = 330;

function MiniKeys({ side }) {
  return (
    <span className={st.mini} aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => <i key={i} className={(side === 'low' ? i < 3 : i > 4) ? st.lit : ''} />)}
    </span>
  );
}

export default function HighLowScreen({ onDone, onHome }) {
  const { t } = useAppState();
  const say = useSpeech();
  const { play } = useSynth();
  const { later, clearAll } = useTimers();
  const [cheerEvent, cheer] = useCheer();
  const [singing, setSinging] = useState(null); // which critter is "singing" during the demo
  const [shown, setShown] = useState(null);

  const make = useCallback(() => {
    const answer = Math.random() < 0.5 ? 'high' : 'low';
    return { answer, notes: pick(TUNES[answer]) };
  }, []);

  const tune = useCallback((notes, at = 0) => {
    notes.forEach((n, i) => later(() => play(n, { length: 0.5 }), at + i * STEP_MS));
    return notes.length * STEP_MS;
  }, [later, play]);

  /** Show what each one sounds like: bird sings high, bear sings low. Returns ms. */
  const demo = useCallback((at = 0) => {
    later(() => { setSinging('high'); say(t.birdSings); }, at);
    tune(TUNES.high[0], at + 1900);
    later(() => { setSinging('low'); say(t.bearSings); }, at + 3200);
    tune(TUNES.low[0], at + 5100);
    later(() => setSinging(null), at + 6300);
    return at + 6500;
  }, [later, say, t, tune]);

  const game = useSimpleRounds(make, {
    onRoundWin: (v) => { clearAll(); setSinging(null); setShown(v); cheer(); later(() => setShown(null), 1300); },
    onMiss: () => { clearAll(); const end = demo(300); later(() => ask(), end); },
    onFinish: onDone,
  });

  const ask = useCallback(() => {
    const len = tune(game.question.notes, 300);
    later(() => say(t.highlowPrompt), 300 + len + 300);
  }, [say, t, tune, game.question]);

  // First round: demo, then the question. Later rounds: just the question.
  useEffect(() => {
    clearAll();
    if (game.round === 0) later(ask, demo(400));
    else ask();
  }, [game.question]); // eslint-disable-line react-hooks/exhaustive-deps

  const tile = (v) => (
    <button key={v} type="button" onClick={() => game.answer(v)}
      className={`${st.choice} ${st[v]} ${singing === v ? st.sing : ''} ${shown === v ? st.right : ''}`}>
      {v === 'low' && <MiniKeys side="low" />}
      <span className={st.critter}>{v === 'high' ? <Bird /> : <Bear />}</span>
      <span>{v === 'high' ? t.bird : t.bear}</span>
      <small>{v === 'high' ? t.high : t.low}</small>
      {v === 'high' && <MiniKeys side="high" />}
    </button>
  );

  return (
    <div className="screen">
      <TopBar title={t.highlow} onHome={onHome} right={<RoundButton icon="ear" label={t.listen} onClick={() => { clearAll(); tune(game.question.notes); }} />} />
      <RoundDots total={game.rounds} done={game.round} />
      <Prompt>{t.highlowShort}</Prompt>
      <div className={st.pair}>{tile('low')}{tile('high')}</div>
      <Cheer event={cheerEvent} />
    </div>
  );
}
