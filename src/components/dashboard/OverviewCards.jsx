import {
  BookOpenCheck,
  CalendarRange,
  CheckSquare,
  Clock,
  Flag,
  TrendingUp,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useGrowth } from '../../context/GrowthContext';
import './OverviewCards.css';

export default function OverviewCards() {
  const { t } = useLanguage();
  const { metrics } = useGrowth();

  const cards = [
    {
      key: 'lessonsCompleted',
      icon: BookOpenCheck,
      accent: 'indigo',
      value: `${metrics.completedLessonsCount} / ${metrics.totalLessonsCount}`,
      label: t.d2.overview.cards.lessonsCompleted.label,
      unit: t.d2.overview.cards.lessonsCompleted.unit,
      progress: metrics.learningProgressPercent,
    },
    {
      key: 'learningProgress',
      icon: TrendingUp,
      accent: 'purple',
      value: `${metrics.learningProgressPercent}%`,
      label: t.d2.overview.cards.learningProgress.label,
      unit: t.d2.overview.cards.learningProgress.unit,
      progress: metrics.learningProgressPercent,
    },
    {
      key: 'dailyHabits',
      icon: CheckSquare,
      accent: 'teal',
      value: `${metrics.completedTodayCount} / ${metrics.totalTodayActivities}`,
      label: t.d2.overview.cards.dailyHabits.label,
      unit: t.d2.overview.cards.dailyHabits.unit,
      progress:
        metrics.totalTodayActivities > 0
          ? Math.round((metrics.completedTodayCount / metrics.totalTodayActivities) * 100)
          : 0,
    },
    {
      key: 'personalGoals',
      icon: Flag,
      accent: 'indigo',
      value: `${metrics.completedGoalsCount} / ${metrics.totalGoalsCount}`,
      label: t.d2.overview.cards.personalGoals.label,
      unit: t.d2.overview.cards.personalGoals.unit,
      progress:
        metrics.totalGoalsCount > 0
          ? Math.round((metrics.completedGoalsCount / metrics.totalGoalsCount) * 100)
          : 0,
    },
    {
      key: 'learningTime',
      icon: Clock,
      accent: 'teal',
      value: `${metrics.learningMinutes}`,
      label: t.d2.overview.cards.learningTime.label,
      unit: t.d2.overview.cards.learningTime.unit,
      progress: Math.min(100, Math.round((metrics.learningMinutes / 60) * 100)),
    },
    {
      key: 'challengeProgress',
      icon: CalendarRange,
      accent: 'purple',
      value: `${metrics.challengeDaysCount} / 90`,
      label: t.d2.overview.cards.challengeProgress.label,
      unit: t.d2.overview.cards.challengeProgress.unit,
      progress: Math.round((metrics.challengeDaysCount / 90) * 100),
    },
  ];

  return (
    <section aria-labelledby="overview-heading">
      <div className="d2-section-head">
        <div>
          <h2 id="overview-heading" className="d2-section-title">
            {t.d2.overview.title}
          </h2>
          <p className="d2-section-subtitle">{t.d2.overview.subtitle}</p>
        </div>
      </div>

      <div className="d2-overview-grid">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <article key={card.key} className="d2-stat-card">
              <div className="d2-stat-top">
                <span className={`module-icon module-icon--${card.accent}`} aria-hidden="true">
                  <Icon size={20} />
                </span>
                <span className="d2-stat-unit">{card.unit}</span>
              </div>
              <p className="d2-stat-value">{card.value}</p>
              <h3 className="d2-stat-label">{card.label}</h3>
              <div className="d2-progress-track" aria-hidden="true">
                <div
                  className="d2-progress-fill"
                  style={{ width: `${card.progress}%` }}
                />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
