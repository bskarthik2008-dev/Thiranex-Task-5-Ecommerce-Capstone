import useDocumentTitle from '../hooks/useDocumentTitle';
import { useWishlist } from '../context/WishlistContext';
import ProductGrid from '../components/ProductGrid';
import { EmptyState } from '../components/StateMessages';

export default function Wishlist() {
  useDocumentTitle('Wishlist');
  const { items, count } = useWishlist();

  return (
    <div className="container page">
      <h1>Your wishlist</h1>
      {count === 0 ? (
        <EmptyState title="Your wishlist is empty" actionLabel="Browse products" to="/products">
          Tap the heart on any product to save it here.
        </EmptyState>
      ) : (
        <>
          <p className="results-count">{count} saved {count === 1 ? 'product' : 'products'}</p>
          <ProductGrid products={items} headingLevel={2} />
        </>
      )}
    </div>
  );
}
