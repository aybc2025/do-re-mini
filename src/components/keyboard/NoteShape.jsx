// One SVG shape per note letter, so the colour code also works for colour-blind kids.
const PATHS = {
  circle: <circle cx="12" cy="12" r="9" />,
  triangle: <path d="M12 3 L21.5 20 H2.5 Z" />,
  square: <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" />,
  heart: <path d="M12 21s-8.5-5.2-8.5-11.2A4.8 4.8 0 0 1 12 7a4.8 4.8 0 0 1 8.5 2.8C20.5 15.8 12 21 12 21z" />,
  star: <path d="M12 2.5l2.9 6.2 6.8.7-5.1 4.6 1.5 6.7L12 17.3 5.9 20.7l1.5-6.7-5.1-4.6 6.8-.7z" />,
  diamond: <path d="M12 2 L21 12 L12 22 L3 12 Z" />,
  moon: <path d="M15.5 3a9 9 0 1 0 5.5 14.5A7.5 7.5 0 0 1 15.5 3z" />,
};

export default function NoteShape({ shape, color = 'currentColor', size = 24, className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      {PATHS[shape]}
    </svg>
  );
}
