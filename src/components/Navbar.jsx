import { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import ysseLogo from '../assets/icons/ysse-logo.jpg';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/notices', label: 'Notices' },
  { to: '/programs', label: 'Programs' },
  { to: '/contact', label: 'Contact' },
];

/**
 * Shared top navigation bar with active NavLink styling and mobile hamburger menu.
 */
function Navbar() {
  const { pathname } = useLocation();
  const [openPath, setOpenPath] = useState(null);
  const menuOpen = openPath === pathname;

  const handleToggle = () => {
    setOpenPath((prev) => (prev === pathname ? null : pathname));
  };

  const handleCloseMenu = () => {
    setOpenPath(null);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link
          to="/"
          className="navbar-brand"
          aria-label="YSSE Home"
          onClick={handleCloseMenu}
        >
          <img
            src={ysseLogo}
            alt="YSSE — Stage of Innovation"
            className="navbar-logo"
          />
          <div className="navbar-brand-text">
            <span className="brand-subtitle">Youth School for Social Entrepreneurs</span>
          </div>
        </Link>

        <button
          type="button"
          className={`navbar-toggle ${menuOpen ? 'is-open' : ''}`}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={handleToggle}
        >
          <span className="toggle-bar" />
          <span className="toggle-bar" />
          <span className="toggle-bar" />
        </button>

        <nav
          id="primary-navigation"
          className={`navbar-links ${menuOpen ? 'is-open' : ''}`}
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
              onClick={handleCloseMenu}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
