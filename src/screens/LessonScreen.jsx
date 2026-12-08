import { useState } from 'react';
import Activity from './Activity.jsx';
import RewardScreen from './RewardScreen.jsx';
import { randomSticker } from '../components/common/Sticker.jsx';
import { useAppState } from '../hooks/useAppState.jsx';
import { useLessonPlan } from '../hooks/useLessonPlan.js';

export default function LessonScreen({ onHome }) {
  const { settings, progress, finishLesson, recordStars } = useAppState();
  const plan = useLessonPlan(progress.level, settings.lessonParts);
  const [step, setStep] = useState(0);
  const [result, setResult] = useState(null);

  if (result) return <RewardScreen sticker={result.sticker} levelUp={result.levelUp} onHome={onHome} />;

  const id = plan[step];
  const done = (stars) => {
    if (!id.startsWith('song:')) recordStars(`game:${id}`, stars);
    if (step + 1 < plan.length) { setStep(step + 1); return; }
    const sticker = randomSticker();
    const levelUp = finishLesson(sticker);
    setResult({ sticker, levelUp });
  };
  return <Activity key={`${step}-${id}`} id={id} onDone={done} onHome={onHome} />;
}
