import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useGrowth } from '../../context/GrowthContext';
import { MODULES_DATA } from '../../data/modulesData';
import { ModuleIllustration } from '../illustrations/DashboardIllustrations';
import './DashboardModulesGrid.css';

export default function DashboardModulesGrid() {
  const { t } = useLanguage();
  const { metrics } = useGrowth();

  return (
    <section id="dashboard-modules" aria-labelledby="d2-modules-heading">
      <div className="d2-section-head">
        <div>
          <h2 id="d2-modules-heading" className="d2-section-title">
            {t.d2.modulesGrid.title}
          </h2>
          <p className="d2-section-subtitle">{t.d2.modulesGrid.subtitle}</p>
        </div>
      </div>

      <div className="d2-modules-grid">
        {MODULES_DATA.map((mod) => {
          const Icon = mod.icon;
          const copy = t.modules.items[mod.id];
          const progress = metrics.getModuleProgress(mod.id);

          return (
            <article key={mod.id} className={`d2-module-card d2-module-card--${mod.accent}`}>
              <ModuleIllustration moduleId={mod.id} title={copy.title} />

              <div className="d2-module-header-row">
                <span className={`module-icon module-icon--${mod.accent}`} aria-hidden="true">
                  <Icon size={20} />
                </span>
                <span className="d2-module-badge">
                  {mod.number} · {progress.completed}/{progress.total}{' '}
                  {t.d2.modulesGrid.lessonsCountLabel}
                </span>
              </div>

              <h3 className="d2-module-title">{copy.title}</h3>
              <p className="d2-module-desc">{copy.shortDesc}</p>

              <div className="d2-module-objectives">
                <p className="d2-objectives-label">{t.d2.modulesGrid.objectivesLabel}</p>
                <ul className="d2-objectives-list">
                  {copy.topics.map((topic) => (
                    <li key={topic}>
                      <CheckCircle2 size={14} aria-hidden="true" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="d2-module-progress-block">
                <div className="d2-module-progress-meta">
                  <span>{t.d2.modulesGrid.progressLabel}</span>
                  <strong>{progress.percent}%</strong>
                </div>
                <div className="d2-progress-track" aria-hidden="true">
                  <div
                    className="d2-progress-fill"
                    style={{ width: `${progress.percent}%` }}
                  />
                </div>
              </div>

              <Link
                to={`/dashboard/modules/${mod.id}`}
                className="btn btn-primary d2-module-btn"
              >
                <span>{t.d2.modulesGrid.exploreBtn}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
