const priceFormatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

/** 1234.5 -> "$1,234.50" (DummyJSON prices are in US dollars) */
export const formatPrice = (value) => priceFormatter.format(value);

/** "mens-shirts" -> "Mens Shirts" */
export const prettifyCategory = (slug) =>
  String(slug).split('-').filter(Boolean).map((word) => word[0].toUpperCase() + word.slice(1)).join(' ');

/** Money maths in whole cents avoids 0.1 + 0.2 style rounding errors. */
export const toCents = (price) => Math.round(price * 100);
export const fromCents = (cents) => cents / 100;
