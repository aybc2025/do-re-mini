import { useEffect } from 'react';
import Sticker from '../components/common/Sticker.jsx';
import { BigButton, Stars } from '../components/common/ui.jsx';
import { useAppState } from '../hooks/useAppState.jsx';
import { useSpeech } from '../hooks/useSpeech.js';
import { playCheer } from '../audio/toneEngine.js';
import st from './RewardScreen.module.css';

/** End of a lesson (sticker) or of a single activity (stars). */
export default function RewardScreen({ sticker, stars, levelUp, onHome, onAgain }) {
  const { t } = useAppState();
  const say = useSpeech();
  const title = levelUp ? t.levelUp(levelUp) : sticker ? t.lessonDone : t.great[1];
  useEffect(() => { playCheer(true); say(title); }, [title, say]);
  return (
    <div className={st.reward}>
      <div className={st.badge}>{sticker ? <Sticker letter={sticker} size={170} /> : <Stars n={stars || 1} size={72} />}</div>
      <div className={st.text}>
        <h1>{title}</h1>
        {sticker && <p>{t.newSticker}</p>}
        <div className={st.row}>
          {onAgain && <BigButton light icon="again" onClick={onAgain}>{t.again}</BigButton>}
          <BigButton light icon="home" onClick={onHome}>{t.backHome}</BigButton>
        </div>
      </div>
    </div>
  );
}
