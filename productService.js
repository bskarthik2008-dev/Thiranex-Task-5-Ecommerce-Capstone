// Product API service layer: the ONLY place that knows DummyJSON's URLs and response shapes.
// Components and hooks call these functions and receive clean, validated product objects.
import { ApiError, getJson } from './apiClient';

const LIST_FIELDS = 'id,title,description,category,price,rating,stock,brand,thumbnail,images,availabilityStatus';
const PAGE_SIZE = 100;

const isText = (value) => typeof value === 'string' && value.trim() !== '';
const isNumber = (value) => typeof value === 'number' && Number.isFinite(value);
const isHttpUrl = (value) => isText(value) && /^https?:\/\//i.test(value);

/** Turn one raw API product into the shape the UI uses. Returns null if it is unusable. */
export function normalizeProduct(raw) {
  if (!raw || typeof raw !== 'object' || !Number.isInteger(raw.id) || !isText(raw.title) || !isNumber(raw.price) || raw.price < 0) {
    return null;
  }
  const images = Array.isArray(raw.images) ? raw.images.filter(isHttpUrl) : [];
  const thumbnail = isHttpUrl(raw.thumbnail) ? raw.thumbnail : images[0] || '';
  return {
    id: raw.id,
    title: raw.title.trim(),
    description: isText(raw.description) ? raw.description.trim() : '',
    category: isText(raw.category) ? raw.category : 'other',
    price: raw.price,
    rating: isNumber(raw.rating) ? raw.rating : null,
    stock: isNumber(raw.stock) ? raw.stock : null,
    brand: isText(raw.brand) ? raw.brand : '',
    availabilityStatus: isText(raw.availabilityStatus) ? raw.availabilityStatus : '',
    thumbnail,
    images: images.length > 0 ? images : (thumbnail ? [thumbnail] : []),
    // Extra fields that only the single-product endpoint returns:
    shippingInformation: isText(raw.shippingInformation) ? raw.shippingInformation : '',
    warrantyInformation: isText(raw.warrantyInformation) ? raw.warrantyInformation : '',
    returnPolicy: isText(raw.returnPolicy) ? raw.returnPolicy : '',
    reviews: Array.isArray(raw.reviews)
      ? raw.reviews.filter((r) => r && isText(r.comment)).map((r) => ({
          rating: isNumber(r.rating) ? r.rating : null,
          comment: r.comment,
          reviewerName: isText(r.reviewerName) ? r.reviewerName : 'Anonymous'
        }))
      : []
  };
}

/** GET /products (all pages). Returns an array of normalized products. */
export async function getAllProducts({ signal } = {}) {
  const collected = [];
  let skip = 0;
  let total = Infinity;

  while (skip < total) {
    const data = await getJson('/products', { params: { limit: PAGE_SIZE, skip, select: LIST_FIELDS }, signal });
    if (!data || !Array.isArray(data.products)) {
      throw new ApiError('invalid', 'The product service sent a response this app could not read.');
    }
    total = Number.isFinite(data.total) ? data.total : skip + data.products.length;
    if (data.products.length === 0) break;
    collected.push(...data.products);
    skip += data.products.length;
  }

  const seen = new Set();
  const products = collected.map(normalizeProduct).filter((p) => {
    if (!p || seen.has(p.id)) return false;
    seen.add(p.id);
    return true;
  });
  if (products.length === 0) throw new ApiError('empty', 'The product service returned no products.');
  return products;
}

/** GET /products/:id. Throws ApiError('notfound') for unknown ids. */
export async function getProductById(id, { signal } = {}) {
  const data = await getJson(`/products/${encodeURIComponent(id)}`, { signal });
  const product = normalizeProduct(data);
  if (!product) throw new ApiError('invalid', 'The product service sent a response this app could not read.');
  return product;
}
