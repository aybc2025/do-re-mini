import { useEffect, useState } from 'react';

// True when a phone is held upright: keyboard screens then ask to be turned.
const check = () => window.innerHeight > window.innerWidth && window.innerWidth < 600;

export function useNeedsRotate() {
  const [rotate, setRotate] = useState(check);
  useEffect(() => {
    const on = () => setRotate(check());
    window.addEventListener('resize', on);
    window.addEventListener('orientationchange', on);
    return () => {
      window.removeEventListener('resize', on);
      window.removeEventListener('orientationchange', on);
    };
  }, []);
  return rotate;
}
