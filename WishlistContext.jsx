import { createContext, useContext, useMemo } from 'react';
import usePersistentReducer from '../hooks/usePersistentReducer';
import { WISHLIST_STORAGE_KEY } from '../utils/constants';
import { pickSnapshot, sanitizeWishlist } from '../utils/sanitize';

const WishlistContext = createContext(null);

function wishlistReducer(items, action) {
  switch (action.type) {
    case 'toggle':
      return items.some((item) => item.id === action.product.id)
        ? items.filter((item) => item.id !== action.product.id)
        : [...items, pickSnapshot(action.product)];
    case 'remove':
      return items.filter((item) => item.id !== action.id);
    case 'replace':
      return action.items;
    default:
      return items;
  }
}

export function WishlistProvider({ children }) {
  const [items, dispatch] = usePersistentReducer(WISHLIST_STORAGE_KEY, wishlistReducer, sanitizeWishlist);

  const value = useMemo(() => {
    const ids = new Set(items.map((item) => item.id));
    return {
      items,
      count: items.length,
      isInWishlist: (id) => ids.has(id),
      toggleItem: (product) => dispatch({ type: 'toggle', product }),
      removeItem: (id) => dispatch({ type: 'remove', id })
    };
  }, [items, dispatch]);

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used inside <WishlistProvider>');
  return context;
}
