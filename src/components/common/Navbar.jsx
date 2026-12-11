import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, Languages, LayoutDashboard, Menu, Moon, Sun, Wind, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import './Navbar.css';

export default function Navbar() {
  const { language, toggleLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const navItems = [
    { to: '/#top', label: t.nav.home },
    { to: '/#modules', label: t.nav.modules },
    { to: '/#journey', label: t.nav.journey },
    { to: '/#challenge', label: t.nav.challenge },
    { to: '/#about', label: t.nav.about },
  ];

  const langAriaLabel =
    language === 'te' ? t.a11y.switchToEnglish : t.a11y.switchToTelugu;
  const themeAriaLabel =
    theme === 'light' ? t.a11y.switchToDark : t.a11y.switchToLight;

  return (
    <header className="site-header">
      <div className="container navbar-inner">
        <Link to="/" className="brand-link" aria-label={t.brand.name}>
          <span className="brand-icon" aria-hidden="true">
            <Compass size={22} />
          </span>
          <span className="brand-text-group">
            <span className="brand-name">{t.brand.name}</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label={t.a11y.mainNav}>
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="nav-link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="icon-pill-btn"
            onClick={toggleLanguage}
            aria-label={langAriaLabel}
            title={langAriaLabel}
          >
            <Languages size={17} aria-hidden="true" />
            <span>{t.nav.langLabel}</span>
          </button>

          <button
            type="button"
            className="icon-square-btn"
            onClick={toggleTheme}
            aria-label={themeAriaLabel}
            title={themeAriaLabel}
          >
            {theme === 'light' ? (
              <Moon size={18} aria-hidden="true" />
            ) : (
              <Sun size={18} aria-hidden="true" />
            )}
          </button>

          <Link
            to="/dashboard/relaxation"
            className={`relaxation-nav-btn ${
              location.pathname === '/dashboard/relaxation' ? 'is-active' : ''
            }`}
          >
            <Wind size={16} aria-hidden="true" />
            <span>{t.nav.relaxation}</span>
          </Link>

          <Link
            to="/dashboard"
            className={`dashboard-nav-btn ${
              location.pathname === '/dashboard' ? 'is-active' : ''
            }`}
          >
            <LayoutDashboard size={17} aria-hidden="true" />
            <span>{t.nav.dashboard}</span>
          </Link>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.a11y.closeMenu : t.a11y.openMenu}
          >
            {mobileOpen ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <Menu size={22} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          className="mobile-drawer"
          aria-label={t.a11y.mobileNav}
        >
          <div className="container mobile-drawer-inner">
            <ul className="mobile-nav-list">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="mobile-nav-link"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/dashboard/relaxation"
                  className="mobile-nav-link mobile-nav-link--relaxation"
                  onClick={() => setMobileOpen(false)}
                >
                  <Wind size={18} aria-hidden="true" />
                  <span>{t.nav.relaxation}</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/dashboard"
                  className="mobile-nav-link mobile-nav-link--highlight"
                  onClick={() => setMobileOpen(false)}
                >
                  <LayoutDashboard size={18} aria-hidden="true" />
                  <span>{t.nav.dashboard}</span>
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      )}
    </header>
  );
}
