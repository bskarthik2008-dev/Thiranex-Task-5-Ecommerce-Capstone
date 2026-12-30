import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-brand">NovaCart</p>
          <p className="footer-text">A learning project: a product catalog built with React and Vite. No real orders or payments.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Shop</Link></li>
            <li><Link to="/wishlist">Wishlist</Link></li>
            <li><Link to="/cart">Cart</Link></li>
            <li><Link to="/about">About</Link></li>
          </ul>
        </nav>
        <p className="footer-text">Product data: <a href="https://dummyjson.com/">DummyJSON</a> (sample data).</p>
      </div>
    </footer>
  );
}
