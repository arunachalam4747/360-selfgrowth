import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CalendarClock, SlidersHorizontal } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import SectionHeader from '../common/SectionHeader';
import './DashboardPreviewSection.css';

const PREVIEW_ICONS = [BookOpen, SlidersHorizontal, CalendarClock];

export default function DashboardPreviewSection() {
  const { t } = useLanguage();

  return (
    <section className="section" aria-labelledby="dashboard-preview-heading">
      <div className="container">
        <SectionHeader
          headingId="dashboard-preview-heading"
          badge={t.dashboardPreview.badge}
          title={t.dashboardPreview.title}
          subtitle={t.dashboardPreview.subtitle}
          badgeVariant="indigo"
        />

        <div className="dashboard-preview-shell">
          <div className="dashboard-preview-bar">
            <div className="preview-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="preview-bar-title">{t.dashboardPreview.previewHeader}</span>
          </div>

          <div className="dashboard-preview-cards">
            {t.dashboardPreview.cards.map((card, idx) => {
              const Icon = PREVIEW_ICONS[idx] || BookOpen;
              return (
                <article key={card.title} className="preview-mini-card">
                  <div className="preview-mini-icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <h3 className="preview-mini-title">{card.title}</h3>
                  <p className="preview-mini-value">{card.value}</p>
                  <p className="preview-mini-note">{card.note}</p>
                </article>
              );
            })}
          </div>

          <div className="dashboard-preview-cta">
            <Link to="/dashboard" className="btn btn-primary">
              <span>{t.dashboardPreview.ctaBtn}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
