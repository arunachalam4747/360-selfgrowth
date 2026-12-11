import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useGrowth } from '../../context/GrowthContext';
import './DashboardPages.css';

export default function ChallengeView() {
  const { t } = useLanguage();
  const { state, metrics, toggleChallengeDay } = useGrowth();

  useEffect(() => {
    document.title = t.d2.meta.challenge;
    window.scrollTo(0, 0);
  }, [t.d2.meta.challenge]);

  const phases = [
    { title: t.d2.challengePage.phase1Title, start: 1, end: 30 },
    { title: t.d2.challengePage.phase2Title, start: 31, end: 60 },
    { title: t.d2.challengePage.phase3Title, start: 61, end: 90 },
  ];

  const pct = Math.round((metrics.challengeDaysCount / 90) * 100);

  return (
    <>
      <div>
        <Link to="/dashboard" className="d2-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{t.d2.moduleDetail.backDashboard}</span>
        </Link>
        <h1 className="d2-section-title">{t.d2.challengePage.title}</h1>
        <p className="d2-section-subtitle">{t.d2.challengePage.subtitle}</p>
      </div>

      <section className="d2-panel">
        <div className="d2-module-progress-meta" style={{ marginBottom: '8px' }}>
          <span>{t.d2.challengePage.progressLabel}</span>
          <strong>
            {metrics.challengeDaysCount} / 90 ({pct}%)
          </strong>
        </div>
        <div className="d2-progress-track" aria-hidden="true">
          <div className="d2-progress-fill" style={{ width: `${pct}%` }} />
        </div>
      </section>

      {phases.map((phase) => {
        const days = Array.from(
          { length: phase.end - phase.start + 1 },
          (_, i) => phase.start + i
        );
        return (
          <section key={phase.title} className="d2-panel">
            <h2 className="d2-subcard-title">{phase.title}</h2>
            <div className="d2-challenge-days-grid">
              {days.map((dayNum) => {
                const done = state.challengeDaysCompleted.includes(dayNum);
                return (
                  <button
                    key={dayNum}
                    type="button"
                    className={`d2-day-btn ${done ? 'is-done' : ''}`}
                    aria-pressed={done}
                    onClick={() => toggleChallengeDay(dayNum)}
                  >
                    {t.d2.challengePage.dayPrefix} {dayNum}
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}
    </>
  );
}
