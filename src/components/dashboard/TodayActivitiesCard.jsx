import { useState } from 'react';
import { Check, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { DEFAULT_ACTIVITY_IDS, useGrowth } from '../../context/GrowthContext';
import './TodayActivitiesCard.css';

export default function TodayActivitiesCard() {
  const { t } = useLanguage();
  const {
    state,
    metrics,
    toggleActivity,
    addCustomActivity,
    removeActivity,
    restoreDefaultActivities,
  } = useGrowth();

  const [newText, setNewText] = useState('');

  const allActivities = [
    ...metrics.visibleDefaultIds.map((id) => ({
      id,
      label: t.d2.activities.defaults[id],
      isDefault: true,
    })),
    ...state.customActivities.map((item) => ({
      id: item.id,
      label: item.text,
      isDefault: false,
    })),
  ];

  const progressPct =
    allActivities.length > 0
      ? Math.round((metrics.completedTodayCount / allActivities.length) * 100)
      : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newText.trim()) return;
    addCustomActivity(newText);
    setNewText('');
  };

  return (
    <section className="d2-panel d2-activities-panel" aria-labelledby="d2-activities-heading">
      <div>
        <div className="d2-act-head">
          <div>
            <h2 id="d2-activities-heading" className="d2-act-title">
              {t.d2.activities.title}
            </h2>
            <p className="d2-act-subtitle">{t.d2.activities.subtitle}</p>
          </div>
          <span className="d2-act-badge">
            {metrics.completedTodayCount} / {allActivities.length}
          </span>
        </div>

        <div className="d2-act-progress-wrap">
          <div className="d2-module-progress-meta">
            <span>{t.d2.activities.progressLabel}</span>
            <strong>{progressPct}%</strong>
          </div>
          <div className="d2-progress-track" aria-hidden="true">
            <div className="d2-progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        {allActivities.length > 0 ? (
          <ul className="d2-act-list">
            {allActivities.map((act) => {
              const checked = metrics.todayCompletedIds.includes(act.id);
              return (
                <li key={act.id} className={`d2-act-item ${checked ? 'is-checked' : ''}`}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    className="d2-act-check-btn"
                    onClick={() => toggleActivity(act.id)}
                  >
                    <span className={`d2-checkbox-box ${checked ? 'is-checked' : ''}`} aria-hidden="true">
                      {checked && <Check size={14} />}
                    </span>
                    <span className="d2-act-label">{act.label}</span>
                  </button>

                  <button
                    type="button"
                    className="d2-act-remove-btn"
                    onClick={() => removeActivity(act.id, act.isDefault)}
                    aria-label={`${t.d2.activities.removeAria}: ${act.label}`}
                    title={t.d2.activities.removeAria}
                  >
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="d2-act-empty">{t.d2.activities.noActivities}</p>
        )}
      </div>

      <div className="d2-act-footer">
        <form className="d2-act-add-form" onSubmit={handleSubmit}>
          <input
            type="text"
            className="d2-input"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            placeholder={t.d2.activities.addPlaceholder}
            aria-label={t.d2.activities.addPlaceholder}
            maxLength={90}
          />
          <button type="submit" className="btn btn-secondary">
            <Plus size={16} aria-hidden="true" />
            <span>{t.d2.activities.addBtn}</span>
          </button>
        </form>

        {metrics.visibleDefaultIds.length < DEFAULT_ACTIVITY_IDS.length && (
          <button
            type="button"
            className="d2-restore-link"
            onClick={restoreDefaultActivities}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>{t.d2.activities.restoreDefaults}</span>
          </button>
        )}
      </div>
    </section>
  );
}
