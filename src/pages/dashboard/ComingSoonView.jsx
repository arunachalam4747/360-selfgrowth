import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Bot, Clock, Headphones, PlayCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import './DashboardPages.css';

const RESOURCE_ICONS = {
  'audio-lessons': Headphones,
  'video-lessons': PlayCircle,
  'ai-assistant': Bot,
};

export default function ComingSoonView() {
  const { resourceId } = useParams();
  const { t } = useLanguage();

  useEffect(() => {
    document.title = t.d2.meta.resources;
    window.scrollTo(0, 0);
  }, [t.d2.meta.resources]);

  const item =
    t.d2.resourcesPage.items[resourceId] ||
    t.d2.resourcesPage.items['audio-lessons'];
  const Icon = RESOURCE_ICONS[resourceId] || Headphones;

  return (
    <>
      <div>
        <Link to="/dashboard" className="d2-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{t.d2.moduleDetail.backDashboard}</span>
        </Link>
      </div>

      <section className="d2-panel" style={{ maxWidth: '720px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <span className="module-icon module-icon--purple" aria-hidden="true">
            <Icon size={24} />
          </span>
          <span className="status-pill">
            <Clock size={13} aria-hidden="true" />
            <span>{t.d2.resourcesPage.comingSoonBadge}</span>
          </span>
        </div>

        <h1 className="d2-section-title">{item.title}</h1>
        <p className="d2-section-subtitle" style={{ marginBottom: '22px' }}>
          {item.desc}
        </p>

        <Link to="/dashboard" className="btn btn-primary">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{t.d2.resourcesPage.backBtn}</span>
        </Link>
      </section>
    </>
  );
}
