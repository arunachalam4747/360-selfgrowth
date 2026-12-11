import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import './Footer.css';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-logo-row">
            <span className="brand-icon" aria-hidden="true">
              <Compass size={20} />
            </span>
            <span className="footer-brand-name">{t.brand.name}</span>
          </div>
          <p className="footer-tagline">{t.brand.tagline}</p>
          <p className="footer-desc">{t.footer.desc}</p>
        </div>

        <nav className="footer-col" aria-label={t.a11y.footerNav}>
          <h3 className="footer-heading">{t.footer.quickLinksTitle}</h3>
          <ul className="footer-links">
            <li>
              <Link to="/#top">{t.nav.home}</Link>
            </li>
            <li>
              <Link to="/#modules">{t.nav.modules}</Link>
            </li>
            <li>
              <Link to="/#journey">{t.nav.journey}</Link>
            </li>
            <li>
              <Link to="/#challenge">{t.nav.challenge}</Link>
            </li>
            <li>
              <Link to="/#about">{t.nav.about}</Link>
            </li>
            <li>
              <Link to="/dashboard/relaxation">{t.nav.relaxation}</Link>
            </li>
            <li>
              <Link to="/dashboard">{t.nav.dashboard}</Link>
            </li>
          </ul>
        </nav>

        <div className="footer-col">
          <h3 className="footer-heading">{t.footer.roadmapTitle}</h3>
          <ul className="footer-roadmap">
            {t.footer.roadmapItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.builtWith}</p>
        </div>
      </div>
    </footer>
  );
}
