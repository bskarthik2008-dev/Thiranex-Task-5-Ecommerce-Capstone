import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getAllProducts } from '../services/productService';

const ProductsContext = createContext(null);

/**
 * Loads the whole catalog once from the API and shares it with every page.
 * Searching, filtering and sorting then happen instantly in the browser.
 */
export function ProductsProvider({ children }) {
  const [state, setState] = useState({ status: 'loading', products: [], error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: 'loading', products: [], error: null });
    getAllProducts({ signal: controller.signal })
      .then((products) => setState({ status: 'success', products, error: null }))
      .catch((error) => {
        if (controller.signal.aborted) return;
        setState({ status: 'error', products: [], error });
      });
    return () => controller.abort();
  }, [attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  // Category list with counts, derived from the real product data.
  const categories = useMemo(() => {
    const counts = new Map();
    state.products.forEach((p) => counts.set(p.category, (counts.get(p.category) || 0) + 1));
    return [...counts].map(([slug, count]) => ({ slug, count })).sort((a, b) => a.slug.localeCompare(b.slug));
  }, [state.products]);

  const value = useMemo(() => ({ ...state, categories, retry }), [state, categories, retry]);
  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
}

export function useProducts() {
  const context = useContext(ProductsContext);
  if (!context) throw new Error('useProducts must be used inside <ProductsProvider>');
  return context;
}
