import { createContext, useContext, useMemo } from 'react';
import usePersistentReducer from '../hooks/usePersistentReducer';
import { CART_STORAGE_KEY, MAX_QUANTITY } from '../utils/constants';
import { pickSnapshot, sanitizeCart } from '../utils/sanitize';
import { fromCents, toCents } from '../utils/format';

const CartContext = createContext(null);

const clampQuantity = (quantity) => Math.min(MAX_QUANTITY, Math.max(1, quantity));

/** Cart state: an array of { id, title, price, thumbnail, category, rating, quantity }. */
function cartReducer(items, action) {
  switch (action.type) {
    case 'add': {
      const existing = items.find((item) => item.id === action.product.id);
      if (existing) {
        return items.map((item) => (item.id === existing.id ? { ...item, quantity: clampQuantity(item.quantity + 1) } : item));
      }
      return [...items, { ...pickSnapshot(action.product), quantity: 1 }];
    }
    case 'setQuantity':
      return items.map((item) => (item.id === action.id ? { ...item, quantity: clampQuantity(action.quantity) } : item));
    case 'remove':
      return items.filter((item) => item.id !== action.id);
    case 'clear':
      return [];
    case 'replace':
      return action.items;
    default:
      return items;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = usePersistentReducer(CART_STORAGE_KEY, cartReducer, sanitizeCart);

  const value = useMemo(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotalCents = items.reduce((sum, item) => sum + toCents(item.price) * item.quantity, 0);
    return {
      items,
      itemCount,
      subtotal: fromCents(subtotalCents),
      total: fromCents(subtotalCents),               // no tax or shipping is calculated in this demo
      addItem: (product) => dispatch({ type: 'add', product }),
      removeItem: (id) => dispatch({ type: 'remove', id }),
      setQuantity: (id, quantity) => dispatch({ type: 'setQuantity', id, quantity }),
      clearCart: () => dispatch({ type: 'clear' })
    };
  }, [items, dispatch]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside <CartProvider>');
  return context;
}
