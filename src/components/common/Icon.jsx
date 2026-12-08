// Stroke icons on one 24px grid.
const P = {
  home: <><path d="M3 11.5 12 4l9 7.5" /><path d="M5.5 10v9.5h13V10" /><path d="M10 19.5v-5h4v5" /></>,
  play: <path d="M7 4.5v15l12.5-7.5z" fill="currentColor" />,
  ear: <><path d="M7 10a5 5 0 1 1 10 0c0 3-3 4-3 6.5a2.5 2.5 0 0 1-5 0" /><path d="M10 10a2 2 0 1 1 4 0" /></>,
  again: <><path d="M4 12a8 8 0 1 0 2.5-5.8" /><path d="M4 4v5h5" /></>,
  lock: <><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></>,
  star: <path d="M12 2.8l2.8 6 6.6.7-5 4.5 1.4 6.5L12 17.2l-5.8 3.3 1.4-6.5-5-4.5 6.6-.7z" fill="currentColor" stroke="none" />,
  note: <><circle cx="8" cy="17.5" r="3" fill="currentColor" /><path d="M11 17.5V4.5l8-1.5v12" /><circle cx="16" cy="15" r="3" fill="currentColor" /></>,
  echo: <><path d="M8 8a6 6 0 0 0 0 8" /><path d="M5 5a10 10 0 0 0 0 14" /><path d="M16 8a6 6 0 0 1 0 8" /><path d="M19 5a10 10 0 0 1 0 14" /></>,
  keys: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M8 4v16M12 4v16M16 4v16" /><path d="M6.5 4v8h3V4M14.5 4v8h3V4" fill="currentColor" /></>,
  drum: <><ellipse cx="12" cy="8" rx="8" ry="3" /><path d="M4 8v8c0 1.7 3.6 3 8 3s8-1.3 8-3V8" /><path d="M8 3l3 4M16 3l-3 4" /></>,
  hand: <><path d="M7 13V7.5a1.5 1.5 0 0 1 3 0V12" /><path d="M10 11V5.5a1.5 1.5 0 0 1 3 0V11" /><path d="M13 11V6.5a1.5 1.5 0 0 1 3 0V12" /><path d="M16 12V9a1.5 1.5 0 0 1 3 0v5a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-2.7l-2.6-4a1.5 1.5 0 0 1 2.4-1.8L7 15" /></>,
  updown: <><path d="M12 3v18" /><path d="M7 8l5-5 5 5" /><path d="M7 16l5 5 5-5" /></>,
  twins: <><rect x="5" y="4" width="5" height="12" rx="1" fill="currentColor" /><rect x="14" y="4" width="5" height="12" rx="1" fill="currentColor" /><path d="M3 20h18" /></>,
  findc: <><circle cx="12" cy="12" r="7" fill="currentColor" stroke="none" /></>,
  book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" /><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" /></>,
  close: <path d="M6 6l12 12M18 6 6 18" />,
};

export default function Icon({ name, size = 28, className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {P[name]}
    </svg>
  );
}
