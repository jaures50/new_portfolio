import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { copy, language, setLanguage } = useLanguage();

  const links = [
    { to: '/', label: copy.nav.home, end: true },
    { to: '/about', label: copy.nav.about },
    { to: '/projects', label: copy.nav.projects },
    { to: '/resume', label: copy.nav.resume },
    { to: '/services', label: copy.nav.services },
    { to: '/contact', label: copy.nav.contact },
  ];

  return (
    <header className="site-header">
      <Link className="wordmark" to="/" aria-label="Jaurès Zogba" onClick={() => setMenuOpen(false)}>
        <img className="wordmark-mark" src="/assets/img/logo/logo.jpg" alt="" />
        <span className="wordmark-copy">
          <strong>Jaurès Zogba</strong>
          <small>{copy.nav.brandSubtitle}</small>
        </span>
      </Link>
      <nav
        className={`main-nav${menuOpen ? ' is-open' : ''}`}
        id="primary-navigation"
        aria-label={copy.nav.primary}
      >
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) => isActive ? 'is-active' : undefined}
            aria-current={pathname === link.to ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="header-tools">
        <label className="language-picker">
          <span className="visually-hidden">{copy.nav.language}</span>
          <select
            value={language}
            onChange={(event) => {
              const nextLanguage = event.target.value;
              if (nextLanguage === 'fr' || nextLanguage === 'en' || nextLanguage === 'es') {
                setLanguage(nextLanguage);
              }
            }}
            aria-label={copy.nav.language}
          >
            <option value="fr">FR</option>
            <option value="en">EN</option>
            <option value="es">ES</option>
          </select>
        </label>
       {/*  <Link className="header-cta" to="/contact">
          {copy.nav.cta} <span aria-hidden="true">↗</span>
        </Link> */}
        <button
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          <span />
          <span />
          <span className="visually-hidden">{menuOpen ? copy.nav.closeMenu : copy.nav.openMenu}</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
