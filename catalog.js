// Pure functions for searching, filtering and sorting the product list.
export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name-asc', label: 'Name: A to Z' },
  { value: 'name-desc', label: 'Name: Z to A' },
  { value: 'rating-desc', label: 'Rating: high to low' }
];

const byName = (a, b) => a.title.localeCompare(b.title, 'en', { sensitivity: 'base' });

const SORTERS = {
  featured: null,                                   // keep the API's order
  'price-asc': (a, b) => a.price - b.price || byName(a, b),
  'price-desc': (a, b) => b.price - a.price || byName(a, b),
  'name-asc': byName,
  'name-desc': (a, b) => byName(b, a),
  'rating-desc': (a, b) => (b.rating ?? 0) - (a.rating ?? 0) || byName(a, b)
};

export const isKnownSort = (value) => SORT_OPTIONS.some((option) => option.value === value);

/** Returns a NEW array; never changes the original list. */
export function filterAndSortProducts(products, { query = '', category = '', sort = 'featured' } = {}) {
  const needle = query.trim().toLowerCase();
  const filtered = products.filter((product) =>
    (!category || product.category === category) &&
    (!needle || product.title.toLowerCase().includes(needle)));
  const sorter = SORTERS[sort];
  return sorter ? filtered.sort(sorter) : filtered;
}
