import { useCallback, useEffect, useState } from 'react';

// Hash routes (#songs, #song-mary, #lesson ...) so the phone's back button works.
const read = () => window.location.hash.replace(/^#/, '') || 'home';

export function useRoute() {
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => setRoute(read());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const go = useCallback((r) => {
    if (r === 'home') {
      if (window.location.hash) history.replaceState(null, '', window.location.pathname);
      setRoute('home');
    } else {
      window.location.hash = r;
    }
  }, []);
  return [route, go];
}
