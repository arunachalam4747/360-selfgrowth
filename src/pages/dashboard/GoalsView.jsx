import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Plus, Trash2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useGrowth } from '../../context/GrowthContext';
import { MODULES_DATA } from '../../data/modulesData';
import './DashboardPages.css';

export default function GoalsView() {
  const { t } = useLanguage();
  const { state, metrics, addGoal, toggleGoalComplete, deleteGoal } = useGrowth();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('mindMastery');

  useEffect(() => {
    document.title = t.d2.meta.goals;
    window.scrollTo(0, 0);
  }, [t.d2.meta.goals]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addGoal(title, category);
    setTitle('');
  };

  return (
    <>
      <div>
        <Link to="/dashboard" className="d2-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{t.d2.moduleDetail.backDashboard}</span>
        </Link>
        <h1 className="d2-section-title">{t.d2.goalsPage.title}</h1>
        <p className="d2-section-subtitle">{t.d2.goalsPage.subtitle}</p>
      </div>

      <form className="d2-panel d2-form-grid" onSubmit={handleSubmit}>
        <div className="d2-form-row">
          <input
            type="text"
            className="d2-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t.d2.goalsPage.inputPlaceholder}
            aria-label={t.d2.goalsPage.inputPlaceholder}
            maxLength={120}
          />
          <select
            className="d2-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label={t.d2.goalsPage.categoryLabel}
          >
            {MODULES_DATA.map((mod) => (
              <option key={mod.id} value={mod.id}>
                {t.modules.items[mod.id].title}
              </option>
            ))}
          </select>
          <button type="submit" className="btn btn-primary">
            <Plus size={16} aria-hidden="true" />
            <span>{t.d2.goalsPage.addBtn}</span>
          </button>
        </div>
      </form>

      <section className="d2-panel">
        <div className="d2-section-head">
          <h2 className="d2-subcard-title" style={{ margin: 0 }}>
            {t.d2.goalsPage.activeLabel} ({metrics.completedGoalsCount}/{metrics.totalGoalsCount}{' '}
            {t.d2.goalsPage.completedLabel})
          </h2>
        </div>

        {state.goals.length === 0 ? (
          <p className="d2-muted-note">{t.d2.goalsPage.empty}</p>
        ) : (
          <ul className="d2-items-list">
            {state.goals.map((goal) => (
              <li key={goal.id} className="d2-list-card">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={goal.completed}
                  className="d2-act-check-btn"
                  onClick={() => toggleGoalComplete(goal.id)}
                >
                  <span
                    className={`d2-checkbox-box ${goal.completed ? 'is-checked' : ''}`}
                    aria-hidden="true"
                  >
                    {goal.completed && <Check size={14} />}
                  </span>
                  <div>
                    <span
                      className="d2-act-label"
                      style={{
                        display: 'block',
                        textDecoration: goal.completed ? 'line-through' : 'none',
                      }}
                    >
                      {goal.title}
                    </span>
                    <span className="d2-aff-counter">
                      {t.modules.items[goal.category]?.title || ''}
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  className="d2-act-remove-btn"
                  onClick={() => deleteGoal(goal.id)}
                  aria-label={`${t.d2.goalsPage.deleteAria}: ${goal.title}`}
                >
                  <Trash2 size={16} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
