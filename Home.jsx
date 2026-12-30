import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { useProducts } from '../context/ProductsContext';
import { prettifyCategory } from '../utils/format';
import ProductGrid from '../components/ProductGrid';
import ProductImage from '../components/ProductImage';
import { ProductGridSkeleton } from '../components/Loader';
import { ErrorState } from '../components/StateMessages';

const FEATURES = [
  { title: 'Browse and search', text: 'Find products by name, narrow them by category and sort by price, name or rating.' },
  { title: 'Save your favourites', text: 'Keep a wishlist of products you like. It is remembered in your browser.' },
  { title: 'A cart that remembers', text: 'Your cart is stored in this browser, so it is still there after a refresh.' }
];

export default function Home() {
  useDocumentTitle('');
  const { status, products, categories, error, retry } = useProducts();

  const featured = useMemo(
    () => [...products].filter((p) => p.rating !== null).sort((a, b) => b.rating - a.rating).slice(0, 4),
    [products]
  );
  const topCategories = useMemo(() => [...categories].sort((a, b) => b.count - a.count).slice(0, 6), [categories]);

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Modern Shopping Experience</p>
            <h1 id="hero-title">Discover products you&rsquo;ll love, all in one place.</h1>
            <p className="hero-lead">Browse the NovaCart catalog, save favourites to your wishlist and build your cart in a fast, simple store.</p>
            <div className="hero-actions">
              <Link to="/products" className="btn btn-light">Shop all products</Link>
              <Link to="/about" className="btn btn-outline-light">About NovaCart</Link>
            </div>
          </div>
          <div className="hero-showcase" aria-hidden="true">
            {status === 'success' && featured.slice(0, 3).map((product, i) => (
              <div key={product.id} className={`showcase-tile tile-${i + 1}`}>
                <ProductImage src={product.thumbnail} alt="" size={200} priority={i === 0} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container">
        <section className="section" aria-labelledby="featured-title">
          <div className="section-head">
            <h2 id="featured-title">Top rated right now</h2>
            <Link to="/products?sort=rating-desc" className="section-link">View all by rating</Link>
          </div>
          {status === 'loading' && <ProductGridSkeleton count={4} />}
          {status === 'error' && <ErrorState error={error} onRetry={retry} />}
          {status === 'success' && <ProductGrid products={featured} priorityCount={0} />}
        </section>

        {status === 'success' && (
          <section className="section" aria-labelledby="categories-title">
            <div className="section-head">
              <h2 id="categories-title">Shop by category</h2>
              <Link to="/products" className="section-link">All categories</Link>
            </div>
            <ul className="category-grid">
              {topCategories.map(({ slug, count }) => (
                <li key={slug}>
                  <Link to={`/products?category=${encodeURIComponent(slug)}`} className="category-tile">
                    <span className="category-name">{prettifyCategory(slug)}</span>
                    <span className="category-count">{count} {count === 1 ? 'product' : 'products'}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="section" aria-labelledby="features-title">
          <h2 id="features-title" className="visually-hidden">What you can do</h2>
          <ul className="feature-grid">
            {FEATURES.map((feature) => (
              <li key={feature.title} className="feature-card">
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
