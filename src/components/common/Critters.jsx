// Two simple geometric pictograms for "High or low": a small bird (high) and a big bear (low).
export function Bird({ size = 96 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <ellipse cx="30" cy="38" rx="18" ry="14" fill="#2FA8E0" />
      <circle cx="42" cy="24" r="11" fill="#2FA8E0" />
      <path d="M52 22 L61 25 L52 28 Z" fill="#F5C518" />
      <circle cx="45" cy="21" r="2.6" fill="#2B2340" />
      <path d="M14 34 Q24 22 34 36 Q24 42 14 34 Z" fill="#1E86B8" />
      <path d="M12 40 L2 34 L6 44 Z" fill="#1E86B8" />
      <path d="M26 51v7M34 51v7" stroke="#F2832B" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function Bear({ size = 96 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="15" cy="16" r="9" fill="#8A5A3C" /><circle cx="15" cy="16" r="4.5" fill="#C99572" />
      <circle cx="49" cy="16" r="9" fill="#8A5A3C" /><circle cx="49" cy="16" r="4.5" fill="#C99572" />
      <circle cx="32" cy="35" r="24" fill="#8A5A3C" />
      <ellipse cx="32" cy="44" rx="11" ry="8.5" fill="#C99572" />
      <ellipse cx="32" cy="40" rx="4.5" ry="3.2" fill="#2B2340" />
      <path d="M32 43v4M28 48q4 3 8 0" stroke="#2B2340" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="23" cy="30" r="2.8" fill="#2B2340" /><circle cx="41" cy="30" r="2.8" fill="#2B2340" />
    </svg>
  );
}
