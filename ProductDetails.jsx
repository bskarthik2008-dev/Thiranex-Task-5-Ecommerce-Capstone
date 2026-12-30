import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle';
import useProductDetails from '../hooks/useProductDetails';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { formatPrice, prettifyCategory } from '../utils/format';
import Icon from '../components/Icon';
import ProductImage from '../components/ProductImage';
import Rating from '../components/Rating';
import { Spinner } from '../components/Loader';
import { EmptyState, ErrorState } from '../components/StateMessages';

/** Route: /products/:id  (the id comes from the URL, so every product has its own shareable link). */
export default function ProductDetails() {
  const { id: idParam } = useParams();
  const validId = /^\d+$/.test(idParam);
  return validId
    ? <ProductDetailsContent key={idParam} id={Number(idParam)} />
    : <ProductNotFound />;
}

function ProductNotFound() {
  useDocumentTitle('Product not found');
  return (
    <div className="container page">
      <EmptyState as="h1" title="Product not found" actionLabel="Browse all products" to="/products">
        We could not find a product with that address.
      </EmptyState>
    </div>
  );
}

function ProductDetailsContent({ id }) {
  const { status, product, error, retry } = useProductDetails(id);
  useDocumentTitle(product ? product.title : status === 'error' && error?.kind === 'notfound' ? 'Product not found' : 'Product');

  if (status === 'loading') return <div className="container page"><Spinner label="Loading product" /></div>;
  if (status === 'error') {
    return (
      <div className="container page">
        {error?.kind === 'notfound'
          ? <EmptyState as="h1" title="Product not found" actionLabel="Browse all products" to="/products">There is no product with the number {id}.</EmptyState>
          : <ErrorState as="h1" error={error} onRetry={retry} title="We could not load this product" />}
      </div>
    );
  }
  return <ProductView product={product} />;
}

function ProductView({ product }) {
  const [selected, setSelected] = useState(0);
  const { addItem } = useCart();
  const { isInWishlist, toggleItem } = useWishlist();
  const { notify } = useToast();
  const saved = isInWishlist(product.id);
  const images = product.images;
  const outOfStock = product.stock === 0 || /out of stock/i.test(product.availabilityStatus);

  return (
    <div className="container page">
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <ol>
          <li><Link to="/products">Shop</Link></li>
          <li><Link to={`/products?category=${encodeURIComponent(product.category)}`}>{prettifyCategory(product.category)}</Link></li>
          <li aria-current="page">{product.title}</li>
        </ol>
      </nav>

      <article className="details">
        <div className="gallery">
          <div className="gallery-main">
            <ProductImage src={images[selected]} alt={product.title} size={600} priority />
          </div>
          {images.length > 1 && (
            <ul className="gallery-thumbs" aria-label="Product images">
              {images.map((src, index) => (
                <li key={src}>
                  <button type="button" className={`thumb${index === selected ? ' is-selected' : ''}`} onClick={() => setSelected(index)}
                          aria-label={`Show image ${index + 1} of ${images.length}`} aria-pressed={index === selected}>
                    <ProductImage src={src} alt="" size={80} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="details-info">
          <p className="product-card-category">{prettifyCategory(product.category)}{product.brand && <> &middot; {product.brand}</>}</p>
          <h1>{product.title}</h1>
          <div className="details-meta"><Rating value={product.rating} /></div>
          <p className="details-price">{formatPrice(product.price)}</p>
          <p className="details-description">{product.description || 'No description is available for this product.'}</p>

          <p className={`stock ${outOfStock ? 'stock-out' : 'stock-in'}`}>
            {outOfStock ? 'Out of stock' : (product.availabilityStatus || 'In stock')}
          </p>

          <div className="details-actions">
            <button type="button" className="btn btn-primary btn-large" disabled={outOfStock}
                    onClick={() => { addItem(product); notify(`${product.title} added to cart.`); }}>
              <Icon name="cart" size={20} /> Add to cart
            </button>
            <button type="button" className={`btn btn-outline btn-large${saved ? ' is-active' : ''}`} aria-pressed={saved}
                    onClick={() => { toggleItem(product); notify(saved ? `${product.title} removed from wishlist.` : `${product.title} saved to wishlist.`); }}>
              <Icon name="heart" size={20} filled={saved} /> {saved ? 'In wishlist' : 'Add to wishlist'}
            </button>
          </div>

          {(product.shippingInformation || product.warrantyInformation || product.returnPolicy) && (
            <dl className="info-list">
              {product.shippingInformation && <><dt>Shipping</dt><dd>{product.shippingInformation}</dd></>}
              {product.warrantyInformation && <><dt>Warranty</dt><dd>{product.warrantyInformation}</dd></>}
              {product.returnPolicy && <><dt>Returns</dt><dd>{product.returnPolicy}</dd></>}
            </dl>
          )}
        </div>
      </article>

      {product.reviews.length > 0 && (
        <section className="reviews" aria-labelledby="reviews-title">
          <h2 id="reviews-title">Customer reviews</h2>
          <ul>
            {product.reviews.slice(0, 5).map((review, index) => (
              <li key={index} className="review">
                <p className="review-head"><strong>{review.reviewerName}</strong> <Rating value={review.rating} /></p>
                <p>{review.comment}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
