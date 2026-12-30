import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatPrice, fromCents, toCents } from '../utils/format';
import Icon from './Icon';
import ProductImage from './ProductImage';
import QuantityControl from './QuantityControl';

/** One row of the cart page. */
export default function CartItem({ item }) {
  const { setQuantity, removeItem } = useCart();
  const { notify } = useToast();
  const lineTotal = fromCents(toCents(item.price) * item.quantity);

  return (
    <li className="cart-item">
      <Link to={`/products/${item.id}`} className="cart-item-media" tabIndex={-1} aria-hidden="true">
        <ProductImage src={item.thumbnail} alt="" size={120} />
      </Link>
      <div className="cart-item-info">
        <h2><Link to={`/products/${item.id}`}>{item.title}</Link></h2>
        <p className="muted">{formatPrice(item.price)} each</p>
        <button type="button" className="btn-link" onClick={() => { removeItem(item.id); notify(`${item.title} removed from cart.`); }}
                aria-label={`Remove ${item.title} from cart`}>
          <Icon name="trash" size={16} /> Remove
        </button>
      </div>
      <QuantityControl title={item.title} quantity={item.quantity} onChange={(q) => setQuantity(item.id, q)} />
      <p className="cart-item-total"><span className="visually-hidden">Line total: </span>{formatPrice(lineTotal)}</p>
    </li>
  );
}
