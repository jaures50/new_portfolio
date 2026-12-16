import { useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';
import Header from './Header';

const Layout = () => {
  const { pathname } = useLocation();
  const { copy, language } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
    const pageTitle = pathname === '/' ? copy.nav.home : ({
      '/about': copy.nav.about,
      '/projects': copy.nav.projects,
      '/resume': copy.nav.resume,
      '/services': copy.nav.services,
      '/contact': copy.nav.contact,
    }[pathname] ?? copy.nav.home);
    document.title = `${pageTitle} — Jaurès Zogba`;
    document.documentElement.lang = language;
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.home.intro);
  }, [copy.home.intro, copy.nav, language, pathname]);

  return (
    <>
      <Header />
      <main className="page-main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <Link className="footer-mark" to="/" aria-label={copy.footer.home}>
          <img src="/assets/img/logo/logo.jpg" alt="" />
        </Link>
        <span>© 2024–{new Date().getFullYear()} Jaurès Zogba · {copy.footer.location} · {copy.footer.rights}</span>
        <Link to="/contact">{copy.footer.contact} <span aria-hidden="true">↗</span></Link>
      </footer>
    </>
  );
};

export default Layout;
