import { useCallback, useRef, useState } from 'react';

// Press-and-hold (2 s) — keeps small children out of the parent corner.
export function useHold(onDone, ms = 2000) {
  const timer = useRef(null);
  const [holding, setHolding] = useState(false);
  const stop = useCallback(() => {
    clearTimeout(timer.current);
    setHolding(false);
  }, []);
  const start = useCallback((e) => {
    e.preventDefault();
    setHolding(true);
    timer.current = setTimeout(() => { setHolding(false); onDone(); }, ms);
  }, [onDone, ms]);
  return {
    holding,
    handlers: { onPointerDown: start, onPointerUp: stop, onPointerLeave: stop, onPointerCancel: stop, onContextMenu: (e) => e.preventDefault() },
  };
}
