import Keyboard from '../components/keyboard/Keyboard.jsx';
import { RotateGate, TopBar } from '../components/common/ui.jsx';
import { useAppState } from '../hooks/useAppState.jsx';
import { FULL_RANGE } from '../config/notes.js';
import s from './screens.module.css';

export default function FreePlayScreen({ onHome }) {
  const { t } = useAppState();
  return (
    <div className="screen">
      <RotateGate />
      <TopBar title={t.free} onHome={onHome} />
      <div className={s.stage}><Keyboard low={FULL_RANGE[0]} high={FULL_RANGE[1]} /></div>
    </div>
  );
}
