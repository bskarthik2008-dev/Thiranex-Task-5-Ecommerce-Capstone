import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import Icon from './Icon';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/products', label: 'Shop' },
  { to: '/about', label: 'About' }
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { itemCount } = useCart();
  const { count: wishlistCount } = useWishlist();

  useEffect(() => setMenuOpen(false), [pathname]);          // close the mobile menu after navigating
  useEffect(() => {
    const onKey = (event) => { if (event.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const linkClass = ({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`;

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">N</span>NovaCart
        </Link>

        <nav id="primary-nav" className={`primary-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.to}><NavLink to={link.to} end={link.end} className={linkClass}>{link.label}</NavLink></li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <NavLink to="/wishlist" className={({ isActive }) => `icon-link${isActive ? ' is-active' : ''}`}
                   aria-label={`Wishlist, ${wishlistCount} ${wishlistCount === 1 ? 'item' : 'items'}`}>
            <Icon name="heart" />
            <span className="count-badge" aria-hidden="true">{wishlistCount}</span>
          </NavLink>
          <NavLink to="/cart" className={({ isActive }) => `icon-link${isActive ? ' is-active' : ''}`}
                   aria-label={`Cart, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}>
            <Icon name="cart" />
            <span className="count-badge" aria-hidden="true">{itemCount}</span>
          </NavLink>
          <button type="button" className="menu-button" aria-expanded={menuOpen} aria-controls="primary-nav"
                  onClick={() => setMenuOpen((open) => !open)}>
            <Icon name={menuOpen ? 'close' : 'menu'} />
            <span className="visually-hidden">{menuOpen ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
