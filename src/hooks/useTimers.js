import { useCallback, useEffect, useRef } from 'react';

// setTimeout that is cleared when the screen goes away, plus a "clear all".
export function useTimers() {
  const ids = useRef(new Set());
  const later = useCallback((fn, ms) => {
    const id = setTimeout(() => { ids.current.delete(id); fn(); }, ms);
    ids.current.add(id);
    return id;
  }, []);
  const clearAll = useCallback(() => {
    ids.current.forEach(clearTimeout);
    ids.current.clear();
  }, []);
  useEffect(() => clearAll, [clearAll]);
  return { later, clearAll };
}
