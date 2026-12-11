import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpenCheck, Check, Flag, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useGrowth } from '../../context/GrowthContext';
import { EmptyStateIllustration } from '../illustrations/DashboardIllustrations';
import './GrowthJourneySection.css';

function getLast7Days(dayLabels) {
  const result = [];
  const today = new Date();
  for (let i = 6; i >= 0; i -= 1) {
    const dt = new Date(today);
    dt.setDate(today.getDate() - i);
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const d = String(dt.getDate()).padStart(2, '0');
    result.push({
      key: `${y}-${m}-${d}`,
      label: dayLabels[dt.getDay()],
    });
  }
  return result;
}

export default function GrowthJourneySection() {
  const { t } = useLanguage();
  const { state, metrics, saveWeeklyReflection } = useGrowth();
  const [reflectionDraft, setReflectionDraft] = useState(state.weeklyReflection || '');
  const [savedToast, setSavedToast] = useState(false);

  const days = getLast7Days(t.d2.journey.daysShort);
  const chartBars = days.map((day) => ({
    ...day,
    count: state.dailyActivityLog[day.key] || 0,
  }));
  const maxCount = Math.max(1, ...chartBars.map((b) => b.count));

  const hasAnyActivity =
    state.recentActivity.length > 0 ||
    metrics.completedLessonsCount > 0 ||
    metrics.totalGoalsCount > 0 ||
    metrics.learningMinutes > 0;

  const handleSaveReflection = (e) => {
    e.preventDefault();
    saveWeeklyReflection(reflectionDraft);
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 2200);
  };

  return (
    <section aria-labelledby="journey-section-heading">
      <div className="d2-section-head">
        <div>
          <h2 id="journey-section-heading" className="d2-section-title">
            {t.d2.journey.title}
          </h2>
          <p className="d2-section-subtitle">{t.d2.journey.subtitle}</p>
        </div>
      </div>

      {!hasAnyActivity ? (
        <div className="d2-panel d2-journey-empty">
          <EmptyStateIllustration />
          <h3>{t.d2.journey.emptyTitle}</h3>
          <p>{t.d2.journey.emptyDesc}</p>
          <Link to="/dashboard/modules/mindMastery" className="btn btn-primary">
            <span>{t.d2.journey.emptyCta}</span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="d2-journey-grid">
          <article className="d2-panel">
            <h3 className="d2-subcard-title">{t.d2.journey.weeklyChartTitle}</h3>
            <div className="d2-bar-chart" role="img" aria-label={t.d2.journey.weeklyChartTitle}>
              {chartBars.map((bar) => {
                const heightPct = bar.count > 0 ? Math.max(16, Math.round((bar.count / maxCount) * 100)) : 6;
                return (
                  <div key={bar.key} className="d2-bar-col">
                    <span className="d2-bar-val">{bar.count}</span>
                    <div className="d2-bar-track">
                      <div
                        className={`d2-bar-fill ${bar.count === 0 ? 'is-zero' : ''}`}
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span className="d2-bar-day">{bar.label}</span>
                  </div>
                );
              })}
            </div>
          </article>

          <article className="d2-panel d2-journey-summary-card">
            <h3 className="d2-subcard-title">{t.d2.journey.monthlySummaryTitle}</h3>
            <div className="d2-summary-rows">
              <div className="d2-summary-item">
                <BookOpenCheck size={18} aria-hidden="true" />
                <div>
                  <span>{t.d2.journey.completedLessonsTitle}</span>
                  <strong>
                    {metrics.completedLessonsCount} / {metrics.totalLessonsCount} (
                    {metrics.learningProgressPercent}%)
                  </strong>
                </div>
              </div>

              <div className="d2-summary-item">
                <Flag size={18} aria-hidden="true" />
                <div>
                  <span>{t.d2.journey.goalProgressTitle}</span>
                  <strong>
                    {metrics.totalGoalsCount > 0
                      ? `${metrics.completedGoalsCount} / ${metrics.totalGoalsCount}`
                      : t.d2.journey.goalsEmpty}
                  </strong>
                </div>
              </div>
            </div>

            <h4 className="d2-recent-heading">{t.d2.journey.recentActivityTitle}</h4>
            {state.recentActivity.length > 0 ? (
              <ul className="d2-recent-list">
                {state.recentActivity.slice(0, 5).map((item) => {
                  const activity = item.labelKey === 'activityCompleted';
                  const retiredActivity = activity && item.detail === 'practiseEnglish';
                  const detail = retiredActivity ? '' : activity ? t.d2.activities.defaults[item.detail] ?? item.detail : item.detail;
                  return (
                    <li key={item.id}>
                      <Sparkles size={14} aria-hidden="true" />
                      <span>
                        {t.d2.journey.logLabels[item.labelKey] || item.labelKey}
                        {detail ? ` — ${detail}` : ''}
                      </span>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="d2-muted-note">{t.d2.journey.lessonsEmpty}</p>
            )}
          </article>
        </div>
      )}

      <form className="d2-panel d2-reflection-form" onSubmit={handleSaveReflection}>
        <label htmlFor="weekly-reflection-box" className="d2-subcard-title">
          {t.d2.journey.weeklyReflectionTitle}
        </label>
        <textarea
          id="weekly-reflection-box"
          className="d2-textarea"
          rows={3}
          value={reflectionDraft}
          onChange={(e) => setReflectionDraft(e.target.value)}
          placeholder={t.d2.journey.weeklyReflectionPlaceholder}
        />
        <div className="d2-reflection-footer">
          {savedToast && (
            <span className="d2-saved-pill">
              <Check size={15} aria-hidden="true" />
              <span>{t.d2.journey.reflectionSaved}</span>
            </span>
          )}
          <button type="submit" className="btn btn-secondary">
            <span>{t.d2.journey.saveReflectionBtn}</span>
          </button>
        </div>
      </form>
    </section>
  );
}
