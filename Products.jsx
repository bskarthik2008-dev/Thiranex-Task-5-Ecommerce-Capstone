import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { useProducts } from '../context/ProductsContext';
import { SORT_OPTIONS, filterAndSortProducts, isKnownSort } from '../utils/catalog';
import { PAGE_SIZE } from '../utils/constants';
import { prettifyCategory } from '../utils/format';
import ProductGrid from '../components/ProductGrid';
import Icon from '../components/Icon';
import { ProductGridSkeleton } from '../components/Loader';
import { EmptyState, ErrorState } from '../components/StateMessages';

/**
 * Catalog page. The search text, category and sort order live in the URL (?q=...&category=...&sort=...),
 * so the browser Back button, refresh and shared links all restore the same view.
 */
export default function Products() {
  useDocumentTitle('Shop');
  const { status, products, categories, error, retry } = useProducts();
  const [params, setParams] = useSearchParams();
  const [visible, setVisible] = useState(PAGE_SIZE);

  const query = params.get('q') || '';
  const category = params.get('category') || '';
  const sort = isKnownSort(params.get('sort')) ? params.get('sort') : 'featured';

  const updateParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value && !(key === 'sort' && value === 'featured')) next.set(key, value); else next.delete(key);
    setParams(next, { replace: true });
  };
  const clearFilters = () => setParams({}, { replace: true });

  useEffect(() => setVisible(PAGE_SIZE), [query, category, sort]);   // new filter -> back to the first page of results

  const results = useMemo(
    () => filterAndSortProducts(products, { query, category, sort }),
    [products, query, category, sort]
  );
  const shown = results.slice(0, visible);
  const hasFilters = Boolean(query || category || sort !== 'featured');

  return (
    <div className="container page">
      <h1>Shop all products</h1>

      <form className="filters" role="search" aria-label="Filter products" onSubmit={(event) => event.preventDefault()}>
        <div className="field field-search">
          <label htmlFor="search">Search by name</label>
          <div className="input-icon">
            <Icon name="search" size={18} />
            <input id="search" type="search" value={query} maxLength={80} autoComplete="off"
                   placeholder="e.g. phone, watch, chair" onChange={(event) => updateParam('q', event.target.value)} />
          </div>
        </div>
        <div className="field">
          <label htmlFor="category">Category</label>
          <select id="category" value={category} onChange={(event) => updateParam('category', event.target.value)} disabled={status !== 'success'}>
            <option value="">All categories</option>
            {categories.map(({ slug, count }) => <option key={slug} value={slug}>{prettifyCategory(slug)} ({count})</option>)}
            {category && !categories.some((c) => c.slug === category) && status === 'success' && <option value={category}>{prettifyCategory(category)} (0)</option>}
          </select>
        </div>
        <div className="field">
          <label htmlFor="sort">Sort by</label>
          <select id="sort" value={sort} onChange={(event) => updateParam('sort', event.target.value)}>
            {SORT_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </div>
      </form>

      {status === 'loading' && <ProductGridSkeleton count={8} />}
      {status === 'error' && <ErrorState error={error} onRetry={retry} />}

      {status === 'success' && (
        <>
          <p className="results-count" role="status">
            {results.length === 0 ? 'No products found.' : `Showing ${shown.length} of ${results.length} ${results.length === 1 ? 'product' : 'products'}`}
          </p>

          {results.length === 0 ? (
            <EmptyState title="No products match your search" actionLabel={hasFilters ? 'Clear search and filters' : undefined} onAction={hasFilters ? clearFilters : undefined}>
              Try a different word, check the spelling or choose another category.
            </EmptyState>
          ) : (
            <ProductGrid products={shown} priorityCount={4} headingLevel={2} />
          )}

          {shown.length < results.length && (
            <div className="load-more">
              <button type="button" className="btn btn-outline" onClick={() => setVisible((n) => n + PAGE_SIZE)}>
                Show more products
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
