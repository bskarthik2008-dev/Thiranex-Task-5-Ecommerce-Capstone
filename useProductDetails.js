import { useEffect, useState } from 'react';
import { getProductById } from '../services/productService';

const cache = new Map();                              // id -> product, so revisiting a product is instant

/** Loads one product. Returns { status: 'loading' | 'success' | 'error', product, error, retry }. */
export default function useProductDetails(id) {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState(() => (cache.has(id) ? { status: 'success', product: cache.get(id), error: null } : { status: 'loading', product: null, error: null }));

  useEffect(() => {
    if (cache.has(id)) {
      setState({ status: 'success', product: cache.get(id), error: null });
      return undefined;
    }
    const controller = new AbortController();
    setState({ status: 'loading', product: null, error: null });
    getProductById(id, { signal: controller.signal })
      .then((product) => {
        cache.set(id, product);
        setState({ status: 'success', product, error: null });
      })
      .catch((error) => {
        if (controller.signal.aborted) return;        // user navigated away
        setState({ status: 'error', product: null, error });
      });
    return () => controller.abort();                   // cancel when the id changes or the page closes
  }, [id, attempt]);

  return { ...state, retry: () => setAttempt((n) => n + 1) };
}
