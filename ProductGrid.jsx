import ProductCard from './ProductCard';

export default function ProductGrid({ products, priorityCount = 0, headingLevel = 3 }) {
  return (
    <ul className="product-grid">
      {products.map((product, index) => (
        <li key={product.id}>
          <ProductCard product={product} priority={index < priorityCount} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}
