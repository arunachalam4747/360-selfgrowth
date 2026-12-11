import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Languages,
  Moon,
  Quote,
  Sun,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { MODULES_DATA } from '../data/modulesData';
import './DashboardPage.css';

function getGreeting(t) {
  const hour = new Date().getHours();
  if (hour < 12) return t.dashboard.greetingMorning;
  if (hour < 17) return t.dashboard.greetingAfternoon;
  return t.dashboard.greetingEvening;
}

export default function DashboardPage() {
  const { t, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    document.title = t.meta.titleDashboard;
    window.scrollTo(0, 0);
  }, [t.meta.titleDashboard]);

  const dailyAffirmation = t.affirmation.items[0];

  return (
    <div className="dashboard-page">
      <div className="container">
        <div className="dashboard-header-card">
          <div className="dashboard-header-top">
            <span className="section-badge">{t.dashboard.badge}</span>
            <Link to="/" className="btn btn-secondary">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>{t.dashboard.backHome}</span>
            </Link>
          </div>
          <h1 className="dashboard-greeting">{getGreeting(t)}</h1>
          <p className="dashboard-subtitle">{t.dashboard.subtitle}</p>
        </div>

        <div className="dashboard-top-grid">
          <section className="dash-card" aria-labelledby="dash-prefs-heading">
            <h2 id="dash-prefs-heading" className="dash-card-title">
              {t.dashboard.preferencesTitle}
            </h2>

            <div className="pref-rows">
              <div className="pref-row">
                <div>
                  <span className="pref-label">{t.dashboard.languageLabel}</span>
                  <strong className="pref-value">{t.dashboard.languageValue}</strong>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={toggleLanguage}
                >
                  <Languages size={16} aria-hidden="true" />
                  <span>{t.dashboard.toggleLangBtn}</span>
                </button>
              </div>

              <div className="pref-row">
                <div>
                  <span className="pref-label">{t.dashboard.themeLabel}</span>
                  <strong className="pref-value">
                    {theme === 'light'
                      ? t.dashboard.themeLightValue
                      : t.dashboard.themeDarkValue}
                  </strong>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={toggleTheme}
                >
                  {theme === 'light' ? (
                    <Moon size={16} aria-hidden="true" />
                  ) : (
                    <Sun size={16} aria-hidden="true" />
                  )}
                  <span>{t.dashboard.toggleThemeBtn}</span>
                </button>
              </div>
            </div>
          </section>

          <section
            className="dash-card dash-card--accent"
            aria-labelledby="dash-affirmation-heading"
          >
            <div className="dash-card-icon-row">
              <Quote size={20} aria-hidden="true" />
              <h2 id="dash-affirmation-heading" className="dash-card-title">
                {t.dashboard.affirmationTitle}
              </h2>
            </div>
            <blockquote className="dash-affirmation-quote">
              “{dailyAffirmation.quote}”
            </blockquote>
            <p className="dash-affirmation-reflection">
              <strong>{t.affirmation.reflectionLabel}</strong>{' '}
              {dailyAffirmation.reflection}
            </p>
          </section>
        </div>

        <section
          className="dash-card dash-modules-section"
          aria-labelledby="dash-modules-heading"
        >
          <h2 id="dash-modules-heading" className="dash-card-title">
            {t.dashboard.modulesStatusTitle}
          </h2>
          <p className="dash-card-subtitle">{t.dashboard.modulesStatusSubtitle}</p>

          <div className="dash-modules-grid">
            {MODULES_DATA.map((mod) => {
              const Icon = mod.icon;
              const copy = t.modules.items[mod.id];

              return (
                <article key={mod.id} className="dash-module-item">
                  <div className="dash-module-head">
                    <span
                      className={`module-icon module-icon--${mod.accent}`}
                      aria-hidden="true"
                    >
                      <Icon size={20} />
                    </span>
                    <span className="status-pill">
                      <Clock size={12} aria-hidden="true" />
                      <span>{t.dashboard.statusComingSoon}</span>
                    </span>
                  </div>
                  <h3 className="dash-module-title">{copy.title}</h3>
                  <p className="dash-module-note">{t.dashboard.statusOverviewReady}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="dash-card" aria-labelledby="dash-roadmap-heading">
          <h2 id="dash-roadmap-heading" className="dash-card-title">
            {t.dashboard.phaseRoadmapTitle}
          </h2>
          <div className="dash-roadmap-grid">
            <ul className="dash-checklist dash-checklist--done">
              {t.dashboard.phase1Done.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <ul className="dash-checklist dash-checklist--upcoming">
              {t.dashboard.phase2Upcoming.map((item) => (
                <li key={item}>
                  <Clock size={18} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
