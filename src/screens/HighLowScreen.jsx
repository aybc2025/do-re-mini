import { useCallback, useEffect, useState } from 'react';
import { Cheer, RoundButton, Prompt, RoundDots, TopBar } from '../components/common/ui.jsx';
import { useAppState } from '../hooks/useAppState.jsx';
import { useSimpleRounds } from '../hooks/useSimpleRounds.js';
import { useCheer, pick } from '../hooks/useCheer.js';
import { useSpeech } from '../hooks/useSpeech.js';
import { useSynth } from '../hooks/useSynth.js';
import { useTimers } from '../hooks/useTimers.js';
import st from './HighLowScreen.module.css';

const HIGH = [['C6', 'E6'], ['G5', 'C6'], ['E6', 'G6'], ['D6', 'A5']];
const LOW = [['C3', 'E3'], ['G2', 'C3'], ['E3', 'G3'], ['D3', 'A2']];

export default function HighLowScreen({ onDone, onHome }) {
  const { t } = useAppState();
  const say = useSpeech();
  const { play } = useSynth();
  const { later } = useTimers();
  const [cheerEvent, cheer] = useCheer();
  const [shown, setShown] = useState(null);
  const make = useCallback(() => {
    const answer = Math.random() < 0.5 ? 'high' : 'low';
    return { answer, notes: pick(answer === 'high' ? HIGH : LOW) };
  }, []);
  const game = useSimpleRounds(make, {
    onRoundWin: (v) => { setShown(v); cheer(); later(() => setShown(null), 1300); },
    onMiss: () => later(() => hear(), 500),
    onFinish: onDone,
  });
  const hear = useCallback(() => {
    game.question.notes.forEach((n, i) => later(() => play(n, { length: 0.6 }), i * 380));
  }, [game.question, later, play]);

  useEffect(() => { say(t.highlowPrompt); later(hear, 1400); }, [game.question]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="screen">
      <TopBar title={t.highlow} onHome={onHome} right={<RoundButton icon="ear" label={t.listen} onClick={hear} />} />
      <RoundDots total={game.rounds} done={game.round} />
      <Prompt>{t.highlowPrompt}</Prompt>
      <div className={st.pair}>
        {['high', 'low'].map((v) => (
          <button key={v} type="button" className={`${st.choice} ${st[v]} ${shown === v ? st.right : ''}`}
            onClick={() => game.answer(v)}>
            {v === 'high' && <span className={st.dot} />}
            {v === 'high' ? t.high : t.low}
            {v === 'low' && <span className={st.dot} />}
          </button>
        ))}
      </div>
      <Cheer event={cheerEvent} />
    </div>
  );
}
