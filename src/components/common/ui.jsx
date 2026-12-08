import styles from './common.module.css';
import Icon from './Icon.jsx';
import { useAppState } from '../../hooks/useAppState.jsx';
import { useNeedsRotate } from '../../hooks/useOrientation.js';

export function TopBar({ title, onHome, right }) {
  const { t } = useAppState();
  return (
    <div className={styles.top}>
      <button type="button" className={styles.round} onClick={onHome} aria-label={t.home}><Icon name="home" /></button>
      <div className={styles.title}>{title}</div>
      {right || <span className={styles.spacer} />}
    </div>
  );
}

export function RoundButton({ icon, label, onClick, disabled }) {
  return (
    <button type="button" className={styles.round} onClick={onClick} aria-label={label} disabled={disabled}>
      <Icon name={icon} />
    </button>
  );
}

export function BigButton({ children, icon, onClick, light, disabled }) {
  return (
    <button type="button" className={`${styles.big} ${light ? styles.light : ''}`} onClick={onClick} disabled={disabled}>
      {icon && <Icon name={icon} />}{children}
    </button>
  );
}

export function Stars({ n, of = 3, size = 26 }) {
  return (
    <span className={styles.stars} aria-label={`${n} / ${of}`}>
      {Array.from({ length: of }, (_, i) => <span key={i} className={i < n ? '' : styles.off}><Icon name="star" size={size} /></span>)}
    </span>
  );
}

/** Shown over keyboard screens when a phone is upright. */
export function RotateGate() {
  const { t } = useAppState();
  if (!useNeedsRotate()) return null;
  return (
    <div className={styles.rotate} role="alert">
      <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18.5h2" />
      </svg>
      <b>{t.rotate}</b>
      <span>{t.rotateSub}</span>
    </div>
  );
}

/** "Great job!" flash. Re-mounts on every new nonce so the animation replays. */
export function Cheer({ event }) {
  if (!event) return null;
  return <div className={styles.cheer} key={event.nonce}><b>{event.text}</b></div>;
}

export function Prompt({ children }) {
  return <p className={styles.prompt} aria-live="polite">{children}</p>;
}

export function RoundDots({ total, done }) {
  return <div className={styles.dots}>{Array.from({ length: total }, (_, i) => <i key={i} className={i < done ? styles.on : ''} />)}</div>;
}
