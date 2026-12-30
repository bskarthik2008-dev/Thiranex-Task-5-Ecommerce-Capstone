import { Link } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatPrice } from '../utils/format';
import CartItem from '../components/CartItem';
import { EmptyState } from '../components/StateMessages';

export default function Cart() {
  useDocumentTitle('Cart');
  const { items, itemCount, subtotal, total, clearCart } = useCart();
  const { notify } = useToast();

  return (
    <div className="container page">
      <h1>Your cart</h1>
      {items.length === 0 ? (
        <EmptyState title="Your cart is empty" actionLabel="Start shopping" to="/products">
          Add a product and it will appear here.
        </EmptyState>
      ) : (
        <div className="cart-layout">
          <section aria-label="Items in your cart">
            <ul className="cart-list">
              {items.map((item) => <CartItem key={item.id} item={item} />)}
            </ul>
            <button type="button" className="btn-link" onClick={() => { clearCart(); notify('Cart cleared.'); }}>Clear cart</button>
          </section>

          <aside className="summary" aria-labelledby="summary-title">
            <h2 id="summary-title">Order summary</h2>
            <dl className="summary-rows">
              <div><dt>Items</dt><dd>{itemCount}</dd></div>
              <div><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
              <div className="summary-total"><dt>Total</dt><dd>{formatPrice(total)}</dd></div>
            </dl>
            <p className="muted small">
              This is a demo catalog. There is no checkout or payment, and no tax or shipping is calculated.
            </p>
            <Link to="/products" className="btn btn-outline btn-block">Continue shopping</Link>
          </aside>
        </div>
      )}
    </div>
  );
}
