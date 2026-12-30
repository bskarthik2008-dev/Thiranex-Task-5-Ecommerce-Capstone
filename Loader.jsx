/** Loading state: a spinner for sections, skeleton cards for the product grid. */
export function Spinner({ label = 'Loading' }) {
  return (
    <div className="state-box" role="status">
      <span className="spinner" aria-hidden="true" />
      <p>{label}&hellip;</p>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div role="status" aria-label="Loading products">
      <ul className="product-grid" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => (
          <li key={i}>
            <div className="product-card skeleton-card">
              <div className="skeleton skeleton-media" />
              <div className="product-card-body">
                <div className="skeleton skeleton-line short" />
                <div className="skeleton skeleton-line" />
                <div className="skeleton skeleton-line short" />
              </div>
            </div>
          </li>
        ))}
      </ul>
      <span className="visually-hidden">Loading products&hellip;</span>
    </div>
  );
}
