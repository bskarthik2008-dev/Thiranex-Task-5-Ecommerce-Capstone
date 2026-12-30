// Validate data read back from localStorage. Anything that doesn't match is dropped,
// so tampered or outdated saved data can never break the app.
import { MAX_QUANTITY } from './constants';

const isText = (value) => typeof value === 'string' && value.trim() !== '';

/** The small product snapshot stored in the cart and wishlist (no sensitive data). */
export function pickSnapshot(product) {
  return {
    id: product.id,
    title: product.title,
    price: product.price,
    thumbnail: product.thumbnail,
    category: product.category,
    rating: product.rating
  };
}

function cleanSnapshot(item) {
  if (!item || typeof item !== 'object') return null;
  if (!Number.isInteger(item.id) || !isText(item.title)) return null;
  if (typeof item.price !== 'number' || !Number.isFinite(item.price) || item.price < 0) return null;
  return {
    id: item.id,
    title: item.title,
    price: item.price,
    thumbnail: isText(item.thumbnail) && /^https?:\/\//i.test(item.thumbnail) ? item.thumbnail : '',
    category: isText(item.category) ? item.category : 'other',
    rating: typeof item.rating === 'number' && Number.isFinite(item.rating) ? item.rating : null
  };
}

function dedupe(items) {
  const seen = new Set();
  return items.filter((item) => (seen.has(item.id) ? false : seen.add(item.id)));
}

export function sanitizeCart(data) {
  if (!Array.isArray(data)) return [];
  return dedupe(data.map((item) => {
    const snapshot = cleanSnapshot(item);
    const quantity = Number.isInteger(item?.quantity) ? item.quantity : 0;
    return snapshot && quantity >= 1 ? { ...snapshot, quantity: Math.min(quantity, MAX_QUANTITY) } : null;
  }).filter(Boolean));
}

export function sanitizeWishlist(data) {
  if (!Array.isArray(data)) return [];
  return dedupe(data.map(cleanSnapshot).filter(Boolean));
}
