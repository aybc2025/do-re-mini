import { useCallback, useEffect } from 'react';
import { Cheer, Prompt, RoundDots, TopBar } from '../components/common/ui.jsx';
import { useAppState } from '../hooks/useAppState.jsx';
import { useSimpleRounds } from '../hooks/useSimpleRounds.js';
import { useCheer, pick } from '../hooks/useCheer.js';
import { useSpeech } from '../hooks/useSpeech.js';
import { useSynth } from '../hooks/useSynth.js';
import { NOTE_STYLE } from '../config/notes.js';
import st from './FingersScreen.module.css';

// Right hand, palm down, as the child sees their own: thumb (1) on the left.
// Each finger number also plays its key in the C position (1 = Do … 5 = Sol).
const FINGERS = [
  { n: 1, x: 12, y: 150, h: 96, rot: -38, note: 'C4' },
  { n: 2, x: 62, y: 44, h: 150, rot: -4, note: 'D4' },
  { n: 3, x: 110, y: 22, h: 172, rot: 0, note: 'E4' },
  { n: 4, x: 158, y: 38, h: 156, rot: 3, note: 'F4' },
  { n: 5, x: 206, y: 86, h: 112, rot: 8, note: 'G4' },
];

export default function FingersScreen({ onDone, onHome }) {
  const { t, progress } = useAppState();
  const say = useSpeech();
  const { play } = useSynth();
  const [cheerEvent, cheer] = useCheer();
  const pool = progress.level <= 3 ? [2, 3, 1] : [1, 2, 3, 4, 5];
  const make = useCallback((prev) => {
    let n; do n = pick(pool); while (prev && n === prev.answer);
    return { answer: n };
  }, [pool.length]); // eslint-disable-line react-hooks/exhaustive-deps
  const game = useSimpleRounds(make, { onRoundWin: () => setTimeout(() => cheer(), 600), onFinish: onDone });
  const want = game.question.answer;

  useEffect(() => { say(t.fingersPrompt(want)); }, [want, game.round, say, t]);

  return (
    <div className="screen">
      <TopBar title={t.fingers} onHome={onHome} />
      <RoundDots total={game.rounds} done={game.round} />
      <Prompt>{t.fingersPrompt(want)}</Prompt>
      <div className={st.wrap}>
        <svg className={st.hand} viewBox="-20 0 300 330" role="group" aria-label={t.fingers}>
          {FINGERS.map((f) => {
            const L = f.note[0];
            return (
              <g key={f.n} transform={`rotate(${f.rot} ${f.x + 22} ${f.y + f.h})`}>
                <g className={`${st.finger} ${f.n === want && !game.locked ? st.on : ''}`}
                  style={{ '--k': NOTE_STYLE[L].color }}
                  onPointerDown={(e) => { e.preventDefault(); play(f.note); game.answer(f.n); }}
                  role="button" aria-label={`${f.n}`}>
                  <rect x={f.x} y={f.y} width="44" height={f.h + 60} rx="22" />
                  <text x={f.x + 22} y={f.y + 38}>{f.n}</text>
                </g>
              </g>
            );
          })}
          <rect className={st.palm} x="52" y="176" width="204" height="140" rx="56" />
        </svg>
      </div>
      <Cheer event={cheerEvent} />
    </div>
  );
}
