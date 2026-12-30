import { useState } from 'react';

const PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect width='200' height='200' fill='%23e2e8f0'/%3E%3Cpath d='M60 130l30-36 24 28 16-18 30 26z' fill='%2394a3b8'/%3E%3Ccircle cx='76' cy='72' r='12' fill='%2394a3b8'/%3E%3C/svg%3E";

/**
 * Product picture with explicit width/height (prevents layout jumps), native lazy loading,
 * async decoding and a neutral placeholder if the image cannot be loaded.
 * Pass priority for the one image that is visible immediately (it is then not lazy).
 */
export default function ProductImage({ src, alt, size = 320, priority = false, className = '' }) {
  const [failed, setFailed] = useState(false);
  return (
    <img
      className={`product-image ${className}`}
      src={failed || !src ? PLACEHOLDER : src}
      alt={alt}
      width={size}
      height={size}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
