import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function NotFoundPage() {
  const { t } = useLanguage();

  useEffect(() => {
    document.title = t.meta.titleNotFound;
  }, [t.meta.titleNotFound]);

  return (
    <section className="section">
      <div className="container" style={{ textAlign: 'center', maxWidth: '580px' }}>
        <span className="section-badge section-badge--purple">{t.notFound.code}</span>
        <h1 className="section-title">{t.notFound.title}</h1>
        <p className="section-subtitle" style={{ marginBottom: '28px' }}>
          {t.notFound.desc}
        </p>
        <Link to="/" className="btn btn-primary">
          <ArrowLeft size={18} aria-hidden="true" />
          <span>{t.notFound.homeBtn}</span>
        </Link>
      </div>
    </section>
  );
}
