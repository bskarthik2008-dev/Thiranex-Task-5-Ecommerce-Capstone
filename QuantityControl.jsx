import { MAX_QUANTITY } from '../utils/constants';
import Icon from './Icon';

/** "−  2  +" control. Buttons disable at the minimum (1) and maximum. */
export default function QuantityControl({ title, quantity, onChange }) {
  return (
    <div className="quantity" role="group" aria-label={`Quantity for ${title}`}>
      <button type="button" className="quantity-button" onClick={() => onChange(quantity - 1)} disabled={quantity <= 1} aria-label={`Decrease quantity of ${title}`}>
        <span aria-hidden="true">&minus;</span>
      </button>
      <span className="quantity-value" aria-live="polite">{quantity}</span>
      <button type="button" className="quantity-button" onClick={() => onChange(quantity + 1)} disabled={quantity >= MAX_QUANTITY} aria-label={`Increase quantity of ${title}`}>
        <span aria-hidden="true">+</span>
      </button>
    </div>
  );
}
