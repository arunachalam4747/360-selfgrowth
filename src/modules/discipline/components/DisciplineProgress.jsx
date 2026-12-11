import { BookOpenCheck, CheckCircle2, Clock, Flame, Sparkles } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';

export default function DisciplineProgress({
  completedCount,
  totalChapters,
  overallPercent,
  startedCount,
  bookmarkedCount,
  todayHabitsCompleted,
  activeHabitsCount,
  challengeDaysCount,
}) {
  const { language } = useLanguage();
  const isTe = language === 'te';

  const stats = [
    {
      icon: BookOpenCheck,
      value: `${completedCount}/${totalChapters}`,
      label: isTe ? 'పూర్తయిన అధ్యాయాలు' : 'Chapters Completed',
    },
    {
      icon: Sparkles,
      value: `${startedCount}`,
      label: isTe ? 'ప్రారంభించినవి' : 'Chapters Started',
    },
    {
      icon: CheckCircle2,
      value: `${todayHabitsCompleted}/${activeHabitsCount}`,
      label: isTe ? 'నేటి అలవాట్లు' : "Today's Habits",
    },
    {
      icon: Flame,
      value: `${challengeDaysCount}/30`,
      label: isTe ? '30-రోజుల సవాల్' : '30-Day Challenge',
    },
    {
      icon: Clock,
      value: `${bookmarkedCount}`,
      label: isTe ? 'సేవ్ చేసిన అధ్యాయాలు' : 'Bookmarked Chapters',
    },
  ];

  return (
    <div className="d2-panel" style={{ padding: '20px' }}>
      <div className="d2-module-progress-meta" style={{ marginBottom: '10px' }}>
        <span>
          {isTe
            ? 'క్రమశిక్షణ & అలవాట్ల నిర్మాణం — మొత్తం ప్రగతి'
            : 'Discipline & Habit Building — Overall Progress'}
        </span>
        <strong>{overallPercent}%</strong>
      </div>
      <div className="d2-progress-track" aria-hidden="true" style={{ marginBottom: '16px' }}>
        <div className="d2-progress-fill" style={{ width: `${overallPercent}%` }} />
      </div>

      <div className="dh-stats-grid" style={{ marginBottom: 0 }}>
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="d2-stat-pill">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <Icon size={16} style={{ color: 'var(--brand-accent)' }} aria-hidden="true" />
                <strong>{item.value}</strong>
              </div>
              <span>{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
