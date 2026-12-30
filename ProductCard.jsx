import { memo } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { formatPrice, prettifyCategory } from '../utils/format';
import Icon from './Icon';
import ProductImage from './ProductImage';
import Rating from './Rating';

/** One product in a grid. Used by Home, Products and Wishlist. */
function ProductCard({ product, priority = false, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;
  const { addItem } = useCart();
  const { isInWishlist, toggleItem } = useWishlist();
  const { notify } = useToast();
  const saved = isInWishlist(product.id);

  const handleAdd = () => {
    addItem(product);
    notify(`${product.title} added to cart.`);
  };
  const handleWishlist = () => {
    toggleItem(product);
    notify(saved ? `${product.title} removed from wishlist.` : `${product.title} saved to wishlist.`);
  };

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-card-media" tabIndex={-1} aria-hidden="true">
        <ProductImage src={product.thumbnail} alt="" priority={priority} />
      </Link>
      <button
        type="button"
        className={`wishlist-toggle${saved ? ' is-active' : ''}`}
        onClick={handleWishlist}
        aria-pressed={saved}
        aria-label={`Wishlist: ${product.title}`}
      >
        <Icon name="heart" filled={saved} />
      </button>
      <div className="product-card-body">
        <p className="product-card-category">{prettifyCategory(product.category)}</p>
        <Heading className="product-card-title">
          <Link to={`/products/${product.id}`}>{product.title}</Link>
        </Heading>
        <div className="product-card-meta">
          <Rating value={product.rating} />
          <p className="price">{formatPrice(product.price)}</p>
        </div>
        <button type="button" className="btn btn-primary btn-block" onClick={handleAdd} aria-label={`Add to cart: ${product.title}`}>
          <Icon name="cart" size={18} /> Add to cart
        </button>
      </div>
    </article>
  );
}

export default memo(ProductCard);
