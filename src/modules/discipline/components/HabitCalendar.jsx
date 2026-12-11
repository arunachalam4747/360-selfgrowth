import { useMemo } from 'react';
import { useLanguage } from '../../../context/LanguageContext';

function formatDateKey(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function HabitCalendar({ habit, todayKey, onToggleDay }) {
  const { language } = useLanguage();
  const isTe = language === 'te';

  // Last 28 days (4 calm weeks)
  const days = useMemo(() => {
    const list = [];
    const now = new Date();
    for (let i = 27; i >= 0; i -= 1) {
      const dt = new Date(now);
      dt.setDate(now.getDate() - i);
      const key = formatDateKey(dt);
      list.push({
        key,
        dayNum: dt.getDate(),
        isToday: key === todayKey,
        done: Boolean(habit.completions && habit.completions[key]),
      });
    }
    return list;
  }, [habit.completions, todayKey]);

  const doneCount = days.filter((d) => d.done).length;
  const pct = Math.round((doneCount / 28) * 100);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
        <span>{isTe ? 'గత 28 రోజుల చరిత్ర' : 'Past 28-Day Rhythm'}</span>
        <strong>
          {doneCount}/28 ({pct}%)
        </strong>
      </div>
      <div className="dh-calendar-grid">
        {days.map((d) => (
          <button
            key={d.key}
            type="button"
            className={`dh-cal-cell ${d.done ? 'is-active' : ''} ${d.isToday ? 'is-today' : ''}`}
            onClick={() => onToggleDay(habit.id, d.key)}
            title={d.key}
            aria-label={`${habit.title} — ${d.key} (${d.done ? 'Completed' : 'Not marked'})`}
            aria-pressed={d.done}
          >
            <span>{d.dayNum}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
