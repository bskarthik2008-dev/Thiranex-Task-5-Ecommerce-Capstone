import { useEffect, useReducer, useRef } from 'react';
import { readStorage, writeStorage } from '../utils/storage';

/**
 * useReducer + localStorage.
 * - The initial state is read from storage and cleaned by `sanitize`.
 * - Every state change is written back to storage.
 * - Changes made in another browser tab are picked up through the "storage" event.
 */
export default function usePersistentReducer(key, reducer, sanitize) {
  const [state, dispatch] = useReducer(
    reducer,
    key,
    (storageKey) => sanitize(readStorage(storageKey))
  );
  const lastWritten = useRef(null);

  useEffect(() => {
    const serialized = JSON.stringify(state);
    if (serialized !== lastWritten.current) {
      lastWritten.current = serialized;
      writeStorage(key, state);
    }
  }, [key, state]);

  useEffect(() => {
    const onStorage = (event) => {
      if (event.key !== key) return;
      let next = [];
      try { next = sanitize(event.newValue === null ? [] : JSON.parse(event.newValue)); } catch (error) { next = []; }
      lastWritten.current = JSON.stringify(next);        // already stored, no need to write it back
      dispatch({ type: 'replace', items: next });
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [key, sanitize]);

  return [state, dispatch];
}
