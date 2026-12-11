import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import { useDisciplineProgress } from '../hooks/useDisciplineProgress';
import HabitTracker from '../components/HabitTracker';
import '../../mind-mastery/styles/mindMastery.css';
import '../styles/discipline.css';

export default function DisciplineHabitsPage() {
  const { language } = useLanguage();
  const isTe = language === 'te';

  const {
    progress,
    todayKey,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleHabitCompletion,
  } = useDisciplineProgress();

  useEffect(() => {
    document.title = isTe
      ? 'స్మార్ట్ హ్యాబిట్ ట్రాకర్ | Self Growth 360'
      : 'Smart Habit Tracker | Self Growth 360';
    window.scrollTo(0, 0);
  }, [isTe]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <Link to="/dashboard/modules/disciplineHabits" className="d2-back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>
            {isTe
              ? 'క్రమశిక్షణ & అలవాట్ల హోమ్‌కు తిరిగి వెళ్ళండి'
              : 'Back to Discipline & Habits'}
          </span>
        </Link>
        <h1 className="d2-section-title" style={{ marginTop: '8px' }}>
          {isTe ? 'ఒత్తిడి లేని స్మార్ట్ హ్యాబిట్ ట్రాకర్' : 'Smart Habit Tracker'}
        </h1>
        <p className="d2-section-subtitle">
          {isTe
            ? 'మీ అలవాట్లను దయతో ట్రాక్ చేయండి — పాజ్ చేయండి, వారపు-నెలవారీ ప్రగతిని గమనించండి, 10 ఆరోగ్యకర సూచిక అలవాట్ల నుండి ఎంచుకోండి.'
            : 'Track habits calmly without streak panic — check weekly/monthly history, pause during rest or travel, and start from 10 gentle suggestions.'}
        </p>
      </div>

      <HabitTracker
        habits={progress.habits}
        todayKey={todayKey}
        onAddHabit={addHabit}
        onUpdateHabit={updateHabit}
        onDeleteHabit={deleteHabit}
        onToggleCompletion={toggleHabitCompletion}
      />
    </div>
  );
}
