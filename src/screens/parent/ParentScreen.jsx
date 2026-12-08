import { useState } from 'react';
import { useAppState } from '../../hooks/useAppState.jsx';
import { LEVELS } from '../../config/lessons.js';
import st from './ParentScreen.module.css';

function Seg({ value, options, onChange }) {
  return (
    <div className={st.seg}>
      {options.map(([v, label]) => (
        <button key={String(v)} type="button" aria-pressed={value === v} onClick={() => onChange(v)}>{label}</button>
      ))}
    </div>
  );
}

export default function ParentScreen({ onClose }) {
  const { t, settings, updateSettings, progress, setLevel, resetProgress } = useAppState();
  const [confirm, setConfirm] = useState(false);
  return (
    <div className={st.page}>
      <div className={st.inner}>
        <div className={st.head}>
          <h1>{t.parentCorner}</h1>
          <button type="button" className={st.done} onClick={onClose}>{t.close}</button>
        </div>

        <div className={st.card}>
          <h2><label htmlFor="child-name">{t.childName}</label></h2>
          <input id="child-name" className={st.input} maxLength={20} placeholder={t.namePlaceholder}
            value={settings.childName} onChange={(e) => updateSettings({ childName: e.target.value })} />
        </div>
        <div className={st.card}>
          <h2>{t.noteNames}</h2>
          <Seg value={settings.noteNames} onChange={(v) => updateSettings({ noteNames: v })}
            options={[['letters', t.letters], ['solfege', t.solfege], ['colors', t.colorsOnly]]} />
        </div>
        <div className={st.card}>
          <h2>{t.lessonLength}</h2>
          <Seg value={settings.lessonParts} onChange={(v) => updateSettings({ lessonParts: v })}
            options={[[3, t.short], [5, t.long]]} />
        </div>
        <div className={st.card}>
          <h2>{t.voice}</h2>
          <Seg value={settings.voice} onChange={(v) => updateSettings({ voice: v })} options={[[true, t.on], [false, t.off]]} />
        </div>
        <div className={st.card}>
          <h2>{t.language}</h2>
          <Seg value={settings.lang} onChange={(v) => updateSettings({ lang: v })} options={[['en', 'English'], ['he', 'עברית']]} />
        </div>
        <div className={st.card}>
          <h2>{t.currentLevel}</h2>
          <Seg value={progress.level} onChange={setLevel}
            options={LEVELS.map((l) => [l.n, `${l.n} · ${l.title[settings.lang]}`])} />
          <p className={st.note}>{t.progressLine(progress.level, progress.lessons, progress.stickers.length)}</p>
        </div>
        <div className={st.card}>
          <h2>{t.tips}</h2>
          <ul className={st.tips}>{t.tipList.map((tip) => <li key={tip}>{tip}</li>)}</ul>
        </div>
        <div className={st.card}>
          <button type="button" className={st.danger}
            onClick={() => { if (confirm) { resetProgress(); setConfirm(false); } else setConfirm(true); }}>
            {confirm ? t.resetConfirm : t.reset}
          </button>
        </div>
      </div>
    </div>
  );
}
